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
      <div className="bl-mode" role="group" aria-label="View">
        <button type="button" className="bl-mode-b" aria-pressed="true">
          2D
        </button>
        <button type="button" className="bl-mode-b bl-mode-b--3d" onClick={onEnter} onPointerEnter={onWarm} onFocus={onWarm} data-room-opener="header" aria-label="Switch to the 3D room">
          3D
        </button>
      </div>
    </header>
  );
}
