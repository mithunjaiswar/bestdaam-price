# PriceVichar decisions

Updated: 2026-12-19

- Product prices are recorded catalog offers. The site must not label them current, live, or verified unless offer-level provenance and check time support that claim.
- Missing retailer images degrade to a branded placeholder, so a blocked or removed image does not expose broken-image UI.
- Long catalog pages reveal 24 items at a time to reduce initial page height and DOM work while keeping the full catalog reachable.
- Product structured data omits stock availability because the catalog does not verify inventory.
- Retailer page scraping and access-control bypasses are out of scope. Use approved feeds/APIs or a documented reviewed import.
- Recommendation specifications and affiliate destinations remain visible in the expandable detail panel and full product page.
