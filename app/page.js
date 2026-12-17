import { fetchProducts } from "../lib/products";
import { getCurrentEarnKaroOffers } from "../lib/earnkaro-offers";
import HomeClient from "./components/HomeClient";
import { getCatalogFreshness } from "../lib/price-insights";
import { getFeaturedDeals } from "../lib/deals";
import { getTrendingProducts, rankTrendingProducts } from "../lib/trending";
import { toClientProducts } from "../lib/client-products";

export const revalidate = 600;

export const metadata = {
  title: "PriceVichar — Compare Product Prices Across Indian Stores",
  description:
    "Compare current prices for mobiles, laptops, electronics, fashion and more across trusted Indian online stores.",
  alternates: { canonical: "/" },
};

// Static and edge-cached: filters in the URL (?q=, ?category=, ...) are
// applied in the browser by HomeClient, so the page does not read
// searchParams and is not rendered per request.
export default async function HomePage() {
  const products = await fetchProducts();
  const latestOffers = getCurrentEarnKaroOffers().slice(0, 8);
  const { lastUpdated, tone } = getCatalogFreshness(products);
  const popularityRanks = new Map(
    rankTrendingProducts(products, "week").map((product, index) => [
      product.id,
      index,
    ])
  );

  return (
    <HomeClient
      products={toClientProducts(products, { popularityRanks })}
      featuredDeals={toClientProducts(getFeaturedDeals(products, 8))}
      trendingProducts={toClientProducts(getTrendingProducts(products, "week", 10))}
      latestOffers={latestOffers}
      catalogFreshness={{ lastUpdated, tone }}
    />
  );
}
