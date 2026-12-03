"use client";

import Script from "next/script";
import { useEffect } from "react";

// Google Tag Manager container (GA4 and other tags are configured inside GTM)
import { GTM_ID } from "@/lib/gtm";

declare global {
  interface Window {
    dataLayer: Record<string, unknown>[];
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
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return (
    <Script id="gtm" strategy="lazyOnload">
      {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
    </Script>
  );
}
