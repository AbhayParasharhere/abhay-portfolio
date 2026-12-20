"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { track } from "@/lib/analytics";
import "./blend.css";
import "./hero.css";
import "./room.css";
import Header from "./Header";
import Doors from "./Doors";
import { About, Contact, Experience, Story, Think, Work } from "./Sections";
import RoomHost, { warmRoom } from "./RoomHost";

export default function BlendPage({ fontClass }: { fontClass: string }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [room, setRoom] = useState<{ x: number; y: number } | null>(null);
  const opener = useRef<HTMLElement | null>(null);

  const enter = useCallback((e: React.MouseEvent<HTMLButtonElement>) => {
    opener.current = e.currentTarget;
    track("room_entered", { from: e.currentTarget.dataset.roomOpener || "other" });
    const r = e.currentTarget.getBoundingClientRect();
    setRoom({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
  }, []);
  const exit = useCallback(() => {
    setRoom(null);
    const el = opener.current;
    // the hero button may be hidden after scrolling; fall back to the header one
    const target = el && el.offsetParent !== null && getComputedStyle(el).visibility !== "hidden" ? el : document.querySelector<HTMLElement>('[data-room-opener="header"]');
    target?.focus({ preventScroll: true });
  }, []);

  // scroll reveals and the soft pointer tilt on product screens
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    root.classList.add("bl-js");
    // the hero stays hidden until the display font is in, so it never reflows on screen
    const showHero = () => {
      root.dataset.fonts = "1";
    };
    const fam = getComputedStyle(root.querySelector(".bl-nrow") ?? root).fontFamily;
    const fontTimer = window.setTimeout(showHero, 1800);
    const fontsReady = document.fonts ? document.fonts.load(`700 40px ${fam}`) : Promise.resolve();
    fontsReady.then(showHero, showHero);
    const io = new IntersectionObserver(
      (entries) => {
        for (const en of entries) {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            io.unobserve(en.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    root.querySelectorAll(".bl-rv").forEach((el) => io.observe(el));

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const tilts = Array.from(root.querySelectorAll<HTMLElement>("[data-tilt]"));
    const handlers = tilts.map((el) => {
      const move = (e: PointerEvent) => {
        if (e.pointerType === "touch") return;
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        el.style.setProperty("--ry", `${(x * 7).toFixed(2)}deg`);
        el.style.setProperty("--rx", `${(-y * 6).toFixed(2)}deg`);
      };
      const leave = () => {
        el.style.setProperty("--ry", "0deg");
        el.style.setProperty("--rx", "0deg");
      };
      if (!reduced) {
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", leave);
      }
      return { el, move, leave };
    });
    return () => {
      window.clearTimeout(fontTimer);
      io.disconnect();
      root.classList.remove("bl-js");
      handlers.forEach(({ el, move, leave }) => {
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", leave);
      });
    };
  }, []);

  return (
    <div className={`bl ${fontClass}`} ref={rootRef} data-fonts="0" data-tone="light">
      <noscript>
        <style>{'.bl[data-fonts="0"] .bl-face-in{visibility:visible}'}</style>
      </noscript>
      <Header onEnter={enter} onWarm={warmRoom} />
      <main>
        <Doors onEnter={enter} onWarm={warmRoom} />
        <Story />
        <About />
        <Experience />
        <Work />
        <Think />
        <Contact />
      </main>
      {/* the assistant stays off until its answers are updated; ChatDock is kept for then */}
      {room && <RoomHost origin={room} onExit={exit} />}
    </div>
  );
}
