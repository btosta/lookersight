import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = {
  title: "Contact — LookerSight",
  description: "Get in touch with the LookerSight editorial team.",
};

const CONTACT_EMAIL = "contact@lookersight.com";

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-16">
      <div className="text-center">
        <h1 className="text-3xl font-semibold tracking-tight text-charcoal md:text-4xl">Get in Touch</h1>
        <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-soft-gray">
          Questions about our reviews or methodology? We&rsquo;d love to hear from you.
        </p>
      </div>

      <div className="mt-10">
        <ContactForm />
      </div>

      <div className="mt-10 border-t border-sand pt-6 text-center text-sm text-soft-gray">
        <a href={`mailto:${CONTACT_EMAIL}`} className="font-medium text-navy hover:underline">
          {CONTACT_EMAIL}
        </a>
        <p className="mt-1.5">We typically respond within 24-48 hours</p>
      </div>
    </div>
  );
}
