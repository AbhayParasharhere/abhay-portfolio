"use client";

import { useEffect, useRef } from "react";
import {
  ABOUT,
  AI_WORK,
  BUILDING,
  CONTACT,
  EXPERIENCE,
  LINKS,
  NOTEWORTHY,
  RESUME,
  SECTIONS,
  SHOTS,
  STORY,
  TAKES,
  TECH,
  WORK,
  type Shot,
} from "../copy";
import { RESUME_PDF } from "@/lib/site";
import { startVarType } from "./varType";
import { VarTitle } from "./Doors";

const d = (n: number) => ({ "--d": n }) as React.CSSProperties;

/** The image opens at its native size for phone readers. */
function Exhibit({ image }: { image: Shot }) {
  return (
    <figure className="pc-exhibit">
      <a href={image.src} target="_blank" rel="noopener noreferrer" aria-label={`Open ${image.title} full size in a new tab`}>
        <div className="bl-win">
          <div className="bl-win-bar">
            <i /><i /><i />
            <span>Full size ↗</span>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image.src} alt={image.alt} width={image.w} height={image.h} loading="lazy" decoding="async" />
        </div>
      </a>
      <figcaption>
        <span className="bl-eyebrow">{image.kind === "product" ? "Product screenshot · sample data" : "Design mockup"}</span>
        {image.note}
      </figcaption>
    </figure>
  );
}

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

export function Story() {
  const details = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const reveal = () => {
      const panel = details.current;
      if (!panel) return;
      const target = ["#board-dashboard", "#form-editor"].includes(location.hash)
        ? panel.querySelector(location.hash)
        : location.hash === "#story" ? panel : null;
      if (!target) return;
      panel.open = true;
      target.scrollIntoView({ block: "start" });
    };
    reveal();
    window.addEventListener("hashchange", reveal);
    return () => window.removeEventListener("hashchange", reveal);
  }, []);
  const { problem, decision, built, outcome, evidence } = STORY;
  const chapters = [
    { key: "problem", id: "problem", ...problem },
    { key: "decision", id: "decision", ...decision },
    { key: "built", id: "what-i-built", ...built },
  ];
  return (
    <details id="story" ref={details} className="bl-story" onToggle={e => {
      if (!e.currentTarget.open && ["#story", "#board-dashboard", "#form-editor"].includes(location.hash))
        history.replaceState(history.state, "", location.pathname + location.search);
    }}>
      <summary>
        <span><span className="bl-eyebrow">Case study · PowerCompass Pro</span>
          <strong>How six staff interviews changed the CRM I built</strong>
        </span>
        <span aria-hidden="true">+</span>
      </summary>
      <div className="pc-opening">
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
      <section className="pc-review" aria-labelledby="pc-review-title">
        <div>
          <p className="bl-eyebrow">Back with staff</p>
          <h3 id="pc-review-title">How staff shaped the user guide</h3>
        </div>
        <div>
          <p>{STORY.review}</p>
          <p>{STORY.guide}</p>
          <p>{STORY.retest}</p>
        </div>
      </section>
      {chapters.map(({ key, id, label, title, body }, i) => (
        <section key={key} id={key === "decision" ? "board-dashboard" : key === "problem" ? "form-editor" : undefined} className="pc-chapter" aria-labelledby={`pc-${id}`} data-section={`case-study-${id}`}>
          <div className="pc-narrative">
            <p className="bl-eyebrow">0{i + 1} / {label}</p>
            <h3 id={`pc-${id}`}>{title}</h3>
            {body.map((line) => <p key={line}>{line}</p>)}
          </div>
          {SHOTS.filter((image) => image.chapter === key).map((image) => <Exhibit key={image.src} image={image} />)}
        </section>
      ))}
      <section className="bl-pitch pc-ending" aria-labelledby="pc-outcome" data-section="case-study-outcome">
        <div>
          <p className="bl-eyebrow">{outcome.label}</p>
          <h3 id="pc-outcome">{outcome.title}</h3>
        </div>
        <div>{outcome.body.map((line) => <p key={line}>{line}</p>)}</div>
      </section>
      <section className="bl-evi" aria-label={evidence.label} data-section="case-study-evidence">
        <p className="bl-eyebrow">{evidence.label}</p>
        <ul>
          {evidence.items.map((item) => (
            <li key={item.label}><b>{item.value}</b><span>{item.label}</span></li>
          ))}
        </ul>
      </section>
      <a className="case-close" href="#story" onClick={e => {
        e.preventDefault();
        const panel = details.current;
        if (!panel) return;
        panel.open = false;
        panel.querySelector("summary")?.focus({ preventScroll: true });
        panel.scrollIntoView();
      }}>Close case study ↑</a>
    </details>
  );
}

export function About() {
  return (
    <section className="bl-sec" id="about" aria-labelledby="about-h">
      <div className="bl-sec-h bl-rv">
        <h2 className="bl-disp" id="about-h">{SECTIONS.about}</h2>
      </div>
      <div className="bl-about">
        <div className="bl-rv">
          <div className="bl-arch">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/concepts/portrait.webp" alt="Abhay Parashar" width={640} height={640} loading="lazy" decoding="async" />
          </div>
        </div>
        <div className="bl-about-text">
          {ABOUT.map((t, i) => (
            <p key={i} className="bl-rv" style={d(i)}>{t}</p>
          ))}
          <section className="bl-card bl-ai-note" id="ai-development" aria-labelledby="ai-title">
            <h3 id="ai-title">{AI_WORK.title}</h3>
            <p>{AI_WORK.now}</p>
            <p>{AI_WORK.stack}</p>
          </section>
        </div>
        <div className="bl-side">
          <div className="bl-card bl-rv" style={d(1)}>
            <p className="bl-eyebrow">
              <span className="bl-dot" />
              {BUILDING.title}
            </p>
            <ul>
              {BUILDING.items.map((it) => (
                <li key={it.name}>
                  <b>{it.name}</b>
                  <span>{it.status}</span>
                </li>
              ))}
            </ul>
          </div>
          <ul className="bl-chips bl-rv" style={d(2)}>
            {TECH.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="bl-xp bl-xp--sub">
        <p className="bl-eyebrow bl-rv">Student roles and leadership</p>
        {EXPERIENCE.filter(x => !x.primary).map((x) => (
          <article className="bl-xp-item bl-rv" key={x.company}>
            <div className="bl-xp-head">
              <h3 className="bl-xp-co">{x.company}</h3>
              <p className="bl-xp-role">{x.role}</p>
              <p className="bl-xp-meta">
                <span className="bl-xp-type">{x.type}</span>
                <span className="bl-eyebrow bl-xp-per">{x.period}</span>
              </p>
            </div>
            <ul className="bl-xp-list">
              {x.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

const WORK_IMG = [
  { src: "/erd.webp", w: 749, h: 439, erd: true },
  { src: "/concepts/training-portal.webp", w: 1600, h: 1138 },
  { src: "/concepts/poster-maker.webp", w: 1600, h: 898 },
] as const;

export function Work() {
  return (
    <section className="bl-sec" id="work" aria-labelledby="work-h">
      <div className="bl-sec-h bl-rv">
        <h2 className="bl-disp" id="work-h">{SECTIONS.work}</h2>
      </div>
      <div className="bl-work">
        {WORK.map((p, i) => {
          const img = WORK_IMG[i];
          return (
            <article className="bl-proj" id={p.id} key={p.title}>
              <div className="bl-proj-fig bl-rv">
                <div className="bl-tilt" data-tilt>
                  <div className={`bl-win ${"erd" in img ? "bl-erd" : ""}`}>
                    <div className="bl-win-bar">
                      <i />
                      <i />
                      <i />
                    </div>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={img.src} alt={p.title} width={img.w} height={img.h} loading="lazy" decoding="async" />
                  </div>
                </div>
              </div>
              <div className="bl-rv" style={d(1)}>
                <p className="bl-eyebrow bl-proj-l">{p.label}</p>
                <h3 className="bl-disp bl-proj-t">{p.title}</h3>
                <dl className="bl-facts">
                  <div>
                    <dt>The problem</dt>
                    <dd>{p.problem}</dd>
                  </div>
                  <div>
                    <dt>What I did</dt>
                    <dd>{p.contribution}</dd>
                  </div>
                  <div>
                    <dt>The hard part</dt>
                    <dd>{p.challenge}</dd>
                  </div>
                  <div>
                    <dt>Outcome</dt>
                    <dd>{p.outcome}</dd>
                  </div>
                </dl>
                <ul className="bl-stack">
                  {p.stack.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
                {p.links.length > 0 ? (
                  <div className="bl-proj-links">
                    {p.links.map((l) => (
                      <a key={l.url} className="bl-proj-link" href={l.url} target="_blank" rel="noreferrer">
                        {l.label} <span aria-hidden="true">↗</span>
                      </a>
                    ))}
                  </div>
                ) : (
                  <p className="bl-proj-note">{p.note}</p>
                )}
              </div>
            </article>
          );
        })}
      </div>

      <div className="bl-more">
        <h3 className="bl-disp bl-rv">{NOTEWORTHY.title}</h3>
        <p className="bl-rv" style={d(1)}>{NOTEWORTHY.note}</p>
        <ul className="bl-rows">
          {NOTEWORTHY.items.map((p) => (
            <li className="bl-row bl-rv" key={p.title}>
              <h4>
                {p.url ? (
                  <a href={p.url} target="_blank" rel="noreferrer">
                    {p.title} <span aria-hidden="true">↗</span>
                  </a>
                ) : (
                  p.title
                )}
              </h4>
              <p>{p.description}</p>
              <ul>
                {p.stack.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Think() {
  return (
    <section className="bl-sec bl-think" id="think" aria-labelledby="think-h">
      <div className="bl-sec-h bl-rv">
        <h2 className="bl-disp" id="think-h">{SECTIONS.think}</h2>
      </div>
      <div>
        {TAKES.map((t, i) => (
          <article className="bl-take bl-rv" key={t.title}>
            <span className="bl-n bl-eyebrow">{String(i + 1).padStart(2, "0")}.</span>
            <h3>{t.title}</h3>
            <p>{t.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Contact() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const vt = startVarType([el], { reduced });
    return () => vt.destroy();
  }, []);
  return (
    <section className="bl-contact" id="contact" ref={ref} aria-label={CONTACT.title}>
      <p className="bl-eyebrow">{CONTACT.eyebrow}</p>
      <div className="bl-contact-t">
        <VarTitle as="h2" words={["Get In", "Touch"]} label={CONTACT.title} />
      </div>
      <div className="bl-contact-body">
        <p className="bl-rv">{CONTACT.body}</p>
        <div className="bl-rv" style={d(1)}>
          <div className="bl-contact-act">
            <a className="bl-pill bl-pill--ink" href={`mailto:${LINKS.email}`}>
              {CONTACT.sayHello} <span aria-hidden="true">→</span>
            </a>
            <a href={`mailto:${LINKS.email}`} style={{ fontWeight: 600 }}>{LINKS.email}</a>
          </div>
          <div className="bl-contact-links">
            <a href={LINKS.github} target="_blank" rel="noreferrer">GitHub profile</a>
            <a href={LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={`mailto:${LINKS.email}`}>Email</a>
            {RESUME_PDF ? (
              <a href={RESUME_PDF} download={RESUME.file} aria-label={RESUME.aria}>
                {RESUME.name} (PDF)
              </a>
            ) : null}
          </div>
        </div>
      </div>
      <p className="bl-foot2">
        {CONTACT.footer} · Next.js + Tailwind · Vercel
      </p>
    </section>
  );
}
