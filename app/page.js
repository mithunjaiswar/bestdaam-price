import { fetchProducts } from "../lib/products";
import HomeClient from "./components/HomeClient";
import { getCatalogFreshness } from "../lib/price-insights";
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
  const { lastUpdated, tone } = getCatalogFreshness(products);

  return (
    <HomeClient
      products={toClientProducts(products)}
      catalogFreshness={{ lastUpdated, tone }}
    />
  );
}
