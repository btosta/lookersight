"use client";

import { useState, type FormEvent } from "react";

const INPUT_CLASS =
  "mt-1.5 w-full rounded-md border border-sand bg-white px-4 py-2.5 text-sm text-charcoal placeholder:text-soft-gray focus:border-navy focus:outline-none focus:ring-1 focus:ring-navy";
const LABEL_CLASS = "text-sm font-medium text-charcoal";

const SUBJECT_OPTIONS = [
  { value: "general", label: "General Question" },
  { value: "review_feedback", label: "Review Feedback" },
  { value: "press", label: "Press & Media" },
  { value: "other", label: "Other" },
];

type Status = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: data.get("name"),
      email: data.get("email"),
      subject: data.get("subject"),
      message: data.get("message"),
      website: data.get("website"),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await res.json();
      if (!res.ok) throw new Error(result.error ?? "Something went wrong. Please try again.");
      setStatus("success");
      form.reset();
    } catch (error) {
      setStatus("error");
      setErrorMessage(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-md border border-sand bg-off-white px-5 py-4 text-sm leading-relaxed text-charcoal">
        Thanks for reaching out — we&rsquo;ve received your message and will get back to you soon.
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Honeypot: hidden from real visitors via CSS, so a bot that fills every field trips
       * it while a person tabbing/reading the form never sees or reaches it. */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <div>
        <label htmlFor="name" className={LABEL_CLASS}>
          Name
        </label>
        <input id="name" name="name" type="text" required className={INPUT_CLASS} />
      </div>

      <div>
        <label htmlFor="email" className={LABEL_CLASS}>
          Email
        </label>
        <input id="email" name="email" type="email" required className={INPUT_CLASS} />
      </div>

      <div>
        <label htmlFor="subject" className={LABEL_CLASS}>
          Subject
        </label>
        <select id="subject" name="subject" required defaultValue="general" className={INPUT_CLASS}>
          {SUBJECT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className={LABEL_CLASS}>
          Message
        </label>
        <textarea id="message" name="message" rows={6} required className={`${INPUT_CLASS} resize-y`} />
      </div>

      {status === "error" && <p className="text-sm text-red-600">{errorMessage}</p>}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex items-center gap-2 rounded-md bg-navy px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-charcoal disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "submitting" ? "Sending…" : "Send Message"}
      </button>
    </form>
  );
}
