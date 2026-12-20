"use client";

import { useEffect, useRef, useState } from "react";
import { track } from "@/lib/analytics";
import { CHAT, LINKS } from "../copy";

const SUGGESTIONS = ["What is your strongest project?", "Tell me about the PowerCompass CRM", "Are you available for hire?"];

type Msg = { id: string; role: "user" | "model" | "system"; content: string };

export default function ChatDock() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([
    { id: "welcome", role: "model", content: "Hi. I'm trained on Abhay's experience bank. What would you like to know?" },
  ]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [limit, setLimit] = useState(false);
  const log = useRef<HTMLDivElement>(null);
  const [hide, setHide] = useState(true);

  // keep the chat out of the way of the first screen
  useEffect(() => {
    const on = () => setHide(window.scrollY < window.innerHeight * 0.5);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [msgs, open]);

  const send = async (e?: React.FormEvent, preset?: string) => {
    e?.preventDefault();
    if (limit || busy) return;
    const text = (preset ?? input).trim();
    if (!text) return;
    track("chat_message_sent", { suggested: preset !== undefined, turn: msgs.filter((m) => m.role === "user").length + 1 });
    const mine: Msg = { id: String(Date.now()), role: "user", content: text };
    setMsgs((m) => [...m, mine]);
    setInput("");
    setBusy(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: [...msgs, mine].map((m) => ({ role: m.role, content: m.content })) }),
      });
      const data = await res.json();
      if (res.status === 429) {
        track("chat_limit_reached");
        setLimit(true);
        setMsgs((m) => [...m, { id: String(Date.now()), role: "model", content: data.message || `That's everything I can share here — reach me at ${LINKS.email}` }]);
      } else if (!res.ok) {
        setMsgs((m) => [...m, { id: String(Date.now()), role: "system", content: "Sorry, I encountered an error connecting to the experience bank." }]);
      } else {
        setMsgs((m) => [...m, { id: String(Date.now()), role: "model", content: data.message }]);
      }
    } catch {
      setMsgs((m) => [...m, { id: String(Date.now()), role: "system", content: "Network error occurred. Please try again later." }]);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="bl-chat" data-hide={hide ? "1" : "0"}>
      {open && (
        <div className="bl-chat-win" role="dialog" aria-label={CHAT.name}>
          <div className="bl-chat-top">
            <span>{CHAT.name}</span>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close Chat">
              ×
            </button>
          </div>
          <div className="bl-chat-log" ref={log} aria-live="polite">
            {msgs.map((m) => (
              <div key={m.id} className={`bl-msg ${m.role === "user" ? "bl-msg--u" : m.role === "system" ? "bl-msg--s" : ""}`}>
                {m.content}
              </div>
            ))}
            {busy && <div className="bl-msg">…</div>}
          </div>
          {msgs.length === 1 && !limit && (
            <div className="bl-chat-chips">
              {SUGGESTIONS.map((s) => (
                <button key={s} type="button" onClick={() => send(undefined, s)}>
                  {s}
                </button>
              ))}
            </div>
          )}
          <form className="bl-chat-form" onSubmit={(e) => send(e)}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={busy || limit}
              maxLength={500}
              placeholder={limit ? "Limit reached." : "Ask about my experience..."}
              aria-label="Your question"
            />
            <button type="submit" disabled={!input.trim() || busy || limit}>
              Send
            </button>
          </form>
        </div>
      )}
      <button type="button" className="bl-chat-btn" onClick={() => { if (!open) track("chat_opened"); setOpen((o) => !o); }} aria-expanded={open} aria-label="Toggle Experience Bank Chat">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />}
        </svg>
        {!open && <span>{CHAT.prompt}</span>}
      </button>
    </div>
  );
}
