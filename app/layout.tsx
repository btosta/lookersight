import type { Metadata } from "next";
import { Geist, Geist_Mono, Fraunces } from "next/font/google";
import Script from "next/script";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { CookieConsentBanner } from "@/components/cookie-consent/CookieConsentBanner";
import { EmailCapturePopup } from "@/components/email-capture/EmailCapturePopup";
import "./globals.css";

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const editorialSerif = Fraunces({
  variable: "--font-editorial-serif",
  subsets: ["latin"],
  style: ["italic", "normal"],
});

export const metadata: Metadata = {
  title: "LookerSight — Look closer. Choose better.",
  description: "Independent reviews, comparisons and insights for smarter product decisions.",
  verification: {
    google: "ToxpYPBYns456TcqoynMPdZiNmkg4p9CVEohYgA1FoI",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${editorialSerif.variable} h-full antialiased`}
    >
      <head>
        {GA_MEASUREMENT_ID && (
          <>
            {/* dataLayer must exist before anything below (or CookieConsentBanner, or GA4's
             * own scripts) pushes to it -- kept as its own script, first, so there's exactly
             * one place that creates it. */}
            <script id="datalayer-init">{`window.dataLayer = window.dataLayer || [];`}</script>
            {/* Google Consent Mode v2 default -- must run before gtag.js loads/configures
             * (hence a plain inline <head> script, not next/script) so every tag that respects
             * Consent Mode sees "denied" as the baseline until the visitor chooses, or until
             * CookieConsentBanner reissues their stored choice on mount. Always references
             * window.dataLayer/window.gtag explicitly (never a bare identifier) so it can't
             * throw "dataLayer is not defined" regardless of script scoping. */}
            <script id="consent-default">
              {`
                window.gtag = window.gtag || function(){ window.dataLayer.push(arguments); };
                window.gtag('consent', 'default', {
                  'analytics_storage': 'denied',
                  'ad_storage': 'denied',
                  'ad_user_data': 'denied',
                  'ad_personalization': 'denied'
                });
              `}
            </script>
          </>
        )}
        {/* Rendered as a plain tag (not next/script) so it's present in the initial
         * server-rendered HTML -- afterInteractive scripts are injected client-side after
         * hydration and never appear in the raw markup that the ad network's tag verifier reads. */}
        <script
          defer
          src="https://cdn.raads-hub.com/tag.js"
          data-tag-id="2963-564ce85a68af4672a0e58848de4581d2"
          data-event-host="api.raads-hub.com"
          data-plat-params="src"
        />
      </head>
      <body className="flex min-h-full flex-col font-sans">
        {GA_MEASUREMENT_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.gtag('js', new Date());
                window.gtag('config', '${GA_MEASUREMENT_ID}');
              `}
            </Script>
          </>
        )}
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <CookieConsentBanner />
        <EmailCapturePopup />
      </body>
    </html>
  );
}
