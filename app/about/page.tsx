import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";
import { Method } from "@/components/method";

export const metadata: Metadata = {
  title: "About — LookerSight",
  description: "We don't just look at what a product promises. We look at what's behind the promise.",
};

export default function AboutPage() {
  return (
    <div>
      <section className="mx-auto max-w-3xl px-6 py-16 md:py-20">
        <p className="font-serif text-2xl italic leading-snug text-charcoal md:text-3xl">
          “We don&rsquo;t just look at what a product promises.
          <br />
          We look at what&rsquo;s behind the promise.”
        </p>
        <p className="mt-6 text-base leading-relaxed text-soft-gray">
          LookerSight is an independent publication helping people make better-informed product decisions. We look
          beyond marketing claims and examine what matters: ingredients, evidence, transparency, value, and
          meaningful consumer considerations.
        </p>
        <p className="mt-4 text-base leading-relaxed text-soft-gray">Better information. Better choices.</p>
      </section>

      <section className="border-t border-sand bg-white py-20">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading eyebrow="How we look closer" title="The LookerSight Method" align="center" />
          <div className="mt-12">
            <Method />
          </div>
        </div>
      </section>
    </div>
  );
}
