"use client";

import Link from "next/link";
import { formatINR, getLowestOffer, getLowestPrice } from "../../lib/helpers";
import { trackEvent } from "../../lib/tracking";
import { useState } from "react";
import ProductImage from "./ProductImage";
import { formatOfferCheckDate } from "../../lib/price-insights";

export default function TrendingGrid({ products, limit }) {
  const [visibleCount, setVisibleCount] = useState(typeof limit === "number" ? Math.min(limit, 24) : 24);
  const visible = products.slice(0, visibleCount);

  return (
    <div className="grid trending-grid">
      {visible.map((product, index) => (
        <Link
          key={product.id}
          href={`/product/${product.id}`}
          className="card trending-card"
          onClick={() =>
            trackEvent("select_product", {
              productId: product.id,
              productName: product.name,
              category: product.category,
              source: `trending_${product.trend?.period || "week"}`,
              value: getLowestPrice(product),
            })
          }
        >
          <div className="trend-rank">#{index + 1}</div>
          <div className="card-media">
            {product.image ? (
              <ProductImage src={product.image} alt={product.name} className="card-image" loading="lazy" />
            ) : (
              <div className="emoji">{product.emoji}</div>
            )}
          </div>
          <span className="card-category">{product.category}</span>
          <h3>{product.name}</h3>
          <div className="trend-signal">
            {product.rating ? `★ ${product.rating}` : "Popular now"}
            <span>Trend score {Math.round(product.trend?.score || 0)}</span>
          </div>
          <div className="from">Lowest recorded price</div>
          <div className="price">{formatINR(getLowestPrice(product))}</div>
          <div className="offer-check-date">{formatOfferCheckDate(getLowestOffer(product)?.checkedAt) || "Check time not recorded"}</div>
          <div className="card-cta">
            Compare prices <span aria-hidden="true">→</span>
          </div>
        </Link>
      ))}
      {visibleCount < products.length && <div className="grid-load-more"><p>Showing {visible.length} of {products.length} products</p><button type="button" className="secondary-btn" onClick={() => setVisibleCount((count) => Math.min(count + 24, products.length))}>Show 24 more</button></div>}
    </div>
  );
}
