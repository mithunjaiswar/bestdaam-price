# PriceVichar — Chat Handoff & Complete Work Log

**Prepared:** 16 December 2026  
**Website:** [pricevichar.com](https://pricevichar.com/)  
**Repository:** `bestdaam-price`  
**Working branch:** `claude/india-price-comparison-zb7xou` (Vercel production branch)  
**Affiliate tracking tag:** `bestdaam0a-21`

## 1. Business goal

PriceVichar is a deals/product-discovery website. Visitors should be able to open a product from Instagram bio or a YouTube Short description, see the matching PriceVichar recommendation page directly, review the product details and social video links, and then continue to Amazon using the tracked affiliate link.

The recommendation area must be a horizontal slider on the homepage, while the complete product information belongs on the individual recommendation page—not as a large video block on the homepage.

## 2. Current recommendation UX

- Homepage: compact **Recommended by PriceVichar** slider.
- The slider card contains product image, category, brand, short description, three compact key-detail chips, a details link and the Amazon action.
- The slider has previous/next controls and horizontal scrolling on mobile.
- `/recommendations`: full recommendation list.
- `/recommendations/[ASIN]`: dedicated product page with full title, description, features, product specifications, product image, Amazon affiliate CTA and YouTube/Instagram links.
- A supplied promotional video is embedded only on the product detail page when the record has a `video` field.
- Amazon outbound links open in a new tab and include sponsored/nofollow handling.
- Affiliate disclosure remains visible on recommendation pages.

## 3. Products currently in the recommendation list

### 3.1 Kahula rechargeable lint remover

- ASIN: `B0CRKQ2116`
- Site page: [Open recommendation](https://pricevichar.com/recommendations/B0CRKQ2116)
- Amazon affiliate: [Check price on Amazon](https://www.amazon.in/dp/B0CRKQ2116?tag=bestdaam0a-21)
- Product: kahula Electric Fabric Shaver / Lint Remover with 3 speeds and digital display, Beige
- Short card details: **3 speeds · Digital/LED display · USB rechargeable**
- Full details recorded: electric fabric shaver, beige colour, 3 speed settings, digital/LED display, seller-listed 1200 mAh battery, USB charging, seller-listed 6-leaf stainless-steel blade, plastic handle, 1 set, manufacturer Kahula.
- YouTube Short: [Watch on YouTube](https://www.youtube.com/shorts/ZzmwxrWs_5s)
- Instagram Reel: [Watch on Instagram](https://www.instagram.com/reel/De9eWiyoysJ/)
- User supplied local video: `/Users/mithun/Downloads/Video Project 4.mp4`
- The user asked for YouTube/Instagram links for this product, so the local video is **not embedded** for this record.

### 3.2 Vaseline Cocoa Radiant Body Oil

- ASIN: `B0FQNVY42Q`
- Site page: [Open recommendation](https://pricevichar.com/recommendations/B0FQNVY42Q)
- Amazon affiliate: [Check price on Amazon](https://www.amazon.in/dp/B0FQNVY42Q?tag=bestdaam0a-21)
- Product: Vaseline Intensive Care Cocoa Radiant Body Oil with Cocoa Butter, 200 ml
- Short card details: **200 ml bottle · Cocoa butter · Non-greasy formula**
- Full details recorded: body oil, 200 ml, cocoa butter, seller-described non-greasy texture, flip-top bottle, 1 bottle; seller-listed dimensions 16.3 × 6.4 × 3.1 cm.
- Detail-page video: `/recommendations/vaseline-cocoa-radiant.mp4`
- Video poster: `/recommendations/vaseline-cocoa-radiant-poster.jpg`
- User supplied local video source: `/Users/mithun/Downloads/Video Project 2.mp4`
- Social links currently used: [PriceVichar YouTube](https://www.youtube.com/@pricevichar) · [PriceVichar Instagram](https://www.instagram.com/pricevichar/)

### 3.3 VEHTRI transparent makeup/toiletry bag

- ASIN: `B09YD8LLKF`
- Site page: [Open recommendation](https://pricevichar.com/recommendations/B09YD8LLKF)
- Amazon affiliate: [Check price on Amazon](https://www.amazon.in/dp/B09YD8LLKF?tag=bestdaam0a-21)
- Product: VEHTRI Transparent Makeup Organizer & Travel Toiletry Pouch, Small
- Short card details: **Small size · Transparent PVC · Zip closure + handle**
- Full details recorded: small size, seller-listed PVC, zipper closure, makeup/skincare/toiletry use, 80 g, listed dimensions 10 × 10 × 5 cm, 1 count, India, manufacturer VEHTRI.
- User supplied product video: `/Users/mithun/Downloads/Video Project 1.mp4`
- No video is embedded unless a detail-page `video` field is intentionally added; the card still shows the product details and social links.

### 3.4 19TH JULY JEWELS clip-on hoop earrings

- ASIN: `B0HFT1CZJH`
- Site page: [Open recommendation](https://pricevichar.com/recommendations/B0HFT1CZJH)
- Amazon affiliate: [Check price on Amazon](https://www.amazon.in/dp/B0HFT1CZJH?tag=bestdaam0a-21)
- Product: Non-piercing hoop earrings / spring clip-on ear cuff
- Short card details: **Non-piercing · Spring clip-on · Stainless steel**
- Full details recorded: stainless steel, hoop/clip-on ear cuff, daily wear, 5 g, listed dimensions 25 × 30 × 25 mm, India, manufacturer 19th July Jewels.
- Social links currently used: [PriceVichar YouTube](https://www.youtube.com/@pricevichar) · [PriceVichar Instagram](https://www.instagram.com/pricevichar/)

## 4. Amazon affiliate/API findings

- Amazon Product Advertising API credentials were checked and authentication worked.
- Catalog access/request eligibility is limited by Amazon’s current policy notice: from **11 November 2025**, PA API access requires **10 qualified sales in the preceding 30 days**; request limits can also be reduced under the efficiency guidelines.
- If PA API access is unavailable, Amazon still allows other linking tools such as SiteStripe. Access can be restored automatically after the required referring sales are generated.
- The website therefore uses canonical Amazon product links with the affiliate tag rather than depending on PA API product lookups for these recommendations.
- Never place PA API keys, secrets or tokens in this handoff file, source control or client-side code.

## 5. Amazon link-builder behavior

The affiliate link builder at [pricevichar.com/affiliate-link-builder](https://pricevichar.com/affiliate-link-builder) accepts Amazon product URLs, extracts the product ID/ASIN and creates a canonical India URL in this form:

`https://www.amazon.in/dp/ASIN?tag=bestdaam0a-21`

This removes unnecessary search/referral parameters while retaining the affiliate tag. Short `amzn.in` links are resolved before the canonical URL is created when the server can resolve the redirect.

## 6. Relevant implementation files

- `app/components/Recommendations.js` — collection slider, product detail layout, CTA tracking, social links and optional detail-page video.
- `app/components/Recommendations.module.css` — recommendation cards, compact chips, slider behavior, responsive layout.
- `data/recommendations.json` — product records, affiliate URLs, images, details, social links and optional video fields.
- `app/components/HomeClient.js` — homepage recommendation rail placement above Trending.
- `app/layout.js` — navigation label **Recommended by PriceVichar**.
- `app/recommendations/page.js` — recommendation collection page.
- `app/recommendations/[id]/page.js` — static detail-page routes and metadata.
- `app/sitemap.js` — recommendation URLs included in sitemap.
- `public/recommendations/vaseline-cocoa-radiant.mp4` — optimized detail-page video.
- `public/recommendations/vaseline-cocoa-radiant-poster.jpg` — video poster.
- `PROJECT-LOG.md` — project-level implementation history.

## 7. Important product-link rules

1. Keep each ASIN mapped to the exact product page.
2. Always append `?tag=bestdaam0a-21` to canonical Amazon URLs.
3. Preserve exact YouTube/Instagram post links when the user supplies them; do not replace them with a generic profile link.
4. Keep product videos on detail pages unless the user explicitly asks for a homepage video.
5. Product price, stock, variant, delivery and returns must be rechecked on Amazon before ordering.
6. Keep the Amazon Associate disclosure visible.

## 8. Verification status

- Recommendation routes are statically generated for all four ASINs.
- Homepage recommendation slider contains all four current picks.
- Lint-remover page was verified with the exact Amazon, YouTube and Instagram links.
- Latest earlier production link-fix commit: `3c80c4c` (`Link lint remover to its exact YouTube Short and Instagram Reel`).
- The compact-card change in the current working tree adds three short detail chips per product and reduces the card/image footprint while keeping the full details page unchanged.

## 9. Next maintenance checklist

- When adding a product, add one JSON object in `data/recommendations.json` with ASIN, canonical affiliate URL, image, full details, three `cardDetails`, and exact social links.
- If a supplied video should appear on the detail page, optimize it, place it under `public/recommendations/`, then add `video` and `videoPoster` fields.
- Run `npm run build` before deploying.
- After deployment, open the homepage, collection page and each new ASIN detail page; test the Amazon button and social links.
- Do not commit credentials or private API responses.
