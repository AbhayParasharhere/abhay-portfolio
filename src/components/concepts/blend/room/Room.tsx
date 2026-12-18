"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ABOUT, BUILDING, CONTACT, EXPERIENCE, HERO, LINKS, SECTIONS, STORY, WORK } from "../../copy";
import { createEngine, type Engine } from "./engine";
import { IS_ILLUSTRATION, STATION_IDS, STATION_NAME, type StationId } from "./stations";

const ALERT_SENTENCE = "Scheduled database jobs that send alerts in the app, by email and to Microsoft Teams.";
const AGENT_SENTENCE = "Right now I'm finishing a multi-tenant CRM for a nonprofit and building an operations platform with AI agents for a live manufacturing business.";

function Stack({ items }: { items: readonly string[] }) {
  return (
    <ul className="bl-p-stack">
      {items.map((s) => (
        <li key={s}>{s}</li>
      ))}
    </ul>
  );
}

function PanelBody({
  id,
  agentDone,
  onConfirm,
  onRing,
  onJump,
  allFound,
}: {
  id: StationId;
  agentDone: boolean;
  onConfirm: () => void;
  onRing: () => void;
  onJump: (href: string) => void;
  allFound: boolean;
}) {
  const work = id === "erd" ? WORK[0] : id === "training" ? WORK[1] : id === "poster" ? WORK[2] : null;
  return (
    <>
      {IS_ILLUSTRATION[id] && <span className="bl-tag-ill">Illustration</span>}
      {allFound && id === "contact" && <p className="bl-eyebrow">9 / 9</p>}
      {id === "dashboard" && (
        <>
          <p className="bl-eyebrow">{STORY.tag}</p>
          <h3 id="bl-panel-h">{STORY.section}</h3>
          <p>{STORY.headline}</p>
          <p>{STORY.lede}</p>
          <div className="bl-p-links">
            <button type="button" className="is-main" onClick={() => onJump("#story")}>
              Read the case study
            </button>
          </div>
        </>
      )}
      {id === "alerts" && (
        <>
          <p className="bl-eyebrow">{STORY.built.label}</p>
          <h3 id="bl-panel-h">Alerts</h3>
          <p>{ALERT_SENTENCE}</p>
          <div className="bl-p-links">
            <button type="button" className="is-main" onClick={onRing}>
              Ring again
            </button>
          </div>
        </>
      )}
      {id === "agent" && (
        <>
          <p className="bl-eyebrow">{BUILDING.items[1].status}</p>
          <h3 id="bl-panel-h">{BUILDING.items[1].name}</h3>
          <p>{AGENT_SENTENCE}</p>
          <div className={`bl-ticket ${agentDone ? "is-done" : ""}`}>
            <b>Proposed change</b>
            <div>
              <span className="st" />
              {agentDone ? "Confirmed" : "Waiting"}
            </div>
          </div>
          <div className="bl-p-links">
            <button type="button" className="is-main" onClick={onConfirm} disabled={agentDone}>
              Confirm
            </button>
          </div>
        </>
      )}
      {work && (
        <>
          <p className="bl-eyebrow">{work.label}</p>
          <h3 id="bl-panel-h">{work.title}</h3>
          <p>{work.description}</p>
          <Stack items={work.stack} />
          <div className="bl-p-links">
            <a className="is-main" href={LINKS.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            {id === "training" && (
              <a href={work.href} target="_blank" rel="noreferrer">
                Live Demo
              </a>
            )}
          </div>
        </>
      )}
      {id === "experience" && (
        <>
          <h3 id="bl-panel-h">{SECTIONS.experience}</h3>
          <ul className="bl-xp-p">
            {EXPERIENCE.map((x) => (
              <li key={x.company}>
                <b>
                  {x.role}, {x.company}
                </b>
                <span>{x.period}</span>
                <ul>
                  {x.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </>
      )}
      {id === "contact" && (
        <>
          <p className="bl-eyebrow">{CONTACT.eyebrow}</p>
          <h3 id="bl-panel-h">{CONTACT.title}</h3>
          <p>{CONTACT.body}</p>
          <div className="bl-p-links">
            <a className="is-main" href={`mailto:${LINKS.email}`}>
              {CONTACT.sayHello} →
            </a>
            <a href={LINKS.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href={LINKS.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>
          <p style={{ marginTop: 14 }}>{LINKS.email}</p>
        </>
      )}
      {id === "about" && (
        <>
          <h3 id="bl-panel-h">{SECTIONS.about}</h3>
          {ABOUT.map((t) => (
            <p key={t.slice(0, 20)}>{t}</p>
          ))}
          <p className="bl-eyebrow" style={{ marginTop: 18 }}>
            {BUILDING.title}
          </p>
          {BUILDING.items.map((b) => (
            <p key={b.name} style={{ margin: "0 0 6px" }}>
              <b>{b.name}</b> — {b.status}
            </p>
          ))}
          <p style={{ marginTop: 14 }}>{HERO.looking}</p>
        </>
      )}
    </>
  );
}

export default function Room({ onExit }: { onExit: () => void }) {
  const wrap = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const engine = useRef<Engine | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const panelOpen = useRef<StationId | null>(null);
  const objOpen = useRef(false);
  const [status, setStatus] = useState<"boot" | "ready" | "error">("boot");
  const [near, setNear] = useState<StationId | null>(null);
  const [found, setFound] = useState<StationId[]>([]);
  const [panel, setPanel] = useState<StationId | null>(null);
  const [panelIn, setPanelIn] = useState(false);
  const [agentDone, setAgentDone] = useState(false);
  const [list, setList] = useState(false);
  // the room only mounts after a click, so window is always there
  const [coarse] = useState(() => window.matchMedia("(pointer: coarse)").matches);
  const [liveFound, setLiveFound] = useState("");
  const [hintTimeout, setHintTimeout] = useState(false);

  // the controls hint goes away once you have played a little
  useEffect(() => {
    const t = window.setTimeout(() => setHintTimeout(true), 9000);
    return () => window.clearTimeout(t);
  }, []);
  const hint = !hintTimeout && found.length === 0;

  useEffect(() => {
    panelOpen.current = panel;
    objOpen.current = list;
  }, [panel, list]);

  const closePanel = useCallback(() => {
    const id = panelOpen.current;
    if (!id) return;
    setPanelIn(false);
    setPanel(null);
    engine.current?.setPaused(false);
    engine.current?.closeStation(id);
    wrap.current?.closest<HTMLElement>(".bl-room-host")?.focus({ preventScroll: true });
  }, []);

  const jump = useCallback(
    (href: string) => {
      onExit();
      window.setTimeout(() => document.querySelector(href)?.scrollIntoView({ behavior: "auto", block: "start" }), 620);
    },
    [onExit],
  );

  // engine lifecycle
  useEffect(() => {
    const host = wrap.current;
    if (!host) return;
    const isCoarse = coarse;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const canvas = document.createElement("canvas");
    canvas.className = "bl-room-cv";
    canvas.setAttribute("aria-hidden", "true");
    host.appendChild(canvas);
    canvasRef.current = canvas;
    let eng: Engine | null = null;
    let dead = false;
    try {
      eng = createEngine({
        canvas,
        reduced,
        coarse: isCoarse,
        onNear: (id) => setNear(id),
        onOpen: (id) => {
          setPanel(id);
          requestAnimationFrame(() => {
            setPanelIn(true);
            panelRef.current?.focus({ preventScroll: true });
          });
          engine.current?.setPaused(true, id);
        },
        onFound: (f) => {
          setFound(f);
          setLiveFound(`${f.length} of ${STATION_IDS.length} opened`);
        },
        onAllFound: () => {
          window.setTimeout(() => {
            setPanel("contact");
            requestAnimationFrame(() => setPanelIn(true));
            engine.current?.setPaused(true, "contact");
          }, 900);
        },
        onHover: (on) => canvas.classList.toggle("is-pointer", on),
        onGrab: (on) => canvas.classList.toggle("is-grab", on),
        onAgent: (d) => setAgentDone(d),
      });
      engine.current = eng;
      queueMicrotask(() => {
        if (!dead) setStatus("ready");
      });
    } catch {
      queueMicrotask(() => {
        if (!dead) setStatus("error");
      });
    }
    return () => {
      dead = true;
      eng?.dispose();
      engine.current = null;
      canvas.remove();
    };
  }, [coarse]);

  // keyboard: Escape closes the panel, then the list, then the room
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      e.preventDefault();
      if (panelOpen.current) closePanel();
      else if (objOpen.current) setList(false);
      else onExit();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closePanel, onExit]);

  const goTo = (id: StationId) => {
    setList(false);
    engine.current?.goTo(id);
  };
  const open = near && !panel;

  useEffect(() => {
    wrap.current?.closest(".bl-room-host")?.classList.toggle("has-panel", !!panel);
  }, [panel]);

  const live = near && !panel ? `${STATION_NAME[near]}. Press E to open.` : liveFound;

  return (
    <>
      <div ref={wrap} style={{ position: "absolute", inset: 0 }} />
      {status === "boot" && <p className="bl-room-load">Loading the room</p>}
      {status === "error" && (
        <div className="bl-room-err">
          <p>This browser can&apos;t draw the room. The page has everything.</p>
          <div className="bl-p-links" style={{ justifyContent: "center" }}>
            <button type="button" className="bl-exit" onClick={onExit}>
              Exit
            </button>
          </div>
        </div>
      )}

      <div className="bl-hud-top">
        <div className="bl-count" role="status" aria-label={`${found.length} of ${STATION_IDS.length} objects opened`}>
          <span>
            {found.length} / {STATION_IDS.length}
          </span>
          <span className="bl-pips" aria-hidden="true">
            {STATION_IDS.map((id) => (
              <i key={id} className={found.includes(id) ? "on" : ""} />
            ))}
          </span>
        </div>
        <button type="button" className="bl-exit" onClick={onExit} aria-label="Exit the room">
          Exit {!coarse && <span className="bl-kbd">Esc</span>}
        </button>
      </div>

      <div className="bl-hud-bot">
        <div className="bl-objs">
          <button type="button" onClick={() => setList((v) => !v)} aria-expanded={list}>
            Objects
          </button>
          {list && (
            <ul>
              {STATION_IDS.map((id) => (
                <li key={id}>
                  <button type="button" onClick={() => goTo(id)}>
                    <i className={found.includes(id) ? "on" : ""} />
                    {STATION_NAME[id]}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
        <p className={`bl-hint2 ${hint ? "" : "is-off"}`}>{coarse ? "Tap to walk. Tap an object to open it." : "Arrow keys or WASD to move, space to jump, E to open. Or click."}</p>
      </div>

      {open && (
        <div className="bl-prompt">
          <button type="button" onClick={() => engine.current?.interactNearest()}>
            Open · {STATION_NAME[near!]} {!coarse && <span className="bl-kbd">E</span>}
          </button>
        </div>
      )}

      {panel && (
        <div ref={panelRef} className={`bl-panel ${panelIn ? "is-in" : ""}`} role="region" aria-labelledby="bl-panel-h" tabIndex={-1}>
          <button type="button" className="bl-panel-x" onClick={closePanel} aria-label="Close">
            ×
          </button>
          <PanelBody
            id={panel}
            agentDone={agentDone}
            onConfirm={() => engine.current?.confirmAgent()}
            onRing={() => engine.current?.ring()}
            onJump={jump}
            allFound={found.length === STATION_IDS.length}
          />
        </div>
      )}
      <p className="bl-sr" aria-live="polite">
        {live}
      </p>
    </>
  );
}
