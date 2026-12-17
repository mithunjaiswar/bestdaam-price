import "./globals.css";
import Link from "next/link";
import { Suspense } from "react";
import VisitTracker from "./components/VisitTracker";
import SavedProductsNav from "./components/SavedProductsNav";
import MobileTabBar from "./components/MobileTabBar";
import { absoluteUrl, safeJsonLd } from "../lib/seo";

export const metadata = {
  metadataBase: new URL("https://pricevichar.com"),
  verification: {
    google: "u5NeuM_E6s_g97U-XyuXUDJQwIU4faWBbfOe8GPsEg8",
  },
  other: {
    "verify-admitad": "f9807017ed",
  },
  title: "PriceVichar — Search. Compare. Think. Buy Better.",
  description:
    "Compare product prices across leading Indian online stores and find the best deal before you buy.",
  icons: {
    icon: "/pricevichar-icon.svg",
  },
  openGraph: {
    title: "PriceVichar — Search. Compare. Think. Buy Better.",
    description:
      "Compare prices across leading Indian stores and choose the best deal.",
    url: "https://pricevichar.com",
    siteName: "PriceVichar",
    locale: "en_IN",
    type: "website",
  },
  alternates: {
    canonical: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "PriceVichar — Search. Compare. Think. Buy Better.",
    description:
      "Compare prices across leading Indian stores and choose the best deal.",
  },
};

export default function RootLayout({ children }) {
  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${absoluteUrl("/")}#website`,
        url: absoluteUrl("/"),
        name: "PriceVichar",
        alternateName: "Price Vichar",
        inLanguage: "en-IN",
      },
      {
        "@type": "Organization",
        "@id": `${absoluteUrl("/")}#organization`,
        name: "PriceVichar",
        url: absoluteUrl("/"),
        sameAs: [
          "https://www.instagram.com/pricevichar/",
          "https://www.youtube.com/@pricevichar",
          "https://t.me/pricevichar",
        ],
      },
    ],
  };

  return (
    <html lang="en-IN">
      <body>
        <header className="site-header">
          <div className="container header-inner">
            <div className="brand-lockup">
              <Link href="/" className="logo" aria-label="PriceVichar home">
                Price<span>Vichar</span>
              </Link>
            </div>
            <nav className="header-nav" aria-label="Main navigation">
              <Link href="/recommendations" className="recommendations-nav-link">Recommended by PriceVichar</Link>
              <SavedProductsNav />
              <Link href="/trending">Trending</Link>
              <Link href="/deals">Today&apos;s deals</Link>
              <Link href="/amazon-deals">Amazon picks</Link>
              <Link href="/guides">Buying guides</Link>
              <Link href="/about">How it works</Link>
              <Link href="/disclosure">Affiliate disclosure</Link>
            </nav>
          </div>
        </header>
        <main className="container">{children}</main>
        <MobileTabBar />
        <Suspense fallback={null}>
          <VisitTracker />
        </Suspense>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(websiteJsonLd) }}
        />
        <footer className="site-footer">
          <div className="container">
            <nav className="footer-links">
              <Link href="/recommendations">Recommended products</Link>
              <Link href="/about">About</Link>
              <Link href="/disclosure">Affiliate Disclosure</Link>
              <Link href="/privacy">Privacy Policy</Link>
              <Link href="/guides">Buying Guides</Link>
              <Link href="/amazon-deals">Amazon Shopping Picks</Link>
              <Link href="/start">Start here</Link>
              <a href="https://www.instagram.com/pricevichar/" target="_blank" rel="noopener">
                Instagram
              </a>
              <a href="https://www.youtube.com/@pricevichar" target="_blank" rel="noopener">
                YouTube
              </a>
              <a href="https://t.me/pricevichar" target="_blank" rel="noopener">
                Telegram
              </a>
            </nav>
            <p>
              Prices and availability can change. Always confirm the final
              price on the retailer&apos;s website before purchasing.
            </p>
            <p>© {new Date().getFullYear()} PriceVichar. Made for smarter shopping in India.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
