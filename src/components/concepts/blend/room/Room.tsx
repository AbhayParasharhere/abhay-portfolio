"use client";
export default function Room({ onExit }: { onExit: () => void }) {
  return (
    <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", color: "#fff" }}>
      <button onClick={onExit}>Exit</button>
    </div>
  );
}
