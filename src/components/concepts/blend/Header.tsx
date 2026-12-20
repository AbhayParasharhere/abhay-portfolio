"use client";

import { useEffect, useRef, useState } from "react";
import { LINKS, NAV, RESUME } from "../copy";
import { RESUME_PDF } from "@/lib/site";

export default function Header({ onEnter, onWarm }: { onEnter: (e: React.MouseEvent<HTMLButtonElement>) => void; onWarm: () => void }) {
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const sheet = useRef<HTMLDivElement>(null);

  // the mobile menu is a disclosure: Escape closes it and hands focus back to its button,
  // a tap outside closes it, and it closes by itself when the window grows to desktop size
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btn.current?.focus();
      }
    };
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node;
      if (sheet.current?.contains(t) || btn.current?.contains(t)) return;
      setOpen(false);
    };
    const mq = window.matchMedia("(min-width: 900px)");
    const onMq = () => mq.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    mq.addEventListener("change", onMq);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  return (
    <header className="bl-head">
      <a className="bl-logo" href="#top" aria-label="Abhay Parashar, back to the top">
        AP<i>.</i>
      </a>
      <nav className="bl-nav" aria-label="Sections">
        {NAV.slice(0, 3).map((n) => (
          <a key={n.href} href={n.href}>
            {n.name}
          </a>
        ))}
        {RESUME_PDF ? (
          <a href={RESUME_PDF} download={RESUME.file} aria-label={RESUME.aria}>
            {RESUME.name}
          </a>
        ) : null}
        <a href={NAV[3].href}>{NAV[3].name}</a>
      </nav>
      <div className="bl-head-r">
        <div className="bl-mode" role="group" aria-label="View">
          <button type="button" className="bl-mode-b" aria-pressed="true">
            2D
          </button>
          <button type="button" className="bl-mode-b bl-mode-b--3d" onClick={onEnter} onPointerEnter={onWarm} onFocus={onWarm} data-room-opener="header" aria-label="Switch to the 3D room">
            3D
          </button>
        </div>
        <button
          ref={btn}
          type="button"
          className="bl-menu-b"
          aria-expanded={open}
          aria-controls="bl-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="bl-menu-ico" aria-hidden="true">
            <i />
            <i />
          </span>
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open ? (
        <div className="bl-sheet" id="bl-menu" ref={sheet}>
          <nav aria-label="Sections, mobile">
            {NAV.slice(0, 3).map((n) => (
              <a key={n.href} href={n.href} onClick={() => setOpen(false)}>
                {n.name}
                <span aria-hidden="true">→</span>
              </a>
            ))}
            {RESUME_PDF ? (
              <a href={RESUME_PDF} download={RESUME.file} aria-label={RESUME.aria} onClick={() => setOpen(false)}>
                {RESUME.name}
                <span aria-hidden="true">↓</span>
              </a>
            ) : null}
            <a href={NAV[3].href} onClick={() => setOpen(false)}>
              {NAV[3].name}
              <span aria-hidden="true">→</span>
            </a>
          </nav>
          <a className="bl-sheet-mail" href={`mailto:${LINKS.email}`}>
            Email Abhay <span aria-hidden="true">↗</span>
          </a>
        </div>
      ) : null}
    </header>
  );
}
