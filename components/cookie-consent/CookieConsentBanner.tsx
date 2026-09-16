"use client";

import { useEffect } from "react";
import CookieConsent from "react-cookie-consent";
import Cookies from "js-cookie";
import Link from "next/link";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const COOKIE_NAME = "ls_cookie_consent";
const COOKIE_EXPIRES_DAYS = 365;

type ConsentState = "granted" | "denied";

/** Reissues the visitor's stored consent choice to Google Consent Mode. The <head> default
 * (denied) only applies once, on the very first paint -- gtag doesn't persist consent state
 * across page loads by itself, so a returning visitor's prior choice has to be re-applied on
 * every mount, before any Consent Mode-aware tag treats the default as final. Initializes
 * dataLayer/gtag itself (mirroring the <head> scripts) rather than assuming they already ran,
 * so this can never throw "dataLayer is not defined" regardless of script timing. */
function updateGoogleConsent(state: ConsentState) {
  window.dataLayer = window.dataLayer || [];
  window.gtag =
    window.gtag ||
    function gtag(...args: unknown[]) {
      window.dataLayer!.push(args);
    };
  window.gtag("consent", "update", {
    analytics_storage: state,
    ad_storage: state,
    ad_user_data: state,
    ad_personalization: state,
  });
}

export function CookieConsentBanner() {
  useEffect(() => {
    const stored = Cookies.get(COOKIE_NAME);
    if (stored === "true") updateGoogleConsent("granted");
    else if (stored === "false") updateGoogleConsent("denied");
  }, []);

  return (
    <CookieConsent
      cookieName={COOKIE_NAME}
      expires={COOKIE_EXPIRES_DAYS}
      location="bottom"
      disableStyles
      overlay={false}
      enableDeclineButton
      flipButtons
      buttonText="Accept All"
      declineButtonText="Reject Non-Essential"
      onAccept={() => updateGoogleConsent("granted")}
      onDecline={() => updateGoogleConsent("denied")}
      containerClasses="fixed inset-x-0 bottom-0 z-50 flex flex-col gap-4 border-t border-white/10 bg-navy px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
      contentClasses="!m-0 flex-1 text-sm leading-relaxed text-white/90"
      buttonWrapperClasses="flex shrink-0 items-center gap-3"
      buttonClasses="rounded-md bg-off-white px-5 py-2.5 text-sm font-medium text-navy transition-colors hover:bg-white"
      declineButtonClasses="rounded-md border border-white/30 bg-transparent px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
    >
      We use{" "}
      <Link href="/privacy-policy" className="underline decoration-white/40 underline-offset-2 hover:decoration-white">
        cookies
      </Link>{" "}
      to analyze traffic and improve your experience. You can accept all cookies or reject non-essential ones.
    </CookieConsent>
  );
}
