import fs from "node:fs";
import { toClientProducts } from "../lib/client-products.js";
import { searchProducts } from "../lib/search.js";
import { getDealBadge } from "../lib/deals.js";
import { rankTrendingProducts } from "../lib/trending.js";
import { getCatalogFreshness } from "../lib/price-insights.js";

const products = JSON.parse(
  fs.readFileSync(new URL("../data/products.json", import.meta.url))
);

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

// Client records: small, without store URLs or price history.
const ranks = new Map(rankTrendingProducts(products, "week").map((p, i) => [p.id, i]));
const client = toClientProducts(products, { popularityRanks: ranks });
assert(client.length === products.length, "client catalog lost products");
for (const product of client) {
  assert(!("priceHistory" in product), `${product.id}: priceHistory sent to client`);
  assert(product.prices.every((entry) => !("url" in entry) && !("affiliateUrl" in entry)), `${product.id}: store URL sent to client`);
  assert(Number.isInteger(product.popularityRank), `${product.id}: missing popularity rank`);
}
products.slice(0, 200).forEach((product, index) => {
  assert(client[index].dealBadge === getDealBadge(product), `${product.id}: deal badge differs from full-history badge`);
});
const clientBytes = JSON.stringify(client).length;
assert(clientBytes < 1_000_000, `client catalog is ${clientBytes} bytes (limit 1 MB)`);

// Pasting a store link finds the same product with or without raw URLs.
const sample = products.filter((p) => p.prices.some((e) => e.url)).slice(0, 50);
for (const product of sample) {
  const url = product.prices.find((entry) => entry.url).url;
  const full = searchProducts(products, url).map((p) => p.id);
  const slim = searchProducts(client, url).map((p) => p.id);
  assert(full.includes(product.id), `${product.id}: pasted URL not found in full catalog`);
  assert(JSON.stringify(full) === JSON.stringify(slim), `${product.id}: pasted URL results differ on client`);
}

// Trending momentum compares with the price ~7 calendar days earlier and
// ignores baselines across a long gap in checks.
const base = { id: "t", name: "t", category: "T", rating: "4", ratings_reviews: "(1)" };
const score = (history, price) =>
  rankTrendingProducts([{ ...base, priceHistory: history, prices: [{ store: "Flipkart", price }] }], "week")[0].trend.flipkartScore;
const noMomentum = score([{ date: "2026-12-17", price: 900 }], 900);
assert(score([{ date: "2026-12-09", price: 1000 }, { date: "2026-12-17", price: 900 }], 900) > noMomentum, "a drop over the last week should add momentum");
assert(score([{ date: "2026-10-20", price: 1000 }, { date: "2026-12-17", price: 900 }], 900) === noMomentum, "a baseline from two months earlier must not count as last week");

// Catalog freshness uses the newest check date.
const freshness = getCatalogFreshness(
  [{ lastUpdated: "2026-12-15" }, { lastUpdated: "2026-10-20" }],
  new Date("2026-12-16T12:00:00Z")
);
assert(freshness.lastUpdated === "2026-12-15" && freshness.tone === "fresh", "catalog freshness should use the newest date");

console.log(`Client catalog valid: ${client.length} products, ${(clientBytes / 1024).toFixed(0)} KB, URL search parity on ${sample.length} links.`);
