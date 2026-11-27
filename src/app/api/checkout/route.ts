import { NextResponse } from "next/server";
import { site } from "@/content/site";
import { getShow } from "@/lib/shows";
import { todayISO } from "@/lib/format";

// Creates a Stripe Checkout session for show tickets.
// Prices come from src/content/shows.ts on the server, never from the browser.
export async function POST(req: Request) {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return NextResponse.json({ error: "Ticketing isn't live yet." }, { status: 503 });

  const { slug, quantity } = await req.json().catch(() => ({}));
  const show = typeof slug === "string" ? getShow(slug) : undefined;
  const qty = Number.isInteger(quantity) ? Math.min(10, Math.max(1, quantity)) : 1;

  if (!show || show.status !== "on-sale" || !show.priceCents || show.date < todayISO()) {
    return NextResponse.json({ error: "Tickets aren't available for this show." }, { status: 400 });
  }

  const origin = new URL(req.url).origin;
  const body = new URLSearchParams({
    mode: "payment",
    "line_items[0][quantity]": String(qty),
    "line_items[0][price_data][currency]": site.currency,
    "line_items[0][price_data][unit_amount]": String(show.priceCents),
    "line_items[0][price_data][product_data][name]": `${show.title} — General Admission`,
    "line_items[0][price_data][product_data][description]": `${show.date} · ${show.venue}, ${show.city}`,
    "metadata[show]": show.slug,
    success_url: `${origin}/tickets/thanks?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/shows/${show.slug}`,
  });

  const res = await fetch("https://api.stripe.com/v1/checkout/sessions", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });
  const session = await res.json();

  if (!res.ok) {
    console.error("Stripe checkout error", session?.error?.message);
    return NextResponse.json({ error: "Couldn't start checkout. Try again." }, { status: 502 });
  }
  return NextResponse.json({ url: session.url });
}
