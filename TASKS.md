# PriceVichar task tracker

Updated: 2026-12-19

## Completed in this review

- [x] Limit initial category, deals, trending, and guide grids to 24 cards and add a “Show 24 more” control.
- [x] Replace broken product image icons and alt-text spill with a branded fallback.
- [x] Label catalog prices as recorded offers and expose check timestamps when the lowest offer has one.
- [x] Remove unsupported `InStock` from product structured data.
- [x] Fit the four recommendation cards into a four-column wide-screen grid, retaining two columns on smaller screens.
- [x] Add a default-off source authorization gate to the catalog automation and prevent the customer request workflow from retrying blocked retailer access.
- [x] Restrict Amazon short-link resolution to HTTPS redirects that stay on approved Amazon India domains, with a bounded redirect count and timeout.
- [x] Clarify About, home, product metadata, and shared-price copy to avoid implying live price verification.
- [x] Run catalog/search/client validators and production build.
- [x] Check Amazon link builder direct URLs and rejection paths.
- [x] Inspect the built app at desktop and mobile widths, catch and fix the mobile recommendation CTA clipping, and verify key interactions.

## Remaining work and blockers

- [ ] Add source and checked-at provenance to each offer through an authorized feed/API or reviewed manual import; live freshness cannot be truthfully shown without it.
- [ ] Verify the product request form, analytics destination, affiliate redirects, and scheduled refresh using their authorized live accounts/credentials.
- [ ] Enable Flipkart browser refresh only after source permission and collection terms are confirmed; while disabled, new product requests remain queued.
- [ ] Verify retailer image delivery and production routes in the public environment; outbound access to the production domain and image hosts was unavailable in this review environment.
- [ ] Add correction intake and a reviewed queue before publishing user-submitted price changes.
- [ ] Measure search relevance and price-error rates on a reviewed sample before expanding matching or claiming best-price coverage.
