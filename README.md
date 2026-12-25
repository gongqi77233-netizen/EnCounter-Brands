# EnCounter-Brands
## Website

Use Node 24 and Python 3. Run `npm ci`, `npm run build`, then `npm start`. Open http://localhost:3000/ and serve the contents of dist at the site root. All seven pages use directory indexes. No application server or paid API is needed.

## Launch settings

Set SITE_URL to the public HTTPS origin and CONTACT_EMAIL to the public enquiry address before running npm run build. Upload the resulting dist contents to a static host. Without SITE_URL the sitemap uses localhost and public canonical and social image URLs are omitted. Without CONTACT_EMAIL the contact form opens an unaddressed draft. Visitors review and send drafts in their own email app.

## Images and logos

The carousel (boutique, atelier, flowers), service photos (consulting, distribution, retail) and About photo (perfume-shelves) are generated preview reconstructions. Replace their WebP files in assets with original photographs when available. The same files supply service listings and details. Review alt text when replacing photographs.

All 24 official logos and the layout reference are missing. Use the filenames in public/brands/Checklist.md for approved transparent SVG or PNG files. Rebuild after adding them. Missing marks are skipped. The single row pauses on hover and focus and becomes a static grid with reduced motion.

## Maintenance

Edit shared pages and metadata in build.ts, service data in services.ts and brand order in brands.ts. About loads its own CSS after the shared stylesheet. Keep edits in source and regenerate dist. Record only changes to these decisions for future revisions.

With Chromium installed, run npm test and node test-brands.mjs against the running server. Set CHROME for a custom executable or TEST_URL for a different local origin. The marquee test uses temporary images only in its browser session.
