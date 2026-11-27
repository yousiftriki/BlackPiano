import type { Metadata } from "next";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/content/products";

export const metadata: Metadata = { title: "Piano Market" };

export default function MarketPage() {
  return (
    <div className="page">
      <h1 className="page__title">Piano Market</h1>
      <div className="grid grid--products">
        {products.map((p) => (
          <ProductCard key={p.slug} product={p} />
        ))}
      </div>
    </div>
  );
}
