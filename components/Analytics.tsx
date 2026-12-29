"use client";

import { useEffect } from "react";

// Google Tag Manager container (GA4 and other tags are configured inside GTM)
import { CLARITY_ID, GTM_ID } from "@/lib/gtm";

declare global {
  interface Window {
    dataLayer: Record<string, unknown>[];
    clarity?: ((...args: unknown[]) => void) & { q?: unknown[][] };
  }
}

/** Push a custom event to GTM's dataLayer. */
export function track(event: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
}

/**
 * Loads GTM once the page has finished loading (lazyOnload keeps it off the critical path) and
 * sends conversion events for the store's key actions:
 * call_click, whatsapp_click, directions_click, email_click.
 * The enquiry form sends enquiry_submit itself.
 */
export default function Analytics() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.("a");
      if (!a) return;
      const href = a.getAttribute("href") || "";
      const where = a.closest("header") ? "header" : a.closest(".mbar") ? "mobile_bar" : a.classList.contains("wa-float") ? "floating_button" : a.closest("footer") ? "footer" : "page";
      const base = { link_url: href, link_location: where, page_path: location.pathname };
      if (href.startsWith("tel:")) track("call_click", base);
      else if (/wa\.me|whatsapp\.com/.test(href)) track("whatsapp_click", base);
      else if (/google\.[^/]+\/maps|maps\.app\.goo\.gl|goo\.gl\/maps/.test(href)) track("directions_click", base);
      else if (href.startsWith("mailto:")) track("email_click", base);
    };
    document.addEventListener("click", onClick, { capture: true });

    // Load GTM and Clarity on the first interaction, or 4 seconds after load, so it stays off the critical path.
    const events = ["pointerdown", "keydown", "scroll", "touchstart"] as const;
    let done = false;
    let timer: number | undefined;
    const load = () => {
      if (done) return;
      done = true;
      events.forEach((ev) => window.removeEventListener(ev, load));
      window.clearTimeout(timer);
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
      const s = document.createElement("script");
      s.async = true;
      s.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
      document.head.appendChild(s);

      // Microsoft Clarity, loaded at the same moment as GTM
      if (!window.clarity) {
        const c = function (...args: unknown[]) {
          (c.q = c.q || []).push(args);
        } as NonNullable<Window["clarity"]>;
        window.clarity = c;
        const cs = document.createElement("script");
        cs.async = true;
        cs.src = `https://www.clarity.ms/tag/${CLARITY_ID}`;
        document.head.appendChild(cs);
      }
    };
    events.forEach((ev) => window.addEventListener(ev, load, { once: true, passive: true }));
    const start = () => {
      timer = window.setTimeout(load, 4000);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });

    return () => {
      document.removeEventListener("click", onClick, { capture: true });
      events.forEach((ev) => window.removeEventListener(ev, load));
      window.clearTimeout(timer);
    };
  }, []);

  return null;
}
