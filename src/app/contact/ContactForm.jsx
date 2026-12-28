"use client";

import { useState } from "react";

const fieldClass =
  "mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-slate-500 outline-none transition focus:border-indigo-400/60 focus:ring-2 focus:ring-indigo-500/30";

export function ContactForm() {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");
    setError("");

    const data = Object.fromEntries(new FormData(form));

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();

      if (!res.ok) {
        setError(json.error || "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }
      form.reset();
      setStatus("sent");
    } catch {
      setError("Network error. Please check your connection and try again.");
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-8 text-center">
        <p className="text-4xl">✅</p>
        <p className="mt-3 text-xl font-bold text-white">Message sent!</p>
        <p className="mt-2 text-slate-300">Thanks for reaching out. We will reply as soon as we can.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      {/* Honeypot field: hidden from people, bots fill it in */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <label htmlFor="name" className="text-sm font-semibold text-slate-300">Name</label>
        <input id="name" name="name" type="text" required maxLength={80} autoComplete="name" className={fieldClass} placeholder="Your name" />
      </div>

      <div>
        <label htmlFor="email" className="text-sm font-semibold text-slate-300">Email</label>
        <input id="email" name="email" type="email" required maxLength={120} autoComplete="email" className={fieldClass} placeholder="you@example.com" />
      </div>

      <div>
        <label htmlFor="message" className="text-sm font-semibold text-slate-300">Message</label>
        <textarea id="message" name="message" required rows={6} maxLength={2000} className={fieldClass} placeholder="How can we help?" />
      </div>

      {status === "error" && (
        <p role="alert" className="rounded-lg border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full rounded-xl bg-linear-to-r from-indigo-500 to-purple-600 px-6 py-3 font-semibold text-white shadow-lg shadow-indigo-500/20 transition duration-300 hover:-translate-y-0.5 hover:shadow-indigo-500/40 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "sending" ? "Sending..." : "Send message"}
      </button>
    </form>
  );
}
