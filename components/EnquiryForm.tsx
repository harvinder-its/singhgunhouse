"use client";

import { useState, type FormEvent } from "react";
import { enquiryTopics, site } from "@/lib/site";
import { track } from "./Analytics";

/**
 * Enquiries are emailed to the store through Web3Forms (static site, no server of our own).
 * Set NEXT_PUBLIC_WEB3FORMS_KEY in Vercel. Without a key, the form falls back to the visitor's email app.
 */
const KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

type State = "idle" | "sending" | "sent" | "error";

export default function EnquiryForm({
  title = "Send an enquiry",
  intro = "We reply by phone or email during store hours.",
  defaultTopic = enquiryTopics[0],
  dark = true,
}: {
  title?: string;
  intro?: string;
  defaultTopic?: string;
  dark?: boolean;
}) {
  const [state, setState] = useState<State>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("botcheck")) return; // honeypot
    const name = String(data.get("fullname") || "");
    const topic = String(data.get("topic") || "");
    const lines = [
      `Name: ${name}`,
      `Phone: ${data.get("phone")}`,
      `Email: ${data.get("email") || "not given"}`,
      `Topic: ${topic}`,
      `Page: ${window.location.href}`,
      "",
      String(data.get("message") || ""),
    ];

    if (!KEY) {
      track("enquiry_submit", { topic, page_path: location.pathname, method: "mailto" });
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`Website enquiry: ${topic}`)}&body=${encodeURIComponent(lines.join("\n"))}`;
      setState("sent");
      return;
    }

    setState("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: KEY,
          subject: `Website enquiry: ${topic} (${name})`,
          from_name: `${site.name} website`,
          replyto: data.get("email") || undefined,
          name,
          phone: data.get("phone"),
          email: data.get("email") || "",
          topic,
          message: data.get("message") || "",
          page: window.location.href,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.success !== false) {
        track("enquiry_submit", { topic, page_path: location.pathname });
        setState("sent");
        form.reset();
      } else setState("error");
    } catch {
      setState("error");
    }
  }

  return (
    <form className={`form${dark ? "" : " form-light"}`} onSubmit={onSubmit}>
      <h3>{title}</h3>
      <p>{intro}</p>
      <input type="checkbox" name="botcheck" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="two-f">
        <label className="field">
          <span>Name</span>
          <input name="fullname" required autoComplete="name" />
        </label>
        <label className="field">
          <span>Phone</span>
          <input name="phone" type="tel" required autoComplete="tel" inputMode="tel" pattern="[0-9+()\s-]{8,}" title="Please enter a valid phone number" />
        </label>
      </div>
      <label className="field">
        <span>Email (optional)</span>
        <input name="email" type="email" autoComplete="email" inputMode="email" />
      </label>
      <label className="field">
        <span>I am asking about</span>
        <select name="topic" defaultValue={defaultTopic}>
          {enquiryTopics.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>
      <label className="field">
        <span>Message</span>
        <textarea name="message" rows={3} />
      </label>
      <label className="check">
        <input type="checkbox" required />
        <span>I understand that firearms and ammunition are sold only in person, to holders of a valid arms licence.</span>
      </label>
      <button className="btn btn-brass" type="submit" disabled={state === "sending"}>
        {state === "sending" ? "Sending..." : "Send enquiry"}
      </button>
      <p className="form-done" role="status" aria-live="polite">
        {state === "sent" && (KEY ? "Thank you. Your enquiry has been sent and we will be in touch during store hours." : "Your email app has opened with the enquiry. Please press send there.")}
        {state === "error" && (
          <>
            Sorry, it did not go through. Please call us on <a href={`tel:${site.phone.tel}`}>{site.phone.display}</a>.
          </>
        )}
      </p>
    </form>
  );
}
