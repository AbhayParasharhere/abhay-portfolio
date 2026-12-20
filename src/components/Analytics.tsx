"use client";

import { useEffect } from "react";
import { Analytics as VercelAnalytics } from "@vercel/analytics/next";
import { initAnalytics, track } from "@/lib/analytics";

// Starts analytics and records four things with no personal data:
//  1. clicks on links (email, LinkedIn, GitHub, other sites, downloads) and on anything tagged data-track
//  2. how far down the page people scroll (25, 50, 75, 100 percent)
//  3. which sections people actually look at (half the section visible for 1.5 seconds)
//  4. how long they stayed before leaving (comes with PostHog's page-leave event)
export default function Analytics() {
  useEffect(() => {
    initAnalytics();

    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>("a, button, [data-track]");
      if (!el) return;

      const tagged = el.closest<HTMLElement>("[data-track]");
      if (tagged) {
        const extra: Record<string, string> = {};
        for (const [k, v] of Object.entries(tagged.dataset)) {
          if (k.startsWith("track") && k !== "track" && v) extra[k.charAt(5).toLowerCase() + k.slice(6)] = v;
        }
        track(tagged.dataset.track as string, extra);
      }

      if (el instanceof HTMLAnchorElement && el.href) {
        let kind = "";
        let target = "";
        try {
          const u = new URL(el.href, window.location.href);
          if (u.protocol === "mailto:") {
            kind = "email";
            target = "email";
          } else if (u.protocol === "tel:") {
            kind = "phone";
            target = "phone";
          } else if (/\.(pdf|docx?)$/i.test(u.pathname)) {
            kind = "download";
            target = u.pathname.split("/").pop() || "file";
          } else if (u.hostname && u.hostname !== window.location.hostname) {
            target = u.hostname.replace(/^www\./, "");
            kind = /linkedin\.com$/.test(target) ? "linkedin" : /github\.com$/.test(target) ? "github" : "external";
          }
          if (kind) track("link_click", { kind, target, label: (el.textContent || "").trim().slice(0, 40) });
        } catch {
          /* ignore bad urls */
        }
      }
    };
    document.addEventListener("click", onClick, true);

    // Scroll depth
    const marks = [25, 50, 75, 100];
    const seen = new Set<number>();
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const doc = document.documentElement;
        const max = doc.scrollHeight - window.innerHeight;
        if (max <= 0) return;
        const pct = Math.round((window.scrollY / max) * 100);
        for (const m of marks) {
          if (pct >= m - 1 && !seen.has(m)) {
            seen.add(m);
            track("scroll_depth", { percent: m });
          }
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    // Sections looked at
    const viewed = new Set<string>();
    const timers = new Map<Element, number>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const name = (entry.target as HTMLElement).dataset.section || entry.target.id;
          if (!name || viewed.has(name)) continue;
          if (entry.isIntersecting) {
            timers.set(
              entry.target,
              window.setTimeout(() => {
                if (!viewed.has(name)) {
                  viewed.add(name);
                  track("section_viewed", { section: name });
                }
              }, 1500)
            );
          } else {
            const t = timers.get(entry.target);
            if (t) window.clearTimeout(t);
          }
        }
      },
      { threshold: 0.5 }
    );
    const observe = () => document.querySelectorAll("section[id], [data-section]").forEach((s) => io.observe(s));
    const t1 = window.setTimeout(observe, 800);
    const t2 = window.setTimeout(observe, 4000);

    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  // Vercel's own cookie-free counter adds visitor country, device and browser, which PostHog's cookie-free mode cannot.
  return (
    <VercelAnalytics
      beforeSend={(event) => {
        try {
          if (window.localStorage.getItem("ap_notrack") === "1") return null;
        } catch {
          /* storage blocked: count it */
        }
        return event;
      }}
    />
  );
}
