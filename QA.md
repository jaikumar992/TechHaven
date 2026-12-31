# TechHaven 2027 verification

## Local checks

- Node.js 24 on Linux. A separate clean copy installed with npm install and generated Prisma Client. The development server responded to the home page, product listing and store state requests with HTTP 200 and a valid enquiry with HTTP 201.
- Run node tests/smoke.mjs in a second terminal while the local demo is running at 127.0.0.1:3000. This creates a single test enquiry and checks that anonymous callers cannot place orders or change settings.
- Headless Chromium loaded the homepage at widths 320, 375, 390, 430, 768, 1024, 1440 and 1920. Document widths matched viewport widths. This is an overflow check, not a full device compatibility test.
- Customer path tested in a local production build using temporary demo data. Opened a product, selected wishlist and comparison, added to bag, registered a customer, submitted pickup checkout, opened order history and signed out. Staff then logged in and used the status selector on the order.
- The Windows launchers, a live Neon connection, remote authentication redirects and Vercel infrastructure were not tested. No public deployment was made.

## Release checklist

- Validate sample replacement, responsive layouts, translations, accessibility with keyboard and a screen reader, email reliability and production telemetry.
- Validate concurrency against a staging database. In particular, check simultaneous reservations of the last item, resubmitted checkout, customer isolation and sold-out inventory.
- Confirm pickup address, prices, cancellation rules and actual collection process with the owner. The release is a client preview. Order totals and manual status fields are not accounting records.
- Gallery thumbnails and swipe are available for Studio One. The remaining items have single photos. Models with no documented variants, video, EMI offers or shipping terms do not display those controls.
- The code uses the existing six product categories. Categories with no inventory such as Gaming are omitted.
- The project uses hand-written React components with Radix Dialog, CVA and Tailwind. It does not include a full shadcn registry, Three.js assets or a Vercel Blob integration.

## Performance

Final local production build passed including TypeScript. Chromium also checked staff dashboard tabs, product search, catalog, categories, new arrivals, offers, comparison, wishlist, brands, FAQ, showroom and policy routes. Staff status persisted as Collected for the test order.

One mobile Lighthouse lab run on the local production homepage returned performance 80, accessibility 100 and SEO 100. First contentful paint was 0.8 s, largest contentful paint 2.8 s, cumulative layout shift 0 and total blocking time 600 ms. The requested performance and LCP thresholds were missed. Interaction to Next Paint was not measured. Total blocking time is a separate lab metric. Results depend on the test host and are not real-user field measurements.
