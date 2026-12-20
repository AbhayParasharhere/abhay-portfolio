"use client";

import { useEffect, useRef } from "react";
import {
  ABOUT,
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

function Win({ src, alt, bar, className = "", w, h }: { src: string; alt: string; bar?: string; className?: string; w: number; h: number }) {
  return (
    <div className={`bl-win ${className}`}>
      <div className="bl-win-bar">
        <i />
        <i />
        <i />
        {bar ? <span>{bar}</span> : null}
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} width={w} height={h} loading="lazy" decoding="async" />
    </div>
  );
}

/** every screen says what it is, so a design mockup is never mistaken for the running product */
function Kind({ kind }: { kind: "product" | "mockup" }) {
  return kind === "product" ? <em className="bl-kind bl-kind--product">Product screenshot · sample data</em> : <em className="bl-kind bl-kind--mock">Design mockup</em>;
}

function Shots({ chapter }: { chapter: Shot["chapter"] }) {
  const list = SHOTS.filter((x) => x.chapter === chapter);
  if (!list.length) return null;
  return (
    <>
      {list.map((x) => (
        <figure className="bl-rv bl-shot" key={x.src}>
          <Win src={x.src} alt={x.alt} w={x.w} h={x.h} />
          <figcaption className="bl-cap">
            <Kind kind={x.kind} />
            <b>{x.title}</b>
            <span>{x.note}</span>
          </figcaption>
        </figure>
      ))}
    </>
  );
}

export function Story() {
  const { problem, decision, built, outcome, screens, evidence } = STORY;
  return (
    <div className="bl-story">
      <section className="bl-evi" aria-label={evidence.label} data-section="case-study-evidence">
        <p className="bl-eyebrow bl-rv">{evidence.label}</p>
        <ul>
          {evidence.items.map((it, i) => (
            <li className="bl-rv" style={d(i)} key={it.label}>
              <b>{it.value}</b>
              <span>{it.label}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="bl-chap" aria-labelledby="ch1" data-section="case-study-problem">
        <div className="bl-chap-lab">
          <span className="bl-num bl-disp" aria-hidden="true">01</span>
          <p className="bl-eyebrow" id="ch1">01 · {problem.label}</p>
        </div>
        <div className="bl-chap-body">
          {problem.body.map((t, i) => (
            <p key={i} className="bl-rv" style={d(i)}>{t}</p>
          ))}
          <Shots chapter="problem" />
        </div>
      </section>

      <section className="bl-chap" aria-labelledby="ch2" data-section="case-study-decision">
        <div className="bl-chap-lab">
          <span className="bl-num bl-disp" aria-hidden="true">02</span>
          <p className="bl-eyebrow" id="ch2">02 · {decision.label}</p>
        </div>
        <div className="bl-chap-body">
          {decision.body.map((t, i) => (
            <p key={i} className="bl-rv" style={d(i)}>{t}</p>
          ))}
          <Shots chapter="decision" />
        </div>
      </section>

      <section className="bl-chap bl-chap--wide" aria-labelledby="ch3" data-section="case-study-what-i-built">
        <div className="bl-chap-lab">
          <span className="bl-num bl-disp" aria-hidden="true">03</span>
          <p className="bl-eyebrow" id="ch3">03 · {built.label}</p>
        </div>
        <div className="bl-chap-body">
          {built.body.map((t, i) => (
            <p key={i} className="bl-rv" style={d(i)}>{t}</p>
          ))}
          <Shots chapter="built" />
          <figure className="bl-rv bl-tilt-wrap">
            <div className="bl-tilt" data-tilt>
              <Win src={screens.analytics.src} alt="PowerCompass Pro reporting and analytics, design mockup" bar="/analytics" w={1600} h={1040} />
            </div>
            <figcaption className="bl-cap">
              <Kind kind={screens.analytics.kind} />
              <b>{screens.analytics.title}</b>
              <span>{screens.analytics.note}</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="bl-chap" aria-labelledby="ch4" data-section="case-study-outcome">
        <div className="bl-chap-lab">
          <span className="bl-num bl-disp" aria-hidden="true">04</span>
          <p className="bl-eyebrow" id="ch4">04 · {outcome.label}</p>
        </div>
        <div className="bl-chap-body">
          {outcome.body.map((t, i) => (
            <p key={i} className="bl-rv" style={d(i)}>{t}</p>
          ))}
          <Shots chapter="outcome" />
        </div>
      </section>

      <section className="bl-pitch" aria-label="Closing note" data-section="case-study-closing">
        <p className="bl-pitch-t bl-rv">{STORY.pitch}</p>
        <div className="bl-pitch-ask bl-rv" style={d(1)}>
          <span>{STORY.ask}</span>
          <a className="bl-pill bl-pill--ink" href="#think">
            Read the fix <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>
    </div>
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
            <article className="bl-proj" key={p.title}>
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

export function Experience() {
  const main = EXPERIENCE.filter((x) => x.primary);
  const student = EXPERIENCE.filter((x) => !x.primary);
  return (
    <section className="bl-sec" id="experience" aria-labelledby="xp-h">
      <div className="bl-sec-h bl-rv">
        <h2 className="bl-disp" id="xp-h">{SECTIONS.experience}</h2>
      </div>
      <div className="bl-xp">
        {main.map((x) => (
          <article className="bl-xp-item bl-rv" key={x.company}>
            <div className="bl-xp-head">
              <h3 className="bl-disp bl-xp-co">{x.company}</h3>
              <p className="bl-xp-role">{x.role}</p>
              <p className="bl-xp-meta">
                <span className="bl-xp-type">{x.type}</span>
                <span className="bl-eyebrow bl-xp-per">{x.period}</span>
              </p>
            </div>
            <div>
              {x.scope ? <p className="bl-xp-scope">{x.scope}</p> : null}
              <ul className="bl-xp-list">
                {x.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
      <div className="bl-xp bl-xp--sub">
        <p className="bl-eyebrow bl-rv">Student roles and leadership</p>
        {student.map((x) => (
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
