"use client";

import { useState, type FormEvent } from "react";
import { enquiryTopics, site, whatsappLink } from "@/lib/site";

/** No backend: the enquiry opens WhatsApp with a pre-filled message. */
export default function EnquiryForm({
  title = "Send an enquiry",
  intro = "We reply on WhatsApp during store hours.",
  defaultTopic = enquiryTopics[0],
  dark = true,
}: {
  title?: string;
  intro?: string;
  defaultTopic?: string;
  dark?: boolean;
}) {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const text = [
      `Hello ${site.name},`,
      "",
      `Name: ${data.get("fullname")}`,
      `Phone: ${data.get("phone")}`,
      `Topic: ${data.get("topic")}`,
      "",
      String(data.get("message") || ""),
    ].join("\n");
    window.open(whatsappLink(text), "_blank", "noopener");
    setSent(true);
  }

  return (
    <form className={`form${dark ? "" : " form-light"}`} onSubmit={onSubmit}>
      <h3>{title}</h3>
      <p>{intro}</p>
      <div className="two-f">
        <label className="field">
          <span>Name</span>
          <input name="fullname" required autoComplete="name" />
        </label>
        <label className="field">
          <span>Phone</span>
          <input name="phone" type="tel" required autoComplete="tel" />
        </label>
      </div>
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
      <button className="btn btn-brass" type="submit">
        Send on WhatsApp
      </button>
      {sent && (
        <p className="form-done" role="status">
          WhatsApp has opened with your message. Please press send there.
        </p>
      )}
    </form>
  );
}
