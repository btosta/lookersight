import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "Terms of Use — LookerSight",
  description: "The terms governing use of the LookerSight website.",
};

const H2 = "text-xl font-semibold tracking-tight text-charcoal";
const P = "mt-3 text-base leading-relaxed text-soft-gray";
const SECTION = "mt-10 border-t border-sand pt-10 first:mt-0 first:border-t-0 first:pt-0";
const LIST = "mt-3 list-disc space-y-2 pl-5 text-base leading-relaxed text-soft-gray";
const LINK = "font-medium text-navy underline decoration-navy/30 underline-offset-2 hover:decoration-navy";

export default function TermsOfUsePage() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-16">
      <SectionHeading eyebrow="Legal" title="Terms of Use" />
      <p className="mt-4 text-sm text-soft-gray">Last updated: September 2026</p>

      <div className="mt-8">
        <p className={P}>
          These Terms of Use (&ldquo;Terms&rdquo;) govern your access to and use of lookersight.com (the
          &ldquo;Site&rdquo;), operated by LookerSight (&ldquo;LookerSight,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo;
          or &ldquo;our&rdquo;). By using the Site, you agree to these Terms. If you don&rsquo;t agree, please
          don&rsquo;t use the Site.
        </p>

        <section className={SECTION}>
          <h2 className={H2}>1. What LookerSight Is</h2>
          <p className={P}>
            LookerSight is an independent editorial publication. We research, review, and compare
            weight-management and wellness products, and publish our findings and opinions for informational
            purposes.
          </p>
          <p className={P}>
            <strong className="text-charcoal">Nothing on this Site is medical advice.</strong> Our content is
            editorial and informational — it is not a substitute for advice from a qualified physician or other
            healthcare professional. Always consult a healthcare professional before starting any supplement,
            changing your diet, or making a decision that affects your health, especially if you are pregnant or
            nursing, have a pre-existing condition, or take medication. Statements about dietary supplements on
            this Site have not been evaluated by the U.S. Food and Drug Administration or any equivalent body, and
            no product discussed here is intended to diagnose, treat, cure, or prevent any disease.
          </p>
        </section>

        <section className={SECTION}>
          <h2 className={H2}>2. Affiliate Relationships</h2>
          <p className={P}>
            LookerSight is reader-supported. We may earn a commission when you buy through links on our site, at no
            extra cost to you. Affiliate relationships do not determine which products we cover or how we score
            them — see our{" "}
            <a href="/affiliate-disclosure" className={LINK}>
              Affiliate Disclosure
            </a>{" "}
            for details. When you click through to a merchant&rsquo;s site, your purchase is made with that
            merchant, under their own terms and policies — not ours.
          </p>
        </section>

        <section className={SECTION}>
          <h2 className={H2}>3. No Guarantees on Product Claims</h2>
          <p className={P}>
            Our reviews and scores reflect our editorial assessment of publicly available information — ingredient
            research, labeling, pricing, guarantees, and general customer feedback patterns — at the time of
            publication. We do our best to keep this information accurate and current, but:
          </p>
          <ul className={LIST}>
            <li>
              Product formulations, pricing, availability, and guarantee terms are controlled by the manufacturer
              or retailer and can change at any time without notice to us.
            </li>
            <li>
              We do not independently lab-test the products we review, and we cannot and do not guarantee that any
              product will work as described, for you or anyone else.
            </li>
            <li>
              Individual results vary. Nothing on this Site is a promise or warranty of any specific outcome.
            </li>
          </ul>
          <p className={P}>Always verify current pricing, ingredients, and terms on the official product website before purchasing.</p>
        </section>

        <section className={SECTION}>
          <h2 className={H2}>4. Third-Party Links</h2>
          <p className={P}>
            The Site links to third-party websites, including merchant and affiliate sites, for your convenience.
            We don&rsquo;t control those sites and aren&rsquo;t responsible for their content, products, policies,
            or practices. Visiting a third-party site from a link on LookerSight is at your own risk.
          </p>
        </section>

        <section className={SECTION}>
          <h2 className={H2}>5. Intellectual Property</h2>
          <p className={P}>
            The Site&rsquo;s text, design, graphics, logo, and the &ldquo;LookerSight Method&rdquo; name and
            framework are the property of LookerSight or its licensors, and are protected by copyright and other
            intellectual property laws. Product names, brand names, and trademarks referenced in our reviews belong
            to their respective owners; our use of them is for identification and commentary only, and does not
            imply any endorsement of or affiliation with LookerSight beyond the affiliate relationship disclosed
            above.
          </p>
          <p className={P}>
            You may share links to our content and quote brief excerpts with attribution. You may not republish,
            redistribute, or reproduce substantial portions of our content without our prior written permission.
          </p>
        </section>

        <section className={SECTION}>
          <h2 className={H2}>6. Acceptable Use</h2>
          <p className={P}>You agree not to:</p>
          <ul className={LIST}>
            <li>Use the Site in any way that violates applicable law.</li>
            <li>
              Attempt to scrape, mine, or systematically extract content from the Site other than through publicly
              provided means (such as our sitemap or RSS, if offered).
            </li>
            <li>Interfere with the Site&rsquo;s normal operation or attempt to gain unauthorized access to it.</li>
            <li>Misrepresent your affiliation with LookerSight, or impersonate LookerSight or its staff.</li>
          </ul>
        </section>

        <section className={SECTION}>
          <h2 className={H2}>7. Disclaimer of Warranties</h2>
          <p className={P}>
            The Site and its content are provided &ldquo;as is&rdquo; and &ldquo;as available,&rdquo; without
            warranties of any kind, express or implied, including — to the extent permitted by law — warranties of
            merchantability, fitness for a particular purpose, accuracy, and non-infringement. We don&rsquo;t
            warrant that the Site will be uninterrupted, error-free, or free of harmful components.
          </p>
        </section>

        <section className={SECTION}>
          <h2 className={H2}>8. Limitation of Liability</h2>
          <p className={P}>
            To the fullest extent permitted by law, LookerSight and its editorial team will not be liable for any
            indirect, incidental, special, consequential, or punitive damages, or any loss of profits, revenue,
            data, or goodwill, arising from or related to your use of the Site, reliance on its content, or any
            transaction with a third-party merchant reached through the Site — even if we&rsquo;ve been advised of
            the possibility of such damages. Our total liability for any claim arising from your use of the Site
            will not exceed the amount you paid us to access it (which, for most readers, is zero).
          </p>
        </section>

        <section className={SECTION}>
          <h2 className={H2}>9. Indemnification</h2>
          <p className={P}>
            You agree to indemnify and hold LookerSight harmless from any claims, damages, or expenses (including
            reasonable legal fees) arising from your misuse of the Site or your violation of these Terms.
          </p>
        </section>

        <section className={SECTION}>
          <h2 className={H2}>10. Changes to These Terms</h2>
          <p className={P}>
            We may update these Terms from time to time. We&rsquo;ll update the &ldquo;Last updated&rdquo; date
            above when we do, and continued use of the Site after a change means you accept the updated Terms.
          </p>
        </section>

        <section className={SECTION}>
          <h2 className={H2}>11. Governing Law</h2>
          <p className={P}>
            These Terms are governed by the laws of the State of Delaware, United States, without regard to its
            conflict-of-law principles. Any dispute arising from these Terms or your use of the Site will be
            subject to the exclusive jurisdiction of the courts located there.
          </p>
        </section>

        <section className={SECTION}>
          <h2 className={H2}>12. Contact Us</h2>
          <p className={P}>
            Questions about these Terms? Email us at{" "}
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
