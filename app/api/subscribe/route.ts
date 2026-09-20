import { NextResponse } from "next/server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  const apiKey = process.env.MAILCHIMP_API_KEY;
  const audienceId = process.env.MAILCHIMP_AUDIENCE_ID;
  const serverPrefix = process.env.MAILCHIMP_SERVER_PREFIX;

  if (!apiKey || !audienceId || !serverPrefix) {
    console.error("Email capture failed: Mailchimp env vars are not fully configured");
    return NextResponse.json({ error: "Email service is not configured." }, { status: 500 });
  }

  let body: { email?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const email = body.email?.trim();
  if (!email || !EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  // Mailchimp's Basic Auth accepts any username -- only the API key (as the password) is
  // checked. "anystring" is the value Mailchimp's own docs use.
  const auth = Buffer.from(`anystring:${apiKey}`).toString("base64");

  try {
    const res = await fetch(`https://${serverPrefix}.api.mailchimp.com/3.0/lists/${audienceId}/members`, {
      method: "POST",
      headers: {
        Authorization: `Basic ${auth}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email_address: email, status: "subscribed" }),
    });

    if (!res.ok) {
      const data = await res.json().catch(() => null);
      // "Member Exists" means they're already subscribed -- treat as success so a returning
      // visitor still gets the guide instead of hitting an error.
      if (data?.title === "Member Exists") {
        return NextResponse.json({ ok: true });
      }
      console.error("Mailchimp subscribe failed", data);
      return NextResponse.json({ error: "Failed to subscribe. Please try again later." }, { status: 500 });
    }
  } catch (error) {
    console.error("Mailchimp subscribe request failed", error);
    return NextResponse.json({ error: "Failed to subscribe. Please try again later." }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
