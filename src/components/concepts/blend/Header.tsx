"use client";

import { SECTIONS } from "../copy";

const NAV = [
  { name: SECTIONS.about, href: "#about" },
  { name: SECTIONS.caseStudy, href: "#story" },
  { name: SECTIONS.work, href: "#work" },
  { name: SECTIONS.experience, href: "#experience" },
  { name: SECTIONS.think, href: "#think" },
  { name: SECTIONS.contact, href: "#contact" },
];

export default function Header({ onEnter, onWarm }: { onEnter: (e: React.MouseEvent<HTMLButtonElement>) => void; onWarm: () => void }) {
  return (
    <header className="bl-head">
      <a className="bl-logo" href="#top" aria-label="Abhay Parashar, back to the top">
        AP<i>.</i>
      </a>
      <nav className="bl-nav" aria-label="Sections">
        {NAV.map((n) => (
          <a key={n.href} href={n.href}>
            {n.name}
          </a>
        ))}
      </nav>
      <div className="bl-head-r">
        <a className="bl-pill bl-pill--ghost" href="#contact">
          Get in touch
        </a>
        <button type="button" className="bl-pill bl-pill--signal" onClick={onEnter} onPointerEnter={onWarm} onFocus={onWarm} data-room-opener="header">
          <span className="bl-door-ico" aria-hidden="true" />
          Enter the room
        </button>
      </div>
    </header>
  );
}
