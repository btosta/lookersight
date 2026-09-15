import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "Privacy Policy — LookerSight",
  description: "How LookerSight collects, uses, and protects your information.",
};

const H2 = "text-xl font-semibold tracking-tight text-charcoal";
const P = "mt-3 text-base leading-relaxed text-soft-gray";
const SECTION = "mt-10 border-t border-sand pt-10 first:mt-0 first:border-t-0 first:pt-0";
const LIST = "mt-3 list-disc space-y-2 pl-5 text-base leading-relaxed text-soft-gray";
const LINK = "font-medium text-navy underline decoration-navy/30 underline-offset-2 hover:decoration-navy";

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-16">
      <SectionHeading eyebrow="Legal" title="Privacy Policy" />
      <p className="mt-4 text-sm text-soft-gray">Last updated: September 2026</p>

      <div className="mt-8">
        <p className={P}>
          LookerSight (&ldquo;LookerSight,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;) publishes
          independent reviews, comparisons, and articles about weight-management and wellness products at{" "}
          <span className="text-charcoal">lookersight.com</span> (the &ldquo;Site&rdquo;). This Privacy Policy
          explains what information we collect when you visit the Site, how we use it, who we share it with, and
          the choices and rights available to you.
        </p>
        <p className={P}>
          By using the Site, you agree to the collection and use of information as described here. If you don&rsquo;t
          agree, please don&rsquo;t use the Site.
        </p>

        <section className={SECTION}>
          <h2 className={H2}>1. Information We Collect</h2>
          <p className={P}>We collect three kinds of information:</p>

          <p className={`${P} font-semibold text-charcoal`}>a) Information collected automatically</p>
          <p className={P}>
            When you browse the Site, we use Google Analytics 4 to collect standard usage data: pages viewed, time
            on page, referring site, device and browser type, and an approximate location derived from your IP
            address (typically country or city level — Google Analytics does not give us your exact address). This
            data is aggregated and is not used by us to identify you personally.
          </p>

          <p className={`${P} font-semibold text-charcoal`}>b) Information collected when you click an affiliate link</p>
          <p className={P}>
            When you click a &ldquo;Visit Official Website,&rdquo; &ldquo;Check Current Price,&rdquo; or similar link
            on a review, we redirect you to the retailer or brand&rsquo;s site through our own link (a{" "}
            <span className="text-charcoal">/go/</span> URL). At that point we set a first-party session cookie and
            log the click — a randomly generated session identifier, the country your request appears to come from,
            the referring page, your browser&rsquo;s user-agent string, and the campaign parameters attached to the
            link. We use this only to understand which reviews are driving interest in which products; it is not
            tied to your name, email, or any other directly identifying information unless you separately give us
            that information (for example, by emailing us).
          </p>

          <p className={`${P} font-semibold text-charcoal`}>c) Information you provide directly</p>
          <p className={P}>
            If you email us at{" "}
            <a href="mailto:contact@lookersight.com" className={LINK}>
              contact@lookersight.com
            </a>
            , we&rsquo;ll have your email address and whatever else you choose to include in that message. We use
            this only to respond to you.
          </p>
        </section>

        <section className={SECTION}>
          <h2 className={H2}>2. Cookies</h2>
          <p className={P}>The Site uses two categories of cookies:</p>
          <ul className={LIST}>
            <li>
              <strong className="text-charcoal">Analytics cookies</strong> — set by Google Analytics (for example{" "}
              <span className="text-charcoal">_ga</span> and <span className="text-charcoal">_ga_*</span>) to
              distinguish visitors and measure how the Site is used. These are third-party cookies controlled by
              Google, subject to{" "}
              <a
                href="https://policies.google.com/privacy"
                className={LINK}
                target="_blank"
                rel="noopener noreferrer"
              >
                Google&rsquo;s own privacy policy
              </a>
              .
            </li>
            <li>
              <strong className="text-charcoal">A functional session cookie</strong> (
              <span className="text-charcoal">ls_sid</span>) — a first-party cookie we set ourselves, only when you
              click an affiliate link, so we can attribute that click in our own records. It doesn&rsquo;t contain
              personal information and expires after one year.
            </li>
          </ul>
          <p className={P}>
            You can block or delete cookies through your browser settings at any time. Doing so may affect how some
            features of the Site behave, but the Site will still work. You can also opt out of Google Analytics
            specifically using{" "}
            <a
              href="https://tools.google.com/dlpage/gaoptout"
              className={LINK}
              target="_blank"
              rel="noopener noreferrer"
            >
              Google&rsquo;s browser opt-out add-on
            </a>
            .
          </p>
        </section>

        <section className={SECTION}>
          <h2 className={H2}>3. How We Use Information</h2>
          <ul className={LIST}>
            <li>To understand which content and products readers find useful, and improve the Site accordingly.</li>
            <li>To measure the performance of our affiliate partnerships.</li>
            <li>To respond to questions, corrections, or other messages you send us.</li>
            <li>To maintain the security and proper functioning of the Site.</li>
          </ul>
          <p className={P}>
            We do not sell your personal information, and we do not use the data described above to build
            individual advertising profiles of our own visitors.
          </p>
        </section>

        <section className={SECTION}>
          <h2 className={H2}>4. Third-Party Services</h2>
          <p className={P}>We rely on a small number of third-party services to run the Site:</p>
          <ul className={LIST}>
            <li>
              <strong className="text-charcoal">Google Analytics 4</strong> — website usage analytics, described
              above.
            </li>
            <li>
              <strong className="text-charcoal">Supabase</strong> — the database and backend infrastructure that
              stores our published content and the affiliate click records described in Section 1(b).
            </li>
            <li>
              <strong className="text-charcoal">Vercel</strong> — the platform that hosts and serves the Site, and
              which resolves your approximate country from your IP address at the network edge so we can route
              affiliate links correctly.
            </li>
            <li>
              <strong className="text-charcoal">Affiliate networks and merchants</strong> — when you click through
              to a product&rsquo;s official website, you leave lookersight.com and become subject to that
              company&rsquo;s own privacy policy and terms. We don&rsquo;t control, and aren&rsquo;t responsible
              for, how third-party sites handle your information.
            </li>
          </ul>
        </section>

        <section className={SECTION}>
          <h2 className={H2}>5. Affiliate Disclosure</h2>
          <p className={P}>
            LookerSight is reader-supported. We may earn a commission when you buy through links on our site, at no
            extra cost to you. This financial relationship does not influence which products we cover or how we
            score them. See our{" "}
            <a href="/affiliate-disclosure" className={LINK}>
              Affiliate Disclosure
            </a>{" "}
            page for details.
          </p>
        </section>

        <section className={SECTION}>
          <h2 className={H2}>6. Data Retention</h2>
          <p className={P}>
            We keep affiliate click records for as long as they&rsquo;re useful for measuring the performance of
            our reviews, and delete or anonymize them when they&rsquo;re no longer needed. If you email us, we keep
            that correspondence only as long as reasonably necessary to address it. You can ask us to delete your
            data at any time — see Section 7.
          </p>
        </section>

        <section className={SECTION}>
          <h2 className={H2}>7. Your Rights</h2>
          <p className={P}>
            Depending on where you live, you may have the right to access, correct, delete, or receive a copy of
            the personal information we hold about you, and to object to or restrict certain processing. To
            exercise any of these rights, email{" "}
            <a href="mailto:contact@lookersight.com" className={LINK}>
              contact@lookersight.com
            </a>
            . We&rsquo;ll respond within a reasonable time and in line with applicable law.
          </p>

          <p className={`${P} font-semibold text-charcoal`}>For visitors in the European Economic Area and UK</p>
          <p className={P}>
            If you&rsquo;re located in the EEA, UK, or Switzerland, the General Data Protection Regulation (GDPR)
            and equivalent UK law give you the rights listed above, plus the right to data portability and the
            right to lodge a complaint with your local data protection authority. The legal basis we rely on for
            the processing described in this policy is our legitimate interest in understanding how the Site is
            used and in measuring affiliate performance, or your consent where we ask for it (for example, if a
            cookie banner requests it before analytics cookies are set). You can withdraw consent at any time
            through your browser or cookie settings.
          </p>

          <p className={`${P} font-semibold text-charcoal`}>For California residents</p>
          <p className={P}>
            The California Consumer Privacy Act (CCPA) gives California residents similar rights to know, delete,
            and opt out of the &ldquo;sale&rdquo; of personal information. As noted above, we do not sell personal
            information. You can still exercise your other rights by emailing us.
          </p>
        </section>

        <section className={SECTION}>
          <h2 className={H2}>8. Children&rsquo;s Privacy</h2>
          <p className={P}>
            The Site is not directed at children, and we do not knowingly collect personal information from anyone
            under 16. If you believe a child has provided us with personal information, contact us and we&rsquo;ll
            delete it.
          </p>
        </section>

        <section className={SECTION}>
          <h2 className={H2}>9. Security</h2>
          <p className={P}>
            We use industry-standard measures (including encrypted connections and access-controlled infrastructure
            through our providers) to protect the information we hold. No method of transmission or storage is
            perfectly secure, and we can&rsquo;t guarantee absolute security.
          </p>
        </section>

        <section className={SECTION}>
          <h2 className={H2}>10. Changes to This Policy</h2>
          <p className={P}>
            We may update this Privacy Policy from time to time to reflect changes in our practices or for legal
            reasons. We&rsquo;ll update the &ldquo;Last updated&rdquo; date at the top of this page when we do.
            Continued use of the Site after a change means you accept the updated policy.
          </p>
        </section>

        <section className={SECTION}>
          <h2 className={H2}>11. Contact Us</h2>
          <p className={P}>
            Questions about this policy, or a request relating to your data? Email us at{" "}
            <a href="mailto:contact@lookersight.com" className={LINK}>
              contact@lookersight.com
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
