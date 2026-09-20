import { NextResponse } from "next/server";
import { Resend } from "resend";

const CONTACT_EMAIL = "contact@lookersight.com";

/** Falls back to Resend's own sandbox sender, which works immediately with just an API key
 * and no domain setup. Once lookersight.com is verified in Resend, set RESEND_FROM_EMAIL to
 * an address on that domain (e.g. "LookerSight <contact@lookersight.com>") for real delivery. */
const FROM_EMAIL = process.env.RESEND_FROM_EMAIL ?? "LookerSight Contact Form <onboarding@resend.dev>";

const SUBJECT_LABELS: Record<string, string> = {
  general: "General Question",
  review_feedback: "Review Feedback",
  press: "Press & Media",
  other: "Other",
};

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("Contact form submission failed: RESEND_API_KEY is not set");
    return NextResponse.json({ error: "Email service is not configured." }, { status: 500 });
  }

  let body: { name?: string; email?: string; subject?: string; message?: string; website?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const { name, email, subject, message, website } = body;

  // Honeypot: a real visitor never fills this hidden field in. Accept silently rather than
  // erroring, so bots that check the response don't learn to adapt.
  if (website) {
    return NextResponse.json({ ok: true });
  }

  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    return NextResponse.json({ error: "Name, email, and message are required." }, { status: 400 });
  }

  const subjectLabel = (subject && SUBJECT_LABELS[subject]) ?? "General Question";
  const resend = new Resend(apiKey);

  try {
    const { error } = await resend.emails.send({
      from: FROM_EMAIL,
      to: CONTACT_EMAIL,
      replyTo: email,
      subject: `[${subjectLabel}] New message from ${name}`,
      text: `From: ${name} <${email}>\nSubject: ${subjectLabel}\n\n${message}`,
    });
    if (error) throw error;
  } catch (error) {
    console.error("Failed to send contact email", error);
    return NextResponse.json({ error: "Failed to send message. Please try again later." }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
