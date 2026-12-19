"use client";

import Link from "next/link";
import { formatINR, getLowestOffer, getLowestPrice } from "../../lib/helpers";
import { getDealBadge } from "../../lib/deals";
import { trackEvent } from "../../lib/tracking";
import { useState } from "react";
import ProductImage from "./ProductImage";
import { formatOfferCheckDate } from "../../lib/price-insights";

export default function DealGrid({ products, limit }) {
  const initialCount = typeof limit === "number" ? Math.min(limit, 24) : 24;
  const [visibleCount, setVisibleCount] = useState(initialCount);
  const visible = products.slice(0, visibleCount);

  return (
    <div className="grid deal-grid">
      {visible.map((product) => (
        <Link
          key={product.id}
          href={`/product/${product.id}`}
          className="card deal-card"
          onClick={() =>
            trackEvent("select_product", {
              productId: product.id,
              productName: product.name,
              category: product.category,
              value: getLowestPrice(product),
            })
          }
        >
          <span className="deal-badge">{product.dealBadge ?? getDealBadge(product)}</span>
          <div className="card-media">
            {product.image ? (
              <ProductImage src={product.image} alt={product.name} className="card-image" loading="lazy" />
            ) : (
              <div className="emoji">{product.emoji}</div>
            )}
          </div>
          <span className="card-category">{product.category}</span>
          <h3>{product.name}</h3>
          <div className="from">Lowest recorded price</div>
          <div className="price">{formatINR(getLowestPrice(product))}</div>
          <div className="stores">
            {product.prices.length > 1
              ? `Compare across ${product.prices.length} stores`
              : "1 recorded offer"}
          </div>
          <div className="offer-check-date">{formatOfferCheckDate(getLowestOffer(product)?.checkedAt) || "Check time not recorded"}</div>
          <div className="card-cta">
            View deal <span aria-hidden="true">→</span>
          </div>
        </Link>
      ))}
      {visibleCount < products.length && <div className="grid-load-more"><p>Showing {visible.length} of {products.length} products</p><button type="button" className="secondary-btn" onClick={() => setVisibleCount((count) => Math.min(count + 24, products.length))}>Show 24 more</button></div>}
    </div>
  );
}
