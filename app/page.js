import { fetchProducts } from "../lib/products";
import { getCurrentEarnKaroOffers } from "../lib/earnkaro-offers";
import HomeClient from "./components/HomeClient";
import { getCatalogFreshness } from "../lib/price-insights";
import { getFeaturedDeals } from "../lib/deals";
import { getTrendingProducts } from "../lib/trending";
import { toClientProducts } from "../lib/client-products";

export const revalidate = 600;

export const metadata = {
  title: "PriceVichar — Compare Product Prices Across Indian Stores",
  description:
    "Compare current prices for mobiles, laptops, electronics, fashion and more across trusted Indian online stores.",
  alternates: { canonical: "/" },
};

export default async function HomePage({ searchParams }) {
  const products = await fetchProducts();
  const latestOffers = getCurrentEarnKaroOffers().slice(0, 8);
  const { lastUpdated, tone } = getCatalogFreshness(products);
  const params = await searchParams;
  const initialFilters = {
    query: typeof params?.q === "string" ? params.q : "",
    category: typeof params?.category === "string" ? params.category : "All",
    group: typeof params?.group === "string" ? params.group : "",
    store: typeof params?.store === "string" ? params.store : "All",
    budget: typeof params?.budget === "string" ? params.budget : "all",
    sort: typeof params?.sort === "string" ? params.sort : "price-low-high",
  };

  return (
    <HomeClient
      products={toClientProducts(products)}
      featuredDeals={toClientProducts(getFeaturedDeals(products, 8))}
      trendingProducts={toClientProducts(getTrendingProducts(products, "week", 10))}
      latestOffers={latestOffers}
      initialFilters={initialFilters}
      catalogFreshness={{ lastUpdated, tone }}
    />
  );
}
