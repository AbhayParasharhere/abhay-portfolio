"use client";

import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";

// The room (and three.js with it) is only fetched when a visitor asks for it.
const Room = lazy(() => import("./room/Room"));

export const warmRoom = () => {
  void import("./room/Room");
};

export default function RoomHost({ origin, onExit }: { origin: { x: number; y: number }; onExit: () => void }) {
  const [shown, setShown] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const reduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    const id = requestAnimationFrame(() => setShown(true));
    rootRef.current?.focus({ preventScroll: true });
    return () => {
      cancelAnimationFrame(id);
      html.style.overflow = prev;
    };
  }, []);

  const exit = useCallback(() => {
    setShown(false);
    window.setTimeout(onExit, reduced ? 0 : 520);
  }, [onExit, reduced]);

  return (
    <div
      ref={rootRef}
      className={`bl-room-host ${shown ? "is-open" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="3D room"
      tabIndex={-1}
      style={{ "--ox": `${origin.x}px`, "--oy": `${origin.y}px` } as React.CSSProperties}
    >
      <Suspense fallback={<p className="bl-room-load">Loading the room</p>}>
        <Room onExit={exit} />
      </Suspense>
    </div>
  );
}
