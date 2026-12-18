// Variable type that moves its weight around. Letters near the pointer (or a slow
// virtual pointer when nobody is touching) gain weight and width, the rest give
// way, and the whole line is re-fitted to its container so it never overflows.
// Several copies of the same text (the hero and its door halves) stay in step.

type Line = { key: string; els: HTMLElement[]; glyphs: HTMLElement[][] };

export type VarTypeHandle = { destroy(): void; refresh(): void };

type Options = {
  reduced: boolean;
  /** 0..1, widens the letters as the doors open */
  tension?: () => number;
  /** min-width media query where words share one row */
  rowQuery?: string;
};

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const easeOutExpo = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));

const W_MIN = 480;
const W_MAX = 900;
const D_MIN = 54;
const D_MAX = 132;

export function startVarType(roots: HTMLElement[], opts: Options): VarTypeHandle {
  const primary = roots[0];
  const mq = window.matchMedia(opts.rowQuery ?? "(min-width: 900px)");
  let lines: Line[] = [];
  let state: number[][] = [];
  let raf = 0;
  let alive = true;
  let visible = true;
  const t0 = performance.now();
  let px = -1;
  let py = -1;
  let lastMove = -1e9;
  let vx = 0;

  const collect = () => {
    // clear font sizes when the layout mode flips
    roots.forEach((r) =>
      r.querySelectorAll<HTMLElement>("[data-vt-row],[data-vt-word]").forEach((e) => (e.style.fontSize = "")),
    );
    const rowsP = Array.from(primary.querySelectorAll<HTMLElement>("[data-vt-row]"));
    lines = [];
    rowsP.forEach((rowP, ri) => {
      const rowCopies = roots.map((r) => r.querySelectorAll<HTMLElement>("[data-vt-row]")[ri]).filter(Boolean);
      if (mq.matches) {
        lines.push({
          key: `r${ri}`,
          els: rowCopies,
          glyphs: rowCopies.map((r) => Array.from(r.querySelectorAll<HTMLElement>("[data-g]"))),
        });
      } else {
        const words = rowP.querySelectorAll<HTMLElement>("[data-vt-word]").length;
        for (let wi = 0; wi < words; wi++) {
          const copies = rowCopies.map((r) => r.querySelectorAll<HTMLElement>("[data-vt-word]")[wi]).filter(Boolean);
          lines.push({
            key: `r${ri}w${wi}`,
            els: copies,
            glyphs: copies.map((c) => Array.from(c.querySelectorAll<HTMLElement>("[data-g]"))),
          });
        }
      }
    });
    state = lines.map((l) => l.glyphs[0].map(() => 0));
  };

  const apply = (line: Line, i: number, wght: number, wdth: number) => {
    const v = `"wght" ${wght.toFixed(0)}, "wdth" ${wdth.toFixed(1)}`;
    for (const copy of line.glyphs) if (copy[i]) copy[i].style.fontVariationSettings = v;
  };

  const fit = (line: Line) => {
    const el = line.els[0];
    const parent = (el.closest(".bl-name") ?? el.parentElement) as HTMLElement;
    const avail = parent.clientWidth;
    const w = el.getBoundingClientRect().width;
    if (!w || !avail) return;
    const fs = parseFloat(getComputedStyle(el).fontSize);
    const next = clamp((fs * avail) / w, 20, 900);
    if (Math.abs(next - fs) > 0.15) for (const e of line.els) e.style.fontSize = `${next.toFixed(2)}px`;
  };

  const frame = (now: number) => {
    if (!alive) return;
    raf = requestAnimationFrame(frame);
    if (!visible) return;
    const tension = opts.tension ? opts.tension() : 0;
    const idle = now - lastMove > 2200;
    lines.forEach((line, li) => {
      const first = line.glyphs[0];
      const rect = line.els[0].getBoundingClientRect();
      // virtual pointer: slow sweep along the line when idle
      let cx = px;
      let cy = py;
      if (idle || px < 0) {
        const sweep = 0.5 + 0.5 * Math.sin(now * 0.00042 + li * 1.7);
        const target = rect.left + rect.width * (0.08 + 0.84 * sweep);
        vx = lerp(vx || target, target, 0.06);
        cx = vx;
        cy = rect.top + rect.height / 2;
      }
      const sigma = rect.width * 0.105;
      const n = first.length;
      for (let i = 0; i < n; i++) {
        const gr = first[i].getBoundingClientRect();
        const gx = gr.left + gr.width / 2;
        const gy = gr.top + gr.height / 2;
        const dx = cx - gx;
        const dy = (cy - gy) * 0.55;
        let s = Math.exp(-(dx * dx + dy * dy) / (2 * sigma * sigma));
        const wave = 0.5 + 0.5 * Math.sin(now * 0.0013 - i * 0.55 - li * 1.3);
        s = clamp(s * 0.95 + wave * 0.22);
        const e = easeOutExpo(clamp((now - t0 - 150 - (i + li * 6) * 55) / 1200));
        state[li][i] = lerp(state[li][i], s, 0.2);
        const k = state[li][i];
        const wght = lerp(100, lerp(W_MIN, W_MAX, k), e);
        const wdth = lerp(50, lerp(D_MIN, D_MAX, k) + tension * 26, e);
        apply(line, i, wght, wdth);
      }
      fit(line);
    });
  };

  const staticApply = () => {
    lines.forEach((line) => {
      line.glyphs[0].forEach((_, i) => apply(line, i, 760, 84));
      fit(line);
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
  const onResize = () => {
    collect();
    if (opts.reduced) staticApply();
  };
  const io = new IntersectionObserver((es) => {
    visible = es.some((e) => e.isIntersecting);
  });
  roots.forEach((r) => io.observe(r));

  collect();
  if (opts.reduced) {
    staticApply();
  } else {
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    raf = requestAnimationFrame(frame);
  }
  window.addEventListener("resize", onResize);
  mq.addEventListener("change", onResize);
  // fonts can arrive after first paint; fit again once they do
  document.fonts?.ready.then(() => alive && (opts.reduced ? staticApply() : undefined));

  return {
    refresh: onResize,
    destroy() {
      alive = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", onResize);
      mq.removeEventListener("change", onResize);
    },
  };
}
