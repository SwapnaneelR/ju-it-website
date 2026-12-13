"use client";

import { useState } from "react";
import { MapPin, Clock, Mail, Send, CheckCircle, AlertCircle } from "lucide-react";
import { api } from "@/lib/api";

const API_BASE = (process.env["NEXT_PUBLIC_API_URL"] ?? "http://localhost:5000").replace(/\/$/, "");

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");
    try {
      await api.contact.submit({ name, email, subject, message });
      setStatus("sent");
      setName(""); setEmail(""); setSubject(""); setMessage("");
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Failed to send message.");
    }
  }

  return (
    <main id="main" className="min-h-screen bg-[var(--bg)] pt-24 pb-24">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="mb-14 border-b border-[var(--line)] pb-8">
          <p className="mb-3 font-heading text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-[var(--fg-muted)]">
            Get in touch
          </p>
          <h1 className="font-heading text-[clamp(2.5rem,6vw,4.5rem)] font-light uppercase leading-none tracking-tight text-[var(--fg)]">
            Contact Us
          </h1>
        </div>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Info column */}
          <div className="space-y-8">
            {/* Address */}
            <div className="border border-[var(--line)] bg-[var(--surface-1)] p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-8 w-8 items-center justify-center bg-[var(--accent-cyan)]/10">
                  <MapPin className="h-4 w-4 text-[var(--accent-cyan)]" />
                </div>
                <h2 className="font-heading text-[0.72rem] font-semibold uppercase tracking-[0.15em] text-[var(--fg-muted)]">
                  Address
                </h2>
              </div>
              <address className="not-italic font-body text-[0.9rem] leading-relaxed text-[var(--fg-2)]">
                Plot No.8, Salt Lake Bypass, LB Block,<br />
                Sector III, Salt Lake City,<br />
                Kolkata &mdash; 700106.
              </address>
            </div>

            {/* Opening Hours */}
            <div className="border border-[var(--line)] bg-[var(--surface-1)] p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-8 w-8 items-center justify-center bg-[var(--accent-cyan)]/10">
                  <Clock className="h-4 w-4 text-[var(--accent-cyan)]" />
                </div>
                <h2 className="font-heading text-[0.72rem] font-semibold uppercase tracking-[0.15em] text-[var(--fg-muted)]">
                  Opening Hours
                </h2>
              </div>
              <p className="font-body text-[0.9rem] text-[var(--fg-2)]">
                Mon &ndash; Fri: 11am &ndash; 5pm
              </p>
            </div>

            {/* Contact Person */}
            <div className="border border-[var(--line)] bg-[var(--surface-1)] p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-8 w-8 items-center justify-center bg-[var(--accent-cyan)]/10">
                  <Mail className="h-4 w-4 text-[var(--accent-cyan)]" />
                </div>
                <h2 className="font-heading text-[0.72rem] font-semibold uppercase tracking-[0.15em] text-[var(--fg-muted)]">
                  Website-related Queries
                </h2>
              </div>
              <p className="font-body text-[0.9rem] font-medium text-[var(--fg)]">
                Dr. Kartick Chandra Mondal
              </p>
              <a
                href="mailto:kartick.mondal@jadavpuruniversity.in"
                className="mt-1 inline-block font-body text-[0.85rem] text-[var(--accent-cyan)] underline underline-offset-4 decoration-[var(--accent-cyan)]/40 hover:decoration-[var(--accent-cyan)] transition-all"
              >
                kartick.mondal@jadavpuruniversity.in
              </a>
            </div>
          </div>

          {/* Form column */}
          <div>
            {status === "sent" ? (
              <div className="flex flex-col items-start gap-4 border border-[var(--accent-green)]/30 bg-[var(--accent-green)]/5 p-8">
                <CheckCircle className="h-8 w-8 text-[var(--accent-green)]" />
                <div>
                  <p className="font-heading text-[1rem] font-semibold text-[var(--fg)]">
                    Message sent!
                  </p>
                  <p className="mt-1 font-body text-[0.85rem] text-[var(--fg-muted)]">
                    We&apos;ll get back to you as soon as possible.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-2 font-heading text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-[var(--fg-muted)] underline underline-offset-4 hover:text-[var(--fg)]"
                >
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={(e) => void handleSubmit(e)} noValidate className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="c-name" className={labelClass}>
                      Name <span className="text-[var(--accent-red-soft)]">*</span>
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="c-email" className={labelClass}>
                      Email <span className="text-[var(--accent-red-soft)]">*</span>
                    </label>
                    <input
                      id="c-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="your@email.com"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="c-subject" className={labelClass}>
                    Subject <span className="text-[var(--accent-red-soft)]">*</span>
                  </label>
                  <input
                    id="c-subject"
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="What is this about?"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="c-message" className={labelClass}>
                    Message <span className="text-[var(--accent-red-soft)]">*</span>
                  </label>
                  <textarea
                    id="c-message"
                    required
                    rows={6}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Your message…"
                    className={`${inputClass} resize-y`}
                  />
                </div>

                {status === "error" && (
                  <div className="flex items-center gap-3 border border-[var(--accent-red-soft)]/30 bg-[var(--accent-red)]/5 px-4 py-3">
                    <AlertCircle className="h-4 w-4 shrink-0 text-[var(--accent-red-soft)]" />
                    <p className="font-body text-[0.82rem] text-[var(--accent-red-soft)]">{errorMsg}</p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="inline-flex h-11 items-center gap-2 border border-white bg-white px-6 font-heading text-[0.78rem] font-semibold uppercase tracking-[0.12em] text-ink transition-colors hover:border-[var(--accent-cyan)] hover:bg-[var(--accent-cyan)]/10 hover:text-[var(--accent-cyan)] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Send className="h-4 w-4" />
                  {status === "sending" ? "Sending…" : "Send message"}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Google Maps */}
        <div className="mt-16 border border-[var(--line)] overflow-hidden">
          <div className="border-b border-[var(--line)] px-5 py-3 bg-[var(--surface-1)]">
            <p className="font-heading text-[0.68rem] font-semibold uppercase tracking-[0.15em] text-[var(--fg-muted)]">
              Location
            </p>
          </div>
          <iframe
            title="Department Location"
            src="https://maps.google.com/maps?q=LB+Block+Sector+III+Salt+Lake+City+Kolkata+700106&output=embed&z=16"
            width="100%"
            height="400"
            style={{ border: 0, display: "block" }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </main>
  );
}

const labelClass =
  "mb-1.5 block font-heading text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-[var(--fg-muted)]";

const inputClass =
  "w-full border border-[var(--line-strong)] bg-[var(--surface-5)] px-4 py-3 font-body text-[0.875rem] text-[var(--fg)] placeholder:text-[var(--fg-ghost)] focus:border-[var(--fg-muted)] focus:outline-none focus:ring-4 focus:ring-[var(--fg-ghost)]/20";
