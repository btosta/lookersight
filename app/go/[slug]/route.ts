import { NextResponse, type NextRequest } from "next/server";
import { randomUUID } from "crypto";
import { createClient } from "@/lib/supabase/server";
import { resolveCountry } from "@/lib/geo";
import { resolveAffiliateLink } from "@/lib/offers";
import type { Product } from "@/lib/types";

const SESSION_COOKIE = "ls_sid";

export async function GET(request: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: product } = await supabase
    .from("products")
    .select("*")
    .eq("slug", slug)
    .eq("is_published", true)
    .maybeSingle<Product>();

  if (!product) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  const country = resolveCountry(request.headers);
  const affiliateLink = resolveAffiliateLink(product, country);

  if (!affiliateLink) {
    return NextResponse.redirect(new URL(`/reviews/${slug}`, request.url));
  }

  const { searchParams } = request.nextUrl;
  const destination = new URL(affiliateLink);
  destination.searchParams.set("utm_source", "lookersight");
  destination.searchParams.set("utm_medium", "affiliate");
  destination.searchParams.set("utm_campaign", searchParams.get("utm_campaign") ?? slug);

  const sessionId = request.cookies.get(SESSION_COOKIE)?.value ?? randomUUID();

  try {
    await supabase.from("clicks").insert({
      product_id: product.id,
      platform: product.affiliate_platform,
      destination_url: destination.toString(),
      session_id: sessionId,
      country,
      referrer: request.headers.get("referer"),
      user_agent: request.headers.get("user-agent"),
      utm_source: searchParams.get("utm_source"),
      utm_medium: searchParams.get("utm_medium"),
      utm_campaign: searchParams.get("utm_campaign"),
    });
  } catch (error) {
    console.error("Failed to log click", error);
  }

  const response = NextResponse.redirect(destination, { status: 307 });
  response.cookies.set(SESSION_COOKIE, sessionId, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
  });
  return response;
}
