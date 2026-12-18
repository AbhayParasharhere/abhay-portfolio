"use client";

import { useEffect, useRef } from "react";
import { HERO, STORY } from "../copy";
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

/** Used for the hero name and the contact title. Words are lines on a phone, one row on a laptop. */
export function VarTitle({ words, label, as: Tag = "h1" }: { words: string[]; label: string; as?: "h1" | "h2" }) {
  return (
    <Tag className="bl-name" aria-label={label}>
      <span className="bl-nrow" data-vt-row aria-hidden="true">
        {words.map((w) => (
          <span key={w} className="bl-nword" data-vt-word>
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
        <p className="bl-badge">
          <span className="bl-dot" />
          {HERO.badge}
        </p>
        <div className="bl-mid">
          <p className="bl-hello">{HERO.hello}</p>
          {clone ? (
            <div className="bl-name" aria-hidden="true">
              <span className="bl-nrow" data-vt-row>
                <span className="bl-nword" data-vt-word>
                  <Glyphs text="Abhay" />
                </span>
                <span className="bl-nword" data-vt-word>
                  <Glyphs text="Parashar." />
                </span>
              </span>
            </div>
          ) : (
            <VarTitle words={["Abhay", "Parashar."]} label={HERO.name} />
          )}
          {clone ? <p className="bl-headline">{HERO.headline}</p> : <h2 className="bl-headline">{HERO.headline}</h2>}
        </div>
        <div className="bl-foot">
          <div>
            <p className="bl-intro">{HERO.intro}</p>
            <p className="bl-looking">
              <mark>{HERO.looking}</mark>
            </p>
          </div>
          <div className="bl-ctas">
            <a className="bl-pill bl-pill--ink" href="#work" tabIndex={clone ? -1 : undefined}>
              {HERO.seeWork} <span aria-hidden="true">↓</span>
            </a>
            <a className="bl-pill bl-pill--ghost" href="#contact" tabIndex={clone ? -1 : undefined}>
              {HERO.getInTouch} <span aria-hidden="true">→</span>
            </a>
            <button
              type="button"
              className="bl-pill bl-pill--signal"
              onClick={onEnter}
              onPointerEnter={onWarm}
              onFocus={onWarm}
              tabIndex={clone ? -1 : undefined}
              data-room-opener={clone ? undefined : "hero"}
            >
              <span className="bl-door-ico" aria-hidden="true" />
              Enter the room
            </button>
            <span className="bl-hint">Optional 3D room. The page works without it.</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Doors({ onEnter, onWarm }: { onEnter: (e: React.MouseEvent<HTMLButtonElement>) => void; onWarm: () => void }) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const realRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage || !realRef.current || !leftRef.current || !rightRef.current) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let tension = 0;
    const vt = startVarType([realRef.current, leftRef.current, rightRef.current], {
      reduced,
      tension: () => tension,
    });

    if (reduced) {
      return () => vt.destroy();
    }

    let target = 0;
    let cur = 0;
    let open = -1;
    let settle = -1;
    let raf = 0;
    const clamp = (v: number) => Math.min(1, Math.max(0, v));
    const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

    const measure = () => {
      const total = section.offsetHeight - window.innerHeight;
      const top = section.getBoundingClientRect().top;
      target = clamp(-top / Math.max(1, total));
      stage.dataset.swap = window.scrollY > 2 ? "1" : "0";
    };
    const write = () => {
      const o = ease(clamp((cur - 0.07) / 0.5));
      const s = clamp((cur - 0.5) / 0.28);
      tension = o;
      if (Math.abs(o - open) > 0.0004) {
        stage.style.setProperty("--open", o.toFixed(4));
        open = o;
      }
      if (Math.abs(s - settle) > 0.0004) {
        stage.style.setProperty("--settle", s.toFixed(4));
        settle = s;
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
      vt.destroy();
    };
  }, []);

  return (
    <section className="bl-doors" ref={sectionRef} id="top" aria-label="Introduction">
      <span id="story" aria-hidden="true" style={{ position: "absolute", top: "172vh", left: 0, width: 1, height: 1 }} />
      <div className="bl-stage" ref={stageRef} data-swap="0">
        {/* behind the doors: the first panel of the PowerCompass story */}
        <div className="bl-reveal" id="story-open">
          <div className="bl-rv-grid">
            <div className="bl-rv-cell bl-rv-cell--a">
              <p className="bl-eyebrow bl-rv-tag">{STORY.tag}</p>
              <h2 className="bl-disp bl-rv-title">{STORY.section}</h2>
              <i className="bl-hl bl-hl--h" style={{ bottom: 0 }} />
            </div>
            <div className="bl-rv-cell bl-rv-cell--b">
              <h3 className="bl-rv-headline">{STORY.headline}</h3>
              <i className="bl-hl bl-hl--v" style={{ left: 0 }} />
              <i className="bl-hl bl-hl--h" style={{ bottom: 0 }} />
            </div>
            <div className="bl-rv-cell bl-rv-cell--c">
              <p className="bl-rv-lede">{STORY.lede}</p>
            </div>
            <div className="bl-rv-cell bl-rv-cell--d">
              <figure>
                <div className="bl-win bl-win--crop">
                  <div className="bl-win-bar">
                    <i />
                    <i />
                    <i />
                    <span>app.powercompasspro.com</span>
                  </div>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={STORY.screens.dashboard.src} alt="PowerCompass Pro core dashboard, design screen" width={1600} height={1040} />
                </div>
                <figcaption className="bl-cap">
                  <b>{STORY.screens.dashboard.title}</b>
                  <span>{STORY.screens.dashboard.note}</span>
                </figcaption>
              </figure>
              <i className="bl-hl bl-hl--v" style={{ left: 0 }} />
            </div>
          </div>
        </div>

        <div className="bl-door bl-door--l" ref={leftRef}>
          <HeroFace kind="clone" onEnter={onEnter} onWarm={onWarm} />
        </div>
        <div className="bl-door bl-door--r" ref={rightRef}>
          <HeroFace kind="clone" onEnter={onEnter} onWarm={onWarm} />
        </div>
        <div className="bl-real" ref={realRef}>
          <HeroFace kind="real" onEnter={onEnter} onWarm={onWarm} />
        </div>
      </div>
    </section>
  );
}
