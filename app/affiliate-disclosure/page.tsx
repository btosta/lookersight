import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "Affiliate Disclosure — LookerSight",
  description: "How LookerSight is funded, and how that does and doesn't affect our editorial coverage.",
};

export default function AffiliateDisclosurePage() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-16">
      <SectionHeading eyebrow="Transparency" title="Affiliate Disclosure" />
      <div className="mt-8 space-y-5 text-base leading-relaxed text-soft-gray">
        <p>
          LookerSight is reader-supported. We may earn a commission when you buy through links on our site, at no
          extra cost to you.
        </p>
        <p>
          This means that when you click through to a product&rsquo;s official website from one of our reviews and
          make a purchase, LookerSight may receive a small commission from the retailer or brand. This is a common
          model for independent publications and is how we&rsquo;re able to keep our reviews free to read.
        </p>
        <p>
          Affiliate relationships do not determine which products we cover or how we score them. Every product is
          evaluated using the same LookerSight Method — Look, Check, Compare, Understand, Choose — regardless of
          whether an affiliate relationship exists.
        </p>
        <p>We do not accept payment for product placement, and our editorial scores are not for sale.</p>
      </div>
    </div>
  );
}
