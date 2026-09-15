import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "Disclaimer — LookerSight",
  description: "Important information about the health and product content published on LookerSight.",
};

const H2 = "text-xl font-semibold tracking-tight text-charcoal";
const P = "mt-3 text-base leading-relaxed text-soft-gray";
const SECTION = "mt-10 border-t border-sand pt-10 first:mt-0 first:border-t-0 first:pt-0";
const LINK = "font-medium text-navy underline decoration-navy/30 underline-offset-2 hover:decoration-navy";

export default function DisclaimerPage() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-16">
      <SectionHeading eyebrow="Legal" title="Disclaimer" />
      <p className="mt-4 text-sm text-soft-gray">Last updated: September 2026</p>

      <div className="mt-8">
        <p className={`${P} mt-0 font-semibold text-charcoal`}>
          The information on this site is for informational purposes only and is not intended to diagnose, treat,
          cure, or prevent any disease. Always consult a healthcare professional before using any supplement.
        </p>

        <section className={SECTION}>
          <h2 className={H2}>Not Medical Advice</h2>
          <p className={P}>
            LookerSight (&ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;) is an independent editorial
            publication. The content on this site — including product reviews, comparisons, articles, and any
            commentary on ingredients or research — is provided for general informational purposes only. It is not,
            and should never be treated as, medical advice, diagnosis, or treatment.
          </p>
          <p className={P}>
            Always consult a physician or other qualified healthcare professional before starting any dietary
            supplement, changing your diet or exercise routine, or making any decision that affects your health —
            particularly if you are pregnant or nursing, have a pre-existing medical condition, or take
            prescription medication. Never disregard professional medical advice or delay seeking it because of
            something you read on this site.
          </p>
        </section>

        <section className={SECTION}>
          <h2 className={H2}>FDA Disclosure</h2>
          <p className={P}>
            Statements regarding dietary supplements on this site have not been evaluated by the U.S. Food and Drug
            Administration or any equivalent regulatory body. No product discussed on LookerSight is intended to
            diagnose, treat, cure, or prevent any disease. Dietary supplements are not intended to be a substitute
            for a varied and balanced diet or a healthy lifestyle.
          </p>
        </section>

        <section className={SECTION}>
          <h2 className={H2}>Editorial Opinion, Not a Guarantee</h2>
          <p className={P}>
            Our reviews and scores reflect our editorial assessment of publicly available information — ingredient
            research, labeling, pricing, guarantee terms, and general customer feedback patterns — at the time of
            publication. They are opinions, not guarantees. We do not independently lab-test the products we
            review, product formulations and claims are set by the manufacturer, and individual results vary from
            person to person. Nothing on this site promises or warrants that any product will produce any
            particular outcome for you.
          </p>
        </section>

        <section className={SECTION}>
          <h2 className={H2}>Affiliate Relationships</h2>
          <p className={P}>
            LookerSight is reader-supported. We may earn a commission when you buy through links on our site, at no
            extra cost to you. This financial relationship does not influence which products we cover or how we
            score them.
          </p>
        </section>

        <section className={SECTION}>
          <h2 className={H2}>Accuracy of Information</h2>
          <p className={P}>
            We make a reasonable effort to keep the information on this site accurate and current, but product
            formulations, pricing, availability, and guarantee terms are controlled by third parties and can change
            without notice to us. Always verify current ingredients, pricing, and terms on the official product
            website before purchasing.
          </p>
        </section>

        <section className={SECTION}>
          <h2 className={H2}>Limitation of Liability</h2>
          <p className={P}>
            To the fullest extent permitted by law, LookerSight and its editorial team are not liable for any harm,
            loss, or damages arising from your reliance on information published on this site or from your use of
            any product mentioned here. See our{" "}
            <a href="/terms-of-use" className={LINK}>
              Terms of Use
            </a>{" "}
            for the full limitation of liability.
          </p>
        </section>

        <section className={SECTION}>
          <h2 className={H2}>Questions</h2>
          <p className={P}>
            If you have questions about this disclaimer, email us at{" "}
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
