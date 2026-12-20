"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ABOUT,
  BUILDING,
  CONTACT,
  EXPERIENCE,
  HERO,
  LINKS,
  ROOM_UI,
  SECTIONS,
  STORY,
  WORK,
} from "../../copy";
import {
  createEngine,
  ROOM_BOUNDS,
  STAND,
  type Engine,
  type TrackInfo,
} from "./engine";
import {
  IS_ILLUSTRATION,
  STATION_IDS,
  STATION_NAME,
  type StationId,
} from "./stations";
import { track } from "@/lib/analytics";

/** short names for the tags that hang over each object */
const SHORT: Record<StationId, string> = {
  dashboard: STORY.section,
  alerts: "Alerts",
  agent: "Operations tool",
  erd: "SQL diagrams",
  training: "Broker portal",
  poster: "Poster generator",
  experience: SECTIONS.experience,
  contact: "Contact",
  about: SECTIONS.about,
};
/** shorter tags for phones, so neighbouring objects do not collide */
const SHORT_NARROW: Record<StationId, string> = {
  ...SHORT,
  agent: "Operations",
  erd: "SQL diagrams",
  training: "Broker portal",
  poster: "Posters",
};

/** the order of the directory: projects first, then the person */
const LIST_ORDER: StationId[] = ["dashboard", "erd", "training", "poster", "agent", "alerts", "experience", "about", "contact"];
const LIST_SPLIT: StationId = "experience";

const firstSentence = (t: string) => {
  const i = t.indexOf(". ");
  return i < 0 ? t : t.slice(0, i + 1);
};

/** one short line per object, taken from text already on the page */
const BLURB: Record<StationId, string> = {
  dashboard: STORY.headline,
  alerts:
    "Scheduled database jobs that send alerts in the app, by email and to Microsoft Teams.",
  agent:
    "For A&A Exports, I designed an operations tool where staff can review proposed changes before accepting them.",
  erd: WORK[0].problem,
  training: WORK[1].problem,
  poster: WORK[2].problem,
  experience: `${EXPERIENCE.length} roles. Most recent: ${EXPERIENCE[0].role}, ${EXPERIENCE[0].company}.`,
  contact: firstSentence(CONTACT.body),
  about: firstSentence(ABOUT[0]),
};

/** what kind of thing each object is */
const KIND: Record<StationId, string> = {
  dashboard: "Case study",
  alerts: "Illustration",
  agent: "Illustration",
  erd: "Illustration",
  training: SECTIONS.work,
  poster: SECTIONS.work,
  experience: SECTIONS.experience,
  contact: SECTIONS.contact,
  about: SECTIONS.about,
};

const ALERT_SENTENCE =
  "Scheduled database jobs that send alerts in the app, by email and to Microsoft Teams.";
const AGENT_SENTENCE =
  "For A&A Exports, I designed an operations tool where staff can review proposed changes before accepting them.";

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
  const work =
    id === "erd"
      ? WORK[0]
      : id === "training"
        ? WORK[1]
        : id === "poster"
          ? WORK[2]
          : null;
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
            <button
              type="button"
              className="is-main"
              onClick={() => onJump("#story")}
            >
              Read the case study
            </button>
          </div>
        </>
      )}
      {id === "alerts" && (
        <>
          <p className="bl-eyebrow">PowerCompass Pro</p>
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
            <button
              type="button"
              className="is-main"
              onClick={onConfirm}
              disabled={agentDone}
            >
              Confirm
            </button>
          </div>
        </>
      )}
      {work && (
        <>
          <p className="bl-eyebrow">{work.label}</p>
          <h3 id="bl-panel-h">{work.title}</h3>
          <dl className="bl-p-facts">
            <div>
              <dt>The problem</dt>
              <dd>{work.problem}</dd>
            </div>
            <div>
              <dt>What I did</dt>
              <dd>{work.contribution}</dd>
            </div>
            <div>
              <dt>The hard part</dt>
              <dd>{work.challenge}</dd>
            </div>
            <div>
              <dt>Outcome</dt>
              <dd>{work.outcome}</dd>
            </div>
          </dl>
          <Stack items={work.stack} />
          {work.links.length > 0 ? (
            <div className="bl-p-links">
              {work.links.map((l, i) => (
                <a
                  key={l.url}
                  className={i === 0 ? "is-main" : undefined}
                  href={l.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  {l.label}
                </a>
              ))}
            </div>
          ) : (
            <p className="bl-p-note">{work.note}</p>
          )}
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
                <span>{x.type} · {x.period}</span>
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
              GitHub profile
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

const MAP_PAD = 0.8;
const MAP_X = ROOM_BOUNDS.x0 - MAP_PAD;
const MAP_Z = ROOM_BOUNDS.z0 - MAP_PAD;
const MAP_W = ROOM_BOUNDS.x1 - ROOM_BOUNDS.x0 + MAP_PAD * 2;
const MAP_H = ROOM_BOUNDS.z1 - ROOM_BOUNDS.z0 + MAP_PAD * 2;

export default function Room({ onExit }: { onExit: () => void }) {
  const wrap = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const engine = useRef<Engine | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const panelOpen = useRef<StationId | null>(null);
  const objOpen = useRef(false);
  const introOpen = useRef(false);
  const foundRef = useRef<StationId[]>([]);
  const nextRef = useRef<StationId | null>(null);
  const chips = useRef<Partial<Record<StationId, HTMLElement | null>>>({});
  const chipW = useRef<Partial<Record<StationId, number>>>({});
  const chipDirty = useRef(true);
  const nearRef = useRef<StationId | null>(null);
  const narrowRef = useRef(false);
  const mapPlayer = useRef<SVGGElement | null>(null);
  const arrow = useRef<HTMLElement | null>(null);
  const [status, setStatus] = useState<"boot" | "ready" | "error">("boot");
  const [near, setNear] = useState<StationId | null>(null);
  const [next, setNext] = useState<StationId | null>(null);
  const [found, setFound] = useState<StationId[]>([]);
  const [panel, setPanel] = useState<StationId | null>(null);
  const [panelIn, setPanelIn] = useState(false);
  const [agentDone, setAgentDone] = useState(false);
  const [list, setList] = useState(false);
  // the room only mounts after a click, so window is always there
  const [coarse] = useState(
    () => window.matchMedia("(pointer: coarse)").matches,
  );
  const [intro, setIntro] = useState(() => {
    try {
      return window.sessionStorage.getItem("bl-room-intro") !== "1";
    } catch {
      return true;
    }
  });
  const [liveFound, setLiveFound] = useState("");
  const [narrow, setNarrow] = useState(() => window.matchMedia("(max-width: 760px)").matches);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 760px)");
    const on = () => {
      setNarrow(mq.matches);
      chipDirty.current = true;
    };
    mq.addEventListener("change", on);
    window.addEventListener("resize", on);
    return () => {
      mq.removeEventListener("change", on);
      window.removeEventListener("resize", on);
    };
  }, []);
  // tag widths change when a tick appears or the text switches, so measure again
  useEffect(() => {
    chipDirty.current = true;
  }, [found, near, narrow]);
  useEffect(() => {
    nearRef.current = near;
  }, [near]);
  useEffect(() => {
    narrowRef.current = narrow;
  }, [narrow]);

  useEffect(() => {
    panelOpen.current = panel;
    objOpen.current = list;
    introOpen.current = intro;
  }, [panel, list, intro]);
  useEffect(() => {
    foundRef.current = found;
  }, [found]);
  useEffect(() => {
    const t0 = Date.now();
    return () => track("room_exited", { opened: foundRef.current.length, seconds: Math.round((Date.now() - t0) / 1000) });
  }, []);

  const closeIntro = useCallback(() => {
    setIntro(false);
    try {
      window.sessionStorage.setItem("bl-room-intro", "1");
    } catch {
      /* private mode: the card just shows again next time */
    }
    wrap.current
      ?.closest<HTMLElement>(".bl-room-host")
      ?.focus({ preventScroll: true });
  }, []);

  const closePanel = useCallback(() => {
    const id = panelOpen.current;
    if (!id) return;
    setPanelIn(false);
    setPanel(null);
    engine.current?.setPaused(false);
    engine.current?.closeStation(id);
    wrap.current
      ?.closest<HTMLElement>(".bl-room-host")
      ?.focus({ preventScroll: true });
  }, []);

  const jump = useCallback(
    (href: string) => {
      track("room_to_page", { section: href });
      onExit();
      window.setTimeout(
        () => {
          const target = document.querySelector(href);
          if (target instanceof HTMLDetailsElement) target.open = true;
          target?.scrollIntoView({ behavior: "auto", block: "start" });
        },
        620,
      );
    },
    [onExit],
  );

  // engine lifecycle
  useEffect(() => {
    const host = wrap.current;
    if (!host) return;
    const isCoarse = coarse;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const canvas = document.createElement("canvas");
    canvas.className = "bl-room-cv";
    canvas.setAttribute("aria-hidden", "true");
    host.appendChild(canvas);
    canvasRef.current = canvas;
    let eng: Engine | null = null;
    let dead = false;
    const onTrack = (t: TrackInfo) => {
      const cw = canvas.clientWidth;
      const ch = canvas.clientHeight;
      if (chipDirty.current) {
        for (const id of STATION_IDS) chipW.current[id] = chips.current[id]?.offsetWidth ?? 90;
        chipDirty.current = false;
      }
      // place every tag inside the screen using its own width, then push apart any that overlap
      const TAG_H = 36;
      const placed: { id: StationId; x: number; y: number; w: number }[] = [];
      const order = [...STATION_IDS].sort((a, b) => {
        const rank = (id: StationId) => (id === nearRef.current ? 0 : id === nextRef.current ? 1 : 2);
        return rank(a) - rank(b);
      });
      for (const id of order) {
        const el = chips.current[id];
        if (!el) continue;
        const w = (chipW.current[id] ?? 90) * (id === nearRef.current ? 1.12 : 1);
        const half = w / 2 + 8;
        const x = Math.min(cw - half, Math.max(half, t.pts[id].x));
        // on phones the plan of the room sits top left, so tags beside it start below it
        const minY = narrowRef.current && x - half < 140 ? 190 : 92;
        let y = Math.min(ch - 150, Math.max(minY, t.pts[id].y));
        for (let tries = 0; tries < 8; tries++) {
          const hit = placed.find((o) => Math.abs(o.x - x) < (o.w + w) / 2 + 6 && Math.abs(o.y - y) < TAG_H);
          if (!hit) break;
          y = tries % 2 === 0 ? hit.y - TAG_H - 2 : hit.y + TAG_H + 2;
          y = Math.min(ch - 150, Math.max(minY, y));
        }
        placed.push({ id, x, y, w });
        el.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-100%)`;
      }
      const g = mapPlayer.current;
      if (g)
        g.setAttribute(
          "transform",
          `translate(${t.player.wx.toFixed(2)} ${t.player.wz.toFixed(2)}) rotate(${((-t.player.face * 180) / Math.PI).toFixed(0)})`,
        );
      // the suggested stop: PowerCompass first, then the nearest project, contact last
      let best: StationId | null = null;
      if (!foundRef.current.includes(ROOM_UI.firstStop as StationId)) {
        best = ROOM_UI.firstStop as StationId;
      } else {
        const rest = STATION_IDS.filter((id) => !foundRef.current.includes(id));
        const pool = rest.length > 1 ? rest.filter((id) => id !== "contact") : rest;
        let bd = Infinity;
        for (const id of pool) {
          const d = Math.hypot(
            t.player.wx - STAND[id][0],
            t.player.wz - STAND[id][1],
          );
          if (d < bd) {
            bd = d;
            best = id;
          }
        }
      }
      if (best !== nextRef.current) {
        nextRef.current = best;
        setNext(best);
      }
      if (best && arrow.current) {
        const a = Math.atan2(
          t.pts[best].y - t.player.y,
          t.pts[best].x - t.player.x,
        );
        arrow.current.style.transform = `rotate(${((a * 180) / Math.PI).toFixed(0)}deg)`;
      }
    };
    try {
      eng = createEngine({
        canvas,
        reduced,
        coarse: isCoarse,
        onNear: (id) => setNear(id),
        onOpen: (id) => {
          track("room_object_opened", { object: String(id) });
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
          track("room_completed");
          window.setTimeout(() => {
            setPanel("contact");
            requestAnimationFrame(() => setPanelIn(true));
            engine.current?.setPaused(true, "contact");
          }, 900);
        },
        onHover: (on) => canvas.classList.toggle("is-pointer", on),
        onGrab: (on) => canvas.classList.toggle("is-grab", on),
        onAgent: (d) => setAgentDone(d),
        onTrack,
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

  // keyboard: Escape closes the intro, then the panel, then the list, then the room
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") {
        // the first step ends the intro card
        if (
          introOpen.current &&
          /^(Arrow(Left|Right|Up|Down)|[wasdWASD])$/.test(e.key)
        )
          closeIntro();
        return;
      }
      e.preventDefault();
      if (introOpen.current) closeIntro();
      else if (panelOpen.current) closePanel();
      else if (objOpen.current) setList(false);
      else onExit();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closePanel, closeIntro, onExit]);

  // the card gets focus so a keyboard user can press Enter to begin
  const startRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (intro && status === "ready")
      startRef.current?.focus({ preventScroll: true });
  }, [intro, status]);

  const goTo = (id: StationId) => {
    setList(false);
    engine.current?.goTo(id);
  };

  useEffect(() => {
    wrap.current
      ?.closest(".bl-room-host")
      ?.classList.toggle("has-panel", !!panel);
  }, [panel]);

  const controls = coarse
    ? "Tap to walk. Tap an object to open it."
    : "Arrow keys or WASD to move, space to jump, E to open. Or click.";
  const live =
    near && !panel
      ? `${STATION_NAME[near]}. ${BLURB[near]} ${coarse ? "" : "Press E to open."}`
      : liveFound;

  return (
    <>
      <div ref={wrap} style={{ position: "absolute", inset: 0 }} />
      {status === "boot" && <p className="bl-room-load">Loading the room</p>}
      {status === "error" && (
        <div className="bl-room-err">
          <p>This browser can&apos;t draw the room. The page has everything.</p>
          <div className="bl-p-links" style={{ justifyContent: "center" }}>
            <button type="button" className="bl-exit" onClick={onExit}>
              Back to 2D
            </button>
          </div>
        </div>
      )}

      {/* name tags that hang over each object, so you always know what is what */}
      {status === "ready" && (
        <div className="bl-lbls" aria-hidden="true">
          {STATION_IDS.map((id) => (
            <span
              key={id}
              className={`bl-lbl ${found.includes(id) ? "is-found" : ""} ${near === id ? "is-near" : ""}`}
              ref={(el) => {
                chips.current[id] = el;
              }}
            >
              <span className="bl-lbl-in">{(narrow ? SHORT_NARROW : SHORT)[id]}</span>
            </span>
          ))}
        </div>
      )}

      <div className="bl-hud-top">
        {status === "ready" ? (
          <div
            className="bl-count"
            role="status"
            aria-label={`${found.length} of ${STATION_IDS.length} objects opened`}
          >
            <span className="bl-count-l">Opened</span>
            <span>
              {found.length} / {STATION_IDS.length}
            </span>
            <span className="bl-pips" aria-hidden="true">
              {STATION_IDS.map((id) => (
                <i key={id} className={found.includes(id) ? "on" : ""} />
              ))}
            </span>
          </div>
        ) : (
          <span />
        )}
        <button
          type="button"
          className="bl-exit"
          onClick={onExit}
          aria-label="Back to the 2D page"
        >
          Back to 2D {!coarse && <span className="bl-kbd">Esc</span>}
        </button>
      </div>

      {/* where you are: a plan of the room with every object on it */}
      {status === "ready" && (
        <svg
          className={`bl-map ${panel ? "is-off" : ""}`}
          viewBox={`${MAP_X} ${MAP_Z} ${MAP_W} ${MAP_H}`}
          aria-hidden="true"
          focusable="false"
        >
          <rect
            x={ROOM_BOUNDS.x0}
            y={ROOM_BOUNDS.z0}
            width={ROOM_BOUNDS.x1 - ROOM_BOUNDS.x0}
            height={ROOM_BOUNDS.z1 - ROOM_BOUNDS.z0}
            rx="0.5"
            className="bl-map-room"
          />
          {STATION_IDS.map((id) => (
            <circle
              key={id}
              cx={STAND[id][0]}
              cy={STAND[id][1]}
              r={near === id ? 0.62 : 0.42}
              className={`bl-map-dot ${found.includes(id) ? "on" : ""} ${near === id ? "near" : ""} ${next === id && !near ? "next" : ""}`}
            />
          ))}
          <g ref={mapPlayer} className="bl-map-me">
            <circle r="0.5" />
            <path d="M0 -1.15 L0.45 -0.45 L-0.45 -0.45 Z" />
          </g>
        </svg>
      )}

      {/* what you are looking at, always on screen */}
      {status === "ready" && (
        <div
          className={`bl-ctx ${panel || list ? "is-off" : ""}`}
          aria-hidden={panel || list ? true : undefined}
        >
          {near ? (
            <>
              <p className="bl-ctx-tag">{KIND[near]}</p>
              <h3 className="bl-ctx-h">{STATION_NAME[near]}</h3>
              <p className="bl-ctx-p">{BLURB[near]}</p>
              {IS_ILLUSTRATION[near] && (
                <p className="bl-ctx-ill">
                  A demo of how the product works, not live data.
                </p>
              )}
              <button
                type="button"
                className="bl-ctx-go"
                onClick={() => engine.current?.interactNearest()}
              >
                Open details {!coarse && <span className="bl-kbd">E</span>}
              </button>
            </>
          ) : next ? (
            <>
              <button
                type="button"
                className="bl-ctx-next"
                onClick={() => goTo(next)}
              >
                <span className="bl-arrow" ref={arrow} aria-hidden="true">
                  →
                </span>
                <span className="bl-ctx-nt">
                  <span>{found.length === 0 ? "Start here" : "Next"}: {SHORT[next]}</span>
                  <small>Walk there</small>
                </span>
              </button>
              {found.length === 0 ? <p className="bl-ctx-hint">{controls}</p> : null}
            </>
          ) : found.length >= STATION_IDS.length ? (
            <p className="bl-ctx-p">You have opened all nine.</p>
          ) : null}
        </div>
      )}

      {status === "ready" && (
        <div className={`bl-hud-bot ${list ? "is-listing" : ""}`}>
          <div className="bl-objs">
            <button
              type="button"
              onClick={() => setList((v) => !v)}
              aria-expanded={list}
              aria-controls="bl-dir"
            >
              {ROOM_UI.directory}
            </button>
            {list && (
              <ul id="bl-dir">
                {LIST_ORDER.map((id) => (
                  <li key={id} className={id === LIST_SPLIT ? "has-split" : undefined}>
                    {id === LIST_SPLIT ? <span className="bl-objs-sep">About me</span> : null}
                    <button type="button" onClick={() => goTo(id)}>
                      <i className={found.includes(id) ? "on" : ""} />
                      {STATION_NAME[id]}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <button
            type="button"
            className="bl-help"
            onClick={() => setIntro(true)}
          >
            How it works
          </button>
        </div>
      )}

      {intro && status === "ready" && (
        <div
          className="bl-intro-card"
          role="dialog"
          aria-labelledby="bl-intro-h"
          aria-modal="false"
        >
          <h2 id="bl-intro-h">Walk through my work in 3D</h2>
          <p>
            Nine objects, one for each part of my work. Walk up to one, or pick
            from the list.
          </p>
          <dl>
            {coarse ? (
              <>
                <div>
                  <dt>Walk</dt>
                  <dd>Tap anywhere</dd>
                </div>
                <div>
                  <dt>Open</dt>
                  <dd>Tap an object</dd>
                </div>
              </>
            ) : (
              <>
                <div>
                  <dt>Move</dt>
                  <dd>Arrow keys or WASD</dd>
                </div>
                <div>
                  <dt>Jump</dt>
                  <dd>Space</dd>
                </div>
                <div>
                  <dt>Open</dt>
                  <dd>E, or click an object</dd>
                </div>
              </>
            )}
          </dl>
          <p className="bl-intro-note">
            Anything tagged Illustration is a demo, not real data.
          </p>
          <button
            type="button"
            className="bl-intro-go"
            ref={startRef}
            onClick={closeIntro}
          >
            Start exploring
          </button>
        </div>
      )}

      {panel && (
        <div
          ref={panelRef}
          className={`bl-panel ${panelIn ? "is-in" : ""}`}
          role="region"
          aria-labelledby="bl-panel-h"
          tabIndex={-1}
        >
          <button
            type="button"
            className="bl-panel-x"
            onClick={closePanel}
            aria-label="Close"
          >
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
