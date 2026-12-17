import { getDealBadge } from "./deals";

// Shape a catalog product for client components. Price history can hold up to
// a year of daily points per product; client lists never draw a chart, so we
// send only the values derived from it (computed here on the server with the
// full history) instead of the history itself. Product pages, which do draw
// the chart, read the full record on the server.
export function toClientProduct(product) {
  if (!product) return product;

  const { priceHistory, ...rest } = product;

  return { ...rest, dealBadge: getDealBadge(product) };
}

export function toClientProducts(products) {
  return Array.isArray(products) ? products.map(toClientProduct) : [];
}
