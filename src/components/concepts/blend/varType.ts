// Variable type that moves its weight around. Letters near the pointer (or a slow
// virtual pointer when nobody is touching) gain weight and width, the rest give
// way, and the line is scaled so it always fills its container.
//
// Built so it never makes the browser lay the page out again:
//  - glyph advance widths come from a small table measured once, after the font is ready
//  - every glyph is absolutely placed with transform: translate() scale(), which moves
//    pixels without moving boxes (and does not count as a layout shift)
//  - the only things read per frame are numbers we already hold; the one rect read
//    happens at the start of a frame, before any write, and only after scroll or resize
//  - copies that are hidden (the real hero while the doors are open, and the other way
//    round) or off screen are skipped

export type VarTypeHandle = { destroy(): void; refresh(): void };

type Options = {
  reduced: boolean;
  /** 0..1, widens the letters as the doors open */
  tension?: () => number;
  /** min-width media query where words share one row */
  rowQuery?: string;
  /** which of the roots is on screen right now (default: all) */
  active?: (rootIndex: number) => boolean;
  /** true while something else (a scroll-driven animation) should have the frame to itself */
  paused?: () => boolean;
};

type Copy = { glyphs: HTMLElement[]; lastV: string[]; lastT: string[] };
type Line = {
  /** one entry per root */
  copies: Copy[];
  /** primary line element, used to read size and position */
  el: HTMLElement;
  chars: string[];
  /** word index per glyph, gaps are inserted when it changes */
  word: number[];
  gapEm: number;
  k: number[];
  cx: number[];
  fs: number;
  avail: number;
  smax: number;
  left: number;
  top: number;
};

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const easeOutExpo = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));

const W_MIN = 480;
const W_MAX = 900;
const D_MIN = 54;
const D_MAX = 132;
const AX_W: [number, number] = [100, 900];
const AX_D: [number, number] = [50, 150];
const GRID = 7;

type Table = Map<string, Float32Array>;

/** advance widths in em for each character on a GRID x GRID sample of the two axes */
function measureTable(sample: HTMLElement, chars: string[]): Table {
  const host = document.createElement("div");
  host.setAttribute("aria-hidden", "true");
  host.style.cssText = "position:absolute;left:-99999px;top:0;visibility:hidden;white-space:pre;contain:layout style;";
  const cs = getComputedStyle(sample);
  host.style.fontFamily = cs.fontFamily;
  host.style.fontSize = "200px";
  host.style.lineHeight = "1";
  host.style.fontWeight = "400";
  const uniq = Array.from(new Set(chars));
  const spans: HTMLElement[] = [];
  for (const ch of uniq) {
    for (let a = 0; a < GRID; a++) {
      for (let b = 0; b < GRID; b++) {
        const s = document.createElement("span");
        s.style.display = "inline-block";
        s.style.fontVariationSettings = `"wght" ${lerp(AX_W[0], AX_W[1], a / (GRID - 1)).toFixed(0)}, "wdth" ${lerp(AX_D[0], AX_D[1], b / (GRID - 1)).toFixed(1)}`;
        s.textContent = ch;
        host.appendChild(s);
        spans.push(s);
      }
    }
  }
  document.body.appendChild(host);
  const widths = spans.map((s) => s.getBoundingClientRect().width / 200);
  host.remove();
  const table: Table = new Map();
  uniq.forEach((ch, ci) => table.set(ch, Float32Array.from(widths.slice(ci * GRID * GRID, (ci + 1) * GRID * GRID))));
  return table;
}

function advance(t: Float32Array, w: number, d: number) {
  const fw = clamp((w - AX_W[0]) / (AX_W[1] - AX_W[0])) * (GRID - 1);
  const fd = clamp((d - AX_D[0]) / (AX_D[1] - AX_D[0])) * (GRID - 1);
  const w0 = Math.min(GRID - 2, Math.floor(fw));
  const d0 = Math.min(GRID - 2, Math.floor(fd));
  const tw = fw - w0;
  const td = fd - d0;
  const a = t[w0 * GRID + d0];
  const b = t[w0 * GRID + d0 + 1];
  const c = t[(w0 + 1) * GRID + d0];
  const e = t[(w0 + 1) * GRID + d0 + 1];
  return lerp(lerp(a, b, td), lerp(c, e, td), tw);
}

export function startVarType(roots: HTMLElement[], opts: Options): VarTypeHandle {
  const primary = roots[0];
  const mq = window.matchMedia(opts.rowQuery ?? "(min-width: 900px)");
  let lines: Line[] = [];
  let table: Table | null = null;
  let raf = 0;
  let alive = true;
  let ready = false;
  let sizesDirty = true;
  let rectDirty = true;
  let t0 = -1;
  const seen = roots.map(() => true);
  let px = -1;
  let py = -1;
  let lastMove = -1e9;
  let vx = 0;
  const isActive = (i: number) => seen[i] && (opts.active ? opts.active(i) : true);

  const collect = () => {
    const rowsP = Array.from(primary.querySelectorAll<HTMLElement>("[data-vt-row]"));
    lines = [];
    const make = (els: HTMLElement[], el: HTMLElement, gapEm: number): Line => {
      const copies: Copy[] = els.map((e) => {
        const glyphs = Array.from(e.querySelectorAll<HTMLElement>("[data-g]"));
        return { glyphs, lastV: glyphs.map(() => ""), lastT: glyphs.map(() => "") };
      });
      const first = copies[0].glyphs;
      const chars = first.map((g) => (g.textContent ?? "").toUpperCase());
      const word = first.map((g) => {
        const w = g.closest("[data-vt-word]");
        return w ? Array.from(w.parentElement?.children ?? []).indexOf(w) : 0;
      });
      return { copies, el, chars, word, gapEm, k: chars.map(() => 0), cx: chars.map(() => 0), fs: 100, avail: 100, smax: 1.2, left: 0, top: 0 };
    };
    rowsP.forEach((rowP, ri) => {
      const rowCopies = roots.map((r) => r.querySelectorAll<HTMLElement>("[data-vt-row]")[ri]).filter(Boolean);
      if (mq.matches) {
        lines.push(make(rowCopies, rowP, 0.2));
      } else {
        const words = rowP.querySelectorAll<HTMLElement>("[data-vt-word]").length;
        for (let wi = 0; wi < words; wi++) {
          const copies = rowCopies.map((r) => r.querySelectorAll<HTMLElement>("[data-vt-word]")[wi]).filter(Boolean);
          lines.push(make(copies, copies[0], 0));
        }
      }
    });
    sizesDirty = true;
    rectDirty = true;
  };

  const readSizes = () => {
    for (const l of lines) {
      const cs = getComputedStyle(l.el);
      l.fs = parseFloat(cs.fontSize) || 100;
      const host = l.el.closest<HTMLElement>(".bl-name") ?? l.el.parentElement;
      l.avail = host?.clientWidth || l.el.clientWidth || 100;
      const cap = parseFloat(cs.getPropertyValue("--cap")) || 9999;
      l.smax = clamp(cap / l.fs, 0.5, 1.25);
    }
    sizesDirty = false;
  };
  const readRects = () => {
    for (const l of lines) {
      const r = l.el.getBoundingClientRect();
      l.left = r.left;
      l.top = r.top;
    }
    rectDirty = false;
  };

  /** one pass over a line: smoothed pointer influence -> axes -> advances -> positions -> writes */
  const step = (l: Line, li: number, now: number, tension: number, idle: boolean, freeze: boolean, all = false) => {
    if (!table) return;
    const n = l.chars.length;
    const fs = l.fs;
    const h = fs * 0.84;
    const midY = l.top + h * 0.5;
    let cx = px;
    let cy = py;
    if (idle || px < 0) {
      const sweep = 0.5 + 0.5 * Math.sin(now * 0.00042 + li * 1.7);
      const target = l.left + l.avail * (0.08 + 0.84 * sweep);
      vx = lerp(vx || target, target, 0.06);
      cx = vx;
      cy = midY;
    }
    const sigma = l.avail * 0.105;
    const wv: number[] = new Array(n);
    const dv: number[] = new Array(n);
    const av: number[] = new Array(n);
    let totalEm = 0;
    for (let i = 0; i < n; i++) {
      let k = l.k[i];
      if (!freeze) {
        const dx = cx - l.cx[i];
        const dy = (cy - midY) * 0.55;
        let s = Math.exp(-(dx * dx + dy * dy) / (2 * sigma * sigma));
        const wave = 0.5 + 0.5 * Math.sin(now * 0.0013 - i * 0.55 - li * 1.3);
        s = clamp(s * 0.95 + wave * 0.22);
        k = lerp(k, s, 0.2);
        l.k[i] = k;
      }
      const e = easeOutExpo(clamp((now - t0 - 150 - (i + li * 6) * 55) / 1200));
      const w = lerp(100, lerp(W_MIN, W_MAX, k), e);
      const d = clamp(lerp(50, lerp(D_MIN, D_MAX, k) + tension * 26, e), AX_D[0], AX_D[1]);
      wv[i] = Math.round(w / 4) * 4;
      dv[i] = Math.round(d * 2) / 2;
      const t = table.get(l.chars[i]);
      av[i] = t ? advance(t, wv[i], dv[i]) : 0.6;
      totalEm += av[i] + (i > 0 && l.word[i] !== l.word[i - 1] ? l.gapEm : 0);
    }
    const scale = clamp(l.avail / Math.max(1, totalEm * fs), 0.3, l.smax);
    let x = 0;
    for (let i = 0; i < n; i++) {
      if (i > 0 && l.word[i] !== l.word[i - 1]) x += l.gapEm;
      const px0 = x * fs * scale;
      l.cx[i] = l.left + px0 + (av[i] * fs * scale) / 2;
      const tf = `translate(${px0.toFixed(2)}px,0) scale(${scale.toFixed(4)})`;
      const fv = `"wght" ${wv[i]}, "wdth" ${dv[i]}`;
      for (let c = 0; c < l.copies.length; c++) {
        if (!all && !isActive(c)) continue;
        const cp = l.copies[c];
        const g = cp.glyphs[i];
        if (!g) continue;
        if (cp.lastT[i] !== tf) {
          g.style.transform = tf;
          cp.lastT[i] = tf;
        }
        if (cp.lastV[i] !== fv) {
          g.style.fontVariationSettings = fv;
          cp.lastV[i] = fv;
        }
      }
      x += av[i];
    }
  };

  const setOn = (on: boolean) => roots.forEach((r) => (on ? r.setAttribute("data-vt", "on") : r.removeAttribute("data-vt")));

  let wasActive = roots.map(() => false);
  const frame = (now: number) => {
    if (!alive) return;
    raf = requestAnimationFrame(frame);
    if (!ready || !table) return;
    const act = roots.map((_, i) => isActive(i));
    const newly = act.some((a, i) => a && !wasActive[i]);
    wasActive = act;
    if (!act.some(Boolean)) return;
    const paused = opts.paused ? opts.paused() : false;
    // while the doors swing the letters hold their pose; a copy that has just come on screen is brought up to date first
    if (paused && !newly) return;
    if (sizesDirty) readSizes();
    if (rectDirty) readRects();
    const tension = opts.tension ? opts.tension() : 0;
    const idle = now - lastMove > 2200;
    lines.forEach((l, li) => step(l, li, now, tension, idle, paused));
  };

  /** reduced motion: one settled pose, no loop */
  const staticApply = () => {
    if (!table) return;
    if (sizesDirty) readSizes();
    if (rectDirty) readRects();
    t0 = -1e9;
    lines.forEach((l, li) => {
      l.k.fill(0.45);
      step(l, li, 1e9, 0, false, true);
    });
  };

  const onMove = (e: PointerEvent) => {
    px = e.clientX;
    py = e.clientY;
    lastMove = performance.now();
  };
  const onLeave = () => {
    lastMove = -1e9;
  };
  const onScroll = () => {
    rectDirty = true;
  };
  const onResize = () => {
    sizesDirty = true;
    rectDirty = true;
    if (opts.reduced && ready) queueMicrotask(staticApply);
  };
  const onMq = () => {
    collect();
    if (opts.reduced && ready) queueMicrotask(staticApply);
  };

  const io = new IntersectionObserver((es) => {
    for (const e of es) {
      const i = roots.indexOf(e.target as HTMLElement);
      if (i >= 0) seen[i] = e.isIntersecting;
    }
  });
  roots.forEach((r) => io.observe(r));
  const ro = new ResizeObserver(() => onResize());
  primary.querySelectorAll<HTMLElement>(".bl-name").forEach((n) => ro.observe(n));

  collect();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onResize);
  mq.addEventListener("change", onMq);
  if (!opts.reduced) {
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
  }

  // measure once the display font is in; until then the markup keeps its plain inline layout
  const start = () => {
    if (!alive) return;
    const sample = primary.querySelector<HTMLElement>("[data-g]");
    if (!sample) return;
    const all = roots.flatMap((r) => Array.from(r.querySelectorAll<HTMLElement>("[data-g]")).map((g) => (g.textContent ?? "").toUpperCase()));
    table = measureTable(sample, all);
    ready = true;
    t0 = performance.now();
    readSizes();
    readRects();
    if (opts.reduced) staticApply();
    else lines.forEach((l, li) => step(l, li, performance.now(), 0, true, false, true));
    setOn(true);
    if (!opts.reduced) raf = requestAnimationFrame(frame);
  };
  const family = getComputedStyle(primary.querySelector("[data-g]") ?? primary).fontFamily;
  const loaded = document.fonts ? Promise.race([document.fonts.load(`700 40px ${family}`), new Promise((r) => setTimeout(r, 1500))]) : Promise.resolve();
  loaded.then(() => document.fonts?.ready).then(start, start);

  return {
    refresh: onResize,
    destroy() {
      alive = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      mq.removeEventListener("change", onMq);
      setOn(false);
    },
  };
}
