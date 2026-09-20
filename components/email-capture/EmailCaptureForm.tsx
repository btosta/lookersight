"use client";

import { useState, type FormEvent } from "react";

export const GUIDE_DOWNLOAD_URL = "/downloads/top-5-weight-loss-guide.pdf";

type Status = "idle" | "submitting" | "success" | "error";

/** Shared by the popup and the inline article variant -- same fields, same submit logic,
 * same success/error states. `variant` only changes sizing/spacing, not behavior. */
export function EmailCaptureForm({
  variant = "inline",
  onSuccess,
}: {
  variant?: "popup" | "inline";
  onSuccess?: () => void;
}) {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    const email = new FormData(e.currentTarget).get("email");

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const result = await res.json();
      if (!res.ok) throw new Error(result.error ?? "Something went wrong. Please try again.");
      setStatus("success");
      onSuccess?.();
    } catch (error) {
      setStatus("error");
      setErrorMessage(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    }
  }

  const inputClass =
    "w-full rounded-md border border-sand bg-white px-4 py-2.5 text-sm text-charcoal placeholder:text-soft-gray focus:border-navy focus:outline-none focus:ring-1 focus:ring-navy";
  const buttonClass =
    "inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-navy px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-charcoal disabled:cursor-not-allowed disabled:opacity-60";

  if (status === "success") {
    return (
      <div className={variant === "popup" ? "text-center" : "rounded-xl border border-sand bg-off-white p-6 text-center"}>
        <p className="text-base font-semibold text-charcoal">Your guide is ready</p>
        <a
          href={GUIDE_DOWNLOAD_URL}
          download
          className="mt-3 inline-flex items-center gap-2 rounded-md bg-navy px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-charcoal"
        >
          Download Now →
        </a>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={variant === "popup" ? "space-y-3" : "rounded-xl border border-sand bg-off-white p-6"}
    >
      <div className={variant === "popup" ? "space-y-3" : "flex flex-col gap-3 sm:flex-row"}>
        <input
          type="email"
          name="email"
          required
          placeholder="you@example.com"
          aria-label="Email address"
          className={inputClass}
        />
        <button type="submit" disabled={status === "submitting"} className={buttonClass}>
          {status === "submitting" ? "Sending…" : "Send Me the Guide"}
        </button>
      </div>
      {status === "error" && <p className="mt-2 text-sm text-red-600">{errorMessage}</p>}
      <p className="mt-2 text-xs text-soft-gray">No spam. Unsubscribe anytime.</p>
    </form>
  );
}
