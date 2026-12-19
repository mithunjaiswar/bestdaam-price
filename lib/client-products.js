import { getDealBadge } from "./deals";
import { getProductUrlKeys } from "./search";

// Card images are shown at about 230 px; Flipkart's CDN serves any square
// size, and 312 px is a third of the bytes of the 612 px catalog image.
export function cardImageUrl(url) {
  return typeof url === "string"
    ? url.replace(/(rukminim\d*\.flixcart\.com\/image\/)\d+\/\d+\//, "$1312/312/")
    : url;
}

// Shape a catalog product for client components: only the fields that
// lists, search and saved products read. Store URLs (with long tracking
// parameters) and price history stay on the server; what the browser needs
// from them (paste-a-link matching, the deal badge) is precomputed here.
// Product pages read the full record on the server.
export function toClientProduct(product, popularityRank) {
  if (!product) return product;

  const client = {
    id: product.id,
    name: product.name,
    category: product.category,
    image: cardImageUrl(product.image),
    emoji: product.emoji,
    rating: product.rating,
    prices: (product.prices || []).map(({ store, price, checkedAt, source }) => ({
      store,
      price,
      checkedAt,
      source,
    })),
    urlKeys: getProductUrlKeys(product),
    dealBadge: getDealBadge(product),
  };

  if (product.rawName && product.rawName !== product.name) {
    client.rawName = product.rawName;
  }

  if (Number.isInteger(popularityRank)) {
    client.popularityRank = popularityRank;
  }

  if (product.trend) {
    client.trend = product.trend;
  }

  return client;
}

export function toClientProducts(products, { popularityRanks } = {}) {
  return Array.isArray(products)
    ? products.map((product) =>
        toClientProduct(product, popularityRanks?.get(product.id))
      )
    : [];
}
