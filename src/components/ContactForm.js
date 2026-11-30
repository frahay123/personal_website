"use client";

import { useState } from "react";

const fieldClass =
  "w-full rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500 transition focus:border-white/25 focus:bg-white/[0.05] focus:outline-none";

export default function ContactForm() {
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");
    setError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong");
      }

      form.reset();
      setStatus("sent");
    } catch (err) {
      setError(err.message);
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <label htmlFor="name" className="sr-only">
        Name
      </label>
      <input id="name" name="name" type="text" placeholder="Name" autoComplete="name" required className={fieldClass} />
      <label htmlFor="email" className="sr-only">
        Email
      </label>
      <input
        id="email"
        name="email"
        type="email"
        placeholder="Email"
        autoComplete="email"
        required
        className={fieldClass}
      />
      <label htmlFor="message" className="sr-only">
        Message
      </label>
      <textarea id="message" name="message" rows={5} placeholder="Message" required className={`${fieldClass} resize-none`} />
      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full rounded-lg bg-zinc-100 px-4 py-2.5 text-sm font-medium text-zinc-900 transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "sending" ? "Sending..." : "Send message"}
      </button>
      <p aria-live="polite" className="min-h-5 text-sm">
        {status === "sent" && (
          <span className="text-emerald-400">Thank you for your message! I&apos;ll get back to you soon.</span>
        )}
        {status === "error" && <span className="text-red-400">{error}</span>}
      </p>
    </form>
  );
}
