"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { HERO, LINKS, RESUME, STORY } from "../copy";
import { RESUME_PDF } from "@/lib/site";
import { startVarType } from "./varType";

export function Glyphs({ text }: { text: string }) {
  return (
    <>
      {Array.from(text).map((ch, i) => (
        <span key={i} className="bl-g" data-g>
          {ch === " " ? " " : ch}
        </span>
      ))}
    </>
  );
}

/**
 * Width of each word in em at a middle pose of the variable font. Only used to size the
 * box before the script has measured anything, so the layout is already right at first paint.
 */
const EM: Record<string, number> = { Abhay: 3.1, "Parashar.": 5.5, "Get In": 3.6, Touch: 3.4 };
const emOf = (w: string) => EM[w] ?? w.length * 0.62;

/** Used for the hero name and the contact title. Words are lines on a phone, one row on a laptop. */
export function VarTitle({ words, label, as: Tag = "h1", clone }: { words: string[]; label?: string; as?: "h1" | "h2" | "div"; clone?: boolean }) {
  const row = words.reduce((n, w) => n + emOf(w), 0) + 0.2 * (words.length - 1);
  return (
    <Tag className="bl-name" {...(clone ? { "aria-hidden": true } : { "aria-label": label })}>
      <span className="bl-nrow" data-vt-row aria-hidden="true" style={{ "--em-row": row } as React.CSSProperties}>
        {words.map((w) => (
          <span key={w} className="bl-nword" data-vt-word style={{ "--em": emOf(w) } as React.CSSProperties}>
            <Glyphs text={w} />
          </span>
        ))}
      </span>
    </Tag>
  );
}

type FaceProps = { kind: "real" | "clone"; onEnter: (e: React.MouseEvent<HTMLButtonElement>) => void; onWarm: () => void };

function HeroFace({ kind, onEnter, onWarm }: FaceProps) {
  const clone = kind === "clone";
  return (
    <div className="bl-face" aria-hidden={clone || undefined}>
      <div className="bl-face-in">
        <div className="bl-badges">
          <p className="bl-badge">{HERO.badge}</p>
          <p className="bl-badge bl-badge--on">
            <span className="bl-dot" />
            {HERO.available}
          </p>
        </div>
        <div className="bl-mid">
          <p className="bl-hello">{HERO.hello}</p>
          <VarTitle words={["Abhay", "Parashar."]} label={HERO.name} clone={clone} as={clone ? "div" : "h1"} />
        </div>
        {clone ? <p className="bl-headline">{HERO.headline}</p> : <h2 className="bl-headline">{HERO.headline}</h2>}
        <div className="bl-copy">
          <p className="bl-hook">{HERO.hook}</p>
          <p className="bl-intro">{HERO.intro}</p>
          <div className="bl-ctas">
            <a className="bl-btn bl-btn--main" href="#story" tabIndex={clone ? -1 : undefined}>
              {HERO.seeWork} <span aria-hidden="true">↓</span>
            </a>
            <a className="bl-btn bl-btn--quiet" href={`mailto:${LINKS.email}`} tabIndex={clone ? -1 : undefined}>
              {HERO.getInTouch} <span aria-hidden="true">↗</span>
            </a>
            {RESUME_PDF ? (
              <a className="bl-btn bl-btn--quiet" href={RESUME_PDF} download={RESUME.file} aria-label={RESUME.aria} tabIndex={clone ? -1 : undefined}>
                {HERO.resume} <span aria-hidden="true">↓</span>
              </a>
            ) : null}
          </div>
        </div>
        <button
          type="button"
          className="bl-3d"
          onClick={onEnter}
          onPointerEnter={onWarm}
          onFocus={onWarm}
          tabIndex={clone ? -1 : undefined}
          data-room-opener={clone ? undefined : "hero"}
        >
          <span className="bl-3d-img">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/concepts/room-teaser.webp" width={1200} height={750} alt="" decoding="async" />
          </span>
          <span className="bl-3d-t">
            <span className="bl-3d-h">Walk through my work in 3D</span>
            <span className="bl-3d-s">Optional 3D room. The page works without it.</span>
          </span>
          <span className="bl-3d-go" aria-hidden="true">
            →
          </span>
        </button>
      </div>
    </div>
  );
}

// Keep in sync with the static layout in blend.css, including screen rotation.
const staticQuery = "(max-width: 899px), (max-height: 550px), (pointer: coarse), (prefers-reduced-motion: reduce)";
function watchLayout(onChange: () => void) {
  const media = window.matchMedia(staticQuery);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}
const isStatic = () => window.matchMedia(staticQuery).matches;
const serverLayout = () => true;

/** An illustrative goal, kept independent of any client data or private product UI. */
function GoalExample() {
  return (
    <figure className="pc-example">
      <div className="pc-board">
        <div className="pc-sheet">
          <div className="pc-mode">
            <span>Sample goal</span>
            <div role="radiogroup" aria-label="Compare goal layouts">
              <label><input type="radio" name="pc-layout" value="before" />Before</label>
              <label><input type="radio" name="pc-layout" value="after" defaultChecked />After</label>
            </div>
          </div>
          <div className="pc-goal">
            <svg aria-hidden="true" width="36" height="36" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <rect x="5" y="3" width="22" height="23" rx="5" />
              <path d="M5 16h22M5 8h22M9 26v3m14-3v3M13 21h6" />
              <circle cx="9" cy="21" r="1" /><circle cx="23" cy="21" r="1" />
            </svg>
            <strong>Take the bus to work</strong>
          </div>
          <div className="pc-views">
            <p className="pc-before">Two of the three steps for this goal are complete. The person has chosen a bus route and found the nearest stop. The remaining step is to ride the route independently.</p>
            <div className="pc-after">
              <div className="pc-meter"><i /><i /><i /><span>2 of 3 complete</span></div>
              <ol>
                {["Choose a bus route", "Find the nearest stop", "Ride independently"].map((text, i) => (
                  <li key={text}>
                    <span aria-hidden="true">{i === 2 ? "→" : "✓"}</span>
                    <span className="sr-only">{i === 2 ? "Next" : "Complete"} </span>{text}
                    {i === 2 && <b>Next</b>}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
      <figcaption><span>Illustration</span> {STORY.redesign}</figcaption>
    </figure>
  );
}

export default function Doors({ onEnter, onWarm }: { onEnter: (e: React.MouseEvent<HTMLButtonElement>) => void; onWarm: () => void }) {
  const reduced = useSyncExternalStore(watchLayout, isStatic, serverLayout);
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const realRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage || !realRef.current || !leftRef.current || !rightRef.current) return;
    stage.dataset.swap = "0";

    let tension = 0;
    let lastScroll = -1e9;
    const vt = startVarType([realRef.current, leftRef.current, rightRef.current], {
      reduced,
      tension: () => tension,
      // the name is stacked on every width here
      rowQuery: "(min-width: 99999px)",
      // the real hero is shown before the first scroll, the two door halves after it
      active: (i) => (i === 0 ? stage.dataset.swap !== "1" : stage.dataset.swap === "1"),
      paused: () => performance.now() - lastScroll < 160,
    });

    // the header follows what is under it: ink on the paper hero, bone once the story shows
    const root = section.closest<HTMLElement>(".bl");
    const setTone = (t: "light" | "dark") => {
      if (root && root.dataset.tone !== t) root.dataset.tone = t;
    };

    if (reduced) {
      const hero = realRef.current;
      const onS = () => setTone(hero.getBoundingClientRect().bottom > 60 ? "light" : "dark");
      const observer = new ResizeObserver(onS);
      observer.observe(hero);
      onS();
      window.addEventListener("scroll", onS, { passive: true });
      return () => {
        observer.disconnect();
        window.removeEventListener("scroll", onS);
        vt.destroy();
      };
    }

    let target = 0;
    let cur = 0;
    let open = -1;
    let raf = 0;
    const clamp = (v: number) => Math.min(1, Math.max(0, v));
    const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

    const measure = () => {
      const total = section.offsetHeight - window.innerHeight;
      const top = section.getBoundingClientRect().top;
      target = clamp(-top / Math.max(1, total));
      stage.dataset.swap = window.scrollY > 2 ? "1" : "0";
    };
    // scroll-driven values are written straight onto the few elements that use them,
    // so the browser never has to restyle the whole stage on every scroll frame
    const left = leftRef.current;
    const right = rightRef.current;
    const shades = Array.from(stage.querySelectorAll<HTMLElement>(".bl-shade"));
    const reveal = stage.querySelector<HTMLElement>(".bl-reveal");
    const glow = stage.querySelector<HTMLElement>(".bl-rv-glow");
    const dim = stage.querySelector<HTMLElement>(".bl-rv-dim");
    const write = () => {
      const o = ease(clamp((cur - 0.07) / 0.5));
      tension = o;
      // flip as soon as the doors start to open: the dark bar reads on paper and on plum, ink on paper does not
      setTone(o < 0.1 ? "light" : "dark");
      if (Math.abs(o - open) > 0.0004) {
        open = o;
        left.style.transform = `rotateY(${(o * 122).toFixed(2)}deg)`;
        right.style.transform = `rotateY(${(o * -122).toFixed(2)}deg)`;
        const sh = (o * 0.95).toFixed(3);
        shades.forEach((e) => (e.style.opacity = sh));
        if (reveal) reveal.style.transform = `scale(${(1.12 - o * 0.12).toFixed(4)})`;
        if (glow) glow.style.opacity = o.toFixed(3);
        if (dim) dim.style.opacity = (0.72 * (1 - o)).toFixed(3);
      }
    };
    const tick = () => {
      raf = 0;
      cur += (target - cur) * 0.16;
      if (Math.abs(target - cur) < 0.0006) cur = target;
      write();
      if (cur !== target) raf = requestAnimationFrame(tick);
    };
    const onScroll = () => {
      lastScroll = performance.now();
      measure();
      if (!raf) raf = requestAnimationFrame(tick);
    };
    measure();
    cur = target;
    write();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
      stage.dataset.swap = "0";
      [left, right, reveal].forEach((el) => el?.style.removeProperty("transform"));
      [glow, dim, ...shades].forEach((el) => el?.style.removeProperty("opacity"));
      vt.destroy();
    };
  }, [reduced]);

  return (
    <section className="bl-doors" ref={sectionRef} id="top" aria-label="Introduction">
      <span id="story" aria-hidden="true" />
      <div className="bl-stage" ref={stageRef} data-swap="0">
        <div className="bl-real" ref={realRef}>
          <HeroFace kind="real" onEnter={onEnter} onWarm={onWarm} />
        </div>
        {/* behind the doors: the first panel of the PowerCompass story */}
        <div className="bl-reveal" id="story-open">
          <i className="bl-rv-glow" aria-hidden="true" />
          <i className="bl-rv-dim" aria-hidden="true" />
          <div className="pc-scene">
            <div className="pc-copy">
              <p className="bl-eyebrow">{STORY.section} Pro · {STORY.tag}</p>
              <h2 className="bl-disp">{STORY.headline}<span>.</span></h2>
              <p>{STORY.lede}</p>
              <p>{STORY.context}</p>
              <p>{STORY.pause}</p>
            </div>
            <GoalExample />
          </div>
        </div>

        <div className="bl-door bl-door--l" ref={leftRef}>
          <HeroFace kind="clone" onEnter={onEnter} onWarm={onWarm} />
          <i className="bl-shade" aria-hidden="true" />
        </div>
        <div className="bl-door bl-door--r" ref={rightRef}>
          <HeroFace kind="clone" onEnter={onEnter} onWarm={onWarm} />
          <i className="bl-shade" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
