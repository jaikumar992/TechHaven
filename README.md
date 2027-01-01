# TechHaven

Next.js App Router, React, TypeScript, Tailwind, Motion, Lenis, GSAP and Prisma. Requires Node 24.x. Run commands at repository root.

## Local development

Run `npm ci` then `npm run dev`. Open http://127.0.0.1:3000. Windows users can also use Start.bat on a clean checkout. Stop the dev server before production testing. Run `npm run typecheck`, `npm run build`, then `npm start`. Run `node tests/smoke.mjs` from another terminal with the server running.

No credentials required to preview. With no database, local dev submissions are temporary and disappear on restart. Production and Vercel return 503 until storage is configured. No email is sent.

## Vercel

Use the existing GitHub integration with main, root directory ./, Next.js preset, Node 24.x, npm ci, npm run build and default output. Remove any stale custom output override. Keep existing secrets private. Check the deployment commit and build logs. Set SITE_URL to your canonical HTTPS origin or allow the Vercel production hostname fallback. Set public showroom fields and full HTTPS social URLs from .env.example before building. Redeploy after configuration changes.

For forms, connect PostgreSQL with DATABASE_URL or POSTGRES_URL in Vercel. Use separate preview and production databases. Back up and inspect existing schemas first. Run 001.sql, 002.sql and 003.sql in order in the database SQL editor. These scripts create missing tables and indexes only. They do not sync incompatible schemas or update inventory. Builds generate the Prisma client and never run migrations. Test the forms and verify rows in enquiries and subscribers. For local testing copy .env.example to .env.local.

## Scope

Edit lib/catalog.ts for categories, models, demo prices, offers, ratings, availability, banners and category ordering. Artwork lives in public. This version reads its catalog from code, independent of any legacy database inventory. Cart and wishlist use browser storage. Account, order and persistent basket tables are reserved for later integrations. Checkout only reviews items and opens an enquiry. No payment, authentication, admin console or order submission. Verify all marketing claims, model specs, stock, product and showroom artwork, privacy and terms with the client before launch. Add abuse controls and email delivery before public campaigns.

GET /api/products, /api/categories, /api/brands and /api/search?q=audio return JSON arrays. POST JSON to /api/newsletter with email or /api/enquiries with name, email, message and optional phone and subject. Success returns 201 with a local flag. Failures return an error field and 4xx or 503. Keep secrets out of NEXT_PUBLIC variables.
