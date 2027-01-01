# Shilpo Kotha — storefront preview
This release repairs the existing React/Vite storefront and restores its original six homepage slides from Git history. The Express/MongoDB source remains in `src/server` for future work but is not deployed by the frontend Vercel configuration.

## Run locally
```bash
npm ci
npm run dev
npm run build
npm test
npm run preview
```

## Storefront behavior
- Existing slides, banners, category artwork, product photos and editorial photos are served from `public/`.
- Product and collection preview data is in `src/store/catalog.js`, sourced from the original product showcase. Only eight products have original nonzero prices; placeholders are marked Price on request. Other collections intentionally show their original artwork without inventing inventory.
- Search, category browsing, sorting, product details and zoom, quick view, cart, wishlist, compare, checkout preview, locally saved order reference, blog and support pages are browser-local. There is no real checkout, payment, login, registration, order transmission, or customer-data storage.
- Cart, wishlist, comparison and latest preview order keys use the prefix `shilpokotha.preview.`. They can be cleared via site data/browser settings.
- Vercel is configured for a static SPA with deep-link support. The existing admin/backend UI code remains in Git history and source, but admin routes are disabled in the public preview.
- SEO metadata, canonical URLs, robots.txt and sitemap.xml are included. The sitemap's production URL is the existing site domain and must be updated if the domain changes.

## Before enabling live commerce
1. Verify category/product data, prices, sizes, stock, imagery and business contact information.
2. Secure the existing API (authorization and ownership checks for every protected route, server-side product/price verification, safe image storage, rate limits, validation and secure credentials) before deploying it.
3. Configure and test MongoDB/authentication, order creation, shipping and confirmed payment methods using environment variables; never commit secrets.
4. Finalize actual delivery, return, support, privacy and store terms. Replace preview messaging only after checkout and account flows are tested.
