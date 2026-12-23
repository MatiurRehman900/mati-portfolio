"use client";

import { useState } from "react";
import { email } from "@/lib/data";

type Status = { state: "idle" | "sending" | "sent" } | { state: "error"; message: string };

export default function ContactForm() {
  const [status, setStatus] = useState<Status>({ state: "idle" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus({ state: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error);
      }
      form.reset();
      setStatus({ state: "sent" });
    } catch (err) {
      const message = err instanceof Error && err.message ? err.message : "Message could not be sent.";
      setStatus({ state: "error", message });
    }
  }

  return (
    <form className="contact" onSubmit={onSubmit}>
      <label>Name<input name="name" required maxLength={80} autoComplete="name" placeholder="Your full name" /></label>
      <label>Email<input name="email" type="email" required maxLength={120} autoComplete="email" placeholder="you@company.com" /></label>
      <label className="full">Subject<input name="subject" maxLength={120} placeholder="e.g. Senior frontend role at your company" /></label>
      <label className="full">Message<textarea name="message" required minLength={10} maxLength={3000} placeholder="Tell me about the role or project, the team and the timeline." /></label>
      {/* honeypot: hidden from people, bots tend to fill it */}
      <input className="trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button className="btn main" type="submit" disabled={status.state === "sending"}>
        {status.state === "sending" ? "Sending…" : "Send message"}
      </button>
      <p className={`note ${status.state === "sent" ? "ok" : status.state === "error" ? "err" : ""}`} role="status">
        {status.state === "sent" && "Thank you! Your message has been sent. I will reply soon."}
        {status.state === "error" && `${status.message} You can also email me at ${email}.`}
      </p>
    </form>
  );
}
