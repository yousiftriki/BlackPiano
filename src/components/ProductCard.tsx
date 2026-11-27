import type { Product } from "@/content/products";
import { formatPrice } from "@/lib/format";
import { Media } from "./Media";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="card">
      <div className="card__media">
        <Media src={product.image} alt={product.name} ratio="4/5" sizes="(max-width: 700px) 50vw, 25vw" />
        {!product.available && <span className="card__badge">Coming soon</span>}
      </div>
      <span className="card__title">{product.name}</span>
      <span className="card__meta">{formatPrice(product.priceCents)}</span>
    </article>
  );
}
