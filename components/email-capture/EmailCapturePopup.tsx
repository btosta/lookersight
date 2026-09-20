"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { EmailCaptureForm } from "./EmailCaptureForm";

const STORAGE_KEY = "ls_email_capture_dismissed_at";
const SUPPRESS_MS = 7 * 24 * 60 * 60 * 1000;
const SHOW_AFTER_MS = 30_000;
const SCROLL_THRESHOLD = 0.6;

function isSuppressed(): boolean {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return false;
    const dismissedAt = Number(stored);
    return !Number.isNaN(dismissedAt) && Date.now() - dismissedAt < SUPPRESS_MS;
  } catch {
    return false;
  }
}

function suppress() {
  try {
    localStorage.setItem(STORAGE_KEY, String(Date.now()));
  } catch {
    // localStorage unavailable (private mode, blocked cookies) -- the popup will just be
    // able to reappear next visit, which is an acceptable degradation, not worth blocking on.
  }
}

export function EmailCapturePopup() {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (isAdmin || isSuppressed()) return;

    let shown = false;
    function show() {
      if (shown) return;
      shown = true;
      setOpen(true);
      window.removeEventListener("scroll", onScroll);
      clearTimeout(timer);
    }

    function onScroll() {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable <= 0) return;
      if (window.scrollY / scrollable >= SCROLL_THRESHOLD) show();
    }

    const timer = setTimeout(show, SHOW_AFTER_MS);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, [isAdmin]);

  function handleDismiss() {
    setOpen(false);
    suppress();
  }

  if (isAdmin || !open) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-charcoal/50 px-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="email-capture-heading"
    >
      <div className="relative w-full max-w-sm rounded-xl border border-sand bg-white p-6 shadow-xl">
        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Close"
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full text-soft-gray transition-colors hover:bg-off-white hover:text-charcoal"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M2 2l12 12M14 2L2 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>

        <p id="email-capture-heading" className="pr-6 text-xl font-semibold text-charcoal">
          Get Our Free Guide
        </p>
        <p className="mt-2 text-sm leading-relaxed text-soft-gray">
          The 5 Weight Loss Supplements We&rsquo;d Actually Buy — and why we&rsquo;d skip the rest.
        </p>

        <div className="mt-5">
          <EmailCaptureForm variant="popup" onSuccess={suppress} />
        </div>
      </div>
    </div>
  );
}
