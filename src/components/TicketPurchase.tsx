"use client";

import { useState } from "react";
import { formatPrice } from "@/lib/format";

type Props = {
  slug: string;
  priceCents?: number;
  status: "on-sale" | "sold-out" | "announced";
  enabled: boolean; // Stripe is configured
};

export function TicketPurchase({ slug, priceCents, status, enabled }: Props) {
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const canBuy = enabled && status === "on-sale" && priceCents;

  if (!canBuy) {
    const label = status === "sold-out" ? "Sold out" : "Tickets on sale soon";
    return (
      <div className="tickets">
        {priceCents && status !== "sold-out" && <p className="tickets__price">{formatPrice(priceCents)}</p>}
        <button className="btn" disabled>
          {label}
        </button>
      </div>
    );
  }

  async function buy() {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, quantity: qty }),
      });
      const data = await res.json();
      if (!res.ok || !data.url) throw new Error(data.error ?? "Checkout unavailable");
      window.location.href = data.url;
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
      setLoading(false);
    }
  }

  return (
    <div className="tickets">
      <p className="tickets__price">{formatPrice(priceCents * qty)}</p>
      <div className="tickets__row">
        <div className="qty" role="group" aria-label="Quantity">
          <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="One fewer">−</button>
          <span aria-live="polite">{qty}</span>
          <button onClick={() => setQty((q) => Math.min(10, q + 1))} aria-label="One more">+</button>
        </div>
        <button className="btn btn--solid" onClick={buy} disabled={loading}>
          {loading ? "Opening checkout…" : "Buy tickets"}
        </button>
      </div>
      {error && <p className="tickets__error">{error}</p>}
    </div>
  );
}
