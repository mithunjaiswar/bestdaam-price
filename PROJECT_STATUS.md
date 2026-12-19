# PriceVichar project status

Last reviewed: 2026-12-19

## Current implementation

- Next.js storefront builds 1,460 static pages for 1,415 products, 15 categories, guides, deals, recommendations, and policy pages.
- Homepage search supports category, store, budget, sort, URL restoration, and saved products.
- The recommendation catalog uses expandable product details.
- Catalog validation, search validation, and client catalog validation pass.
- Amazon link builder returns clean tagged product URLs, rejects non-Amazon hosts and credential-bearing URLs, and confines short-link redirects to HTTPS Amazon India hosts.
- Product cards use progressive loading; image failures show a branded fallback; catalog offers are labeled as recorded data.
- Product JSON-LD no longer asserts stock availability without evidence.
- Amazon short-link resolution follows only bounded HTTPS redirects that stay on approved Amazon India hosts.

## Known limitations

- Catalog price offers currently have no per-offer `checkedAt` timestamp or source field. The UI says when check time is not recorded; do not describe these as live or freshly verified prices.
- Retailer image requests and the public production domain could not be reached from this environment, so public-site images and production behavior remain unverified. Local fallback behavior is implemented.
- Live product request, analytics, affiliate redirects, and scheduled catalog refresh integrations need checks against their authorized production credentials/accounts.
- Expanded product coverage and freshness still depend on permitted merchant/affiliate data sources. Do not scrape retailer pages or bypass access controls.
- The scraper repository now has a local opt-in guard for Flipkart browser collection. GitHub workflows read the `FLIPKART_SOURCE_AUTHORIZED` repository variable; keep it unset/false until source and method permission are established. With it off, customer product requests remain queued for review and the Amazon official API refresh can run separately.

## Last verification

- `npm test`: catalog, search, and client catalog validators pass.
- Scraper unit tests: 7 passed, including the default-off source gate and the no-browser daily refresh branch.
- Production build: Next.js compiled and generated all 1,460 pages.
- Local browser checks passed on 17 routes and 5 mobile routes: no horizontal overflow or page errors; catalog pagination and recommendation expansion worked. Image failure fallback rendered as expected when remote assets were blocked.
- Screenshots are in `review-artifacts/`. Production-site and remote-image delivery remain unverified because this environment cannot reach the public hosts.
