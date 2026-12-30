"use client";

import { useState } from "react";
import { site, telLink, whatsappLink } from "@/data/site";

const kinds = ["Home", "Kitchen or single room", "Shop, salon or café", "Office", "Something else"];

export default function ContactForm() {
  const [state, setState] = useState("idle"); // idle | sending | sent | error
  const [error, setError] = useState("");
  const [draft, setDraft] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setDraft(`Hello, I am ${data.name}. Project: ${data.projectType}. ${data.message}`);
    setState("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error || "Your message could not be sent.");
      form.reset();
      setState("sent");
    } catch (err) {
      setError(
        err instanceof TypeError
          ? "Your message could not be sent. Check your connection and try again."
          : err.message
      );
      setState("error");
    }
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <label>Name<input name="name" autoComplete="name" maxLength={100} required /></label>
      <div className="form-row">
        <label>Phone<input name="phone" type="tel" autoComplete="tel" maxLength={20} pattern="[0-9+\-\s()]{7,20}" title="Digits only, for example 98765 43210" required /></label>
        <label>Email (optional)<input name="email" type="email" autoComplete="email" maxLength={200} /></label>
      </div>
      <label>
        Project
        <select name="projectType" defaultValue={kinds[0]}>
          {kinds.map((k) => <option key={k}>{k}</option>)}
        </select>
      </label>
      <label>Message<textarea name="message" rows={5} maxLength={1000} required /></label>
      <label className="trap" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      <button className="btn" disabled={state === "sending"}>
        {state === "sending" ? "Sending…" : "Send message"}
      </button>
      <div role="status" aria-live="polite">
        {state === "sent" && <p className="ok">Message sent. We will call you back.</p>}
        {state === "error" && (
          <p className="bad">
            {error} You can <a href={whatsappLink(draft)}>send it on WhatsApp</a> or
            call <a href={telLink}>{site.phoneDisplay}</a>.
          </p>
        )}
      </div>
    </form>
  );
}
