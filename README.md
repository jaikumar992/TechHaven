# TechHaven 2027

A standalone Next.js App Router storefront and showroom pickup system. Start with test data. The included 11 electronics products, photos, prices and inventory are illustrative. The owner must supply and approve actual business details, merchandising, product photography, offers and policies before public use.

## Quick start on Windows

1. Install Node.js 24 LTS with npm. Extract the entire ZIP to a local folder.
2. Double-click Start.bat. Internet is required to download packages the first time. The launcher runs npm ci and opens the development server. Keep the window open.
3. Browse to http://127.0.0.1:3000 or use the URL printed in the terminal.
4. Alternatively open the extracted folder in VS Code and run the following commands.

    npm install
    npm run dev

Use npm.cmd instead of npm if PowerShell blocks npm.ps1. To change the development port run npm run dev -- -p 3100. Stop with Ctrl+C. To run production locally, stop development and run npm run build and then npm start. Use npm run typecheck to check TypeScript.

## Account and staff walkthrough

No environment variables are required for a temporary local demo. Without a database, Node 24 uses SQLite in memory and a temporary session secret. All server-side demo changes can disappear on restart or hot reload. Browser wishlist, comparison, recently viewed, theme and cart persist independently. No orders or customer data are written to project files.

For a quick private local staff login, double-click Setup-Admin.bat before Start.bat. It creates .env.local only if missing and displays newly generated credentials. Save them privately and restart the server. Never use these demo credentials for deployment. For manual configuration follow the next paragraph.

To test staff access, copy .env.example to .env.local before launching. Set ADMIN_EMAIL and ADMIN_PASSWORD to a dedicated staff email and a long random password of your choice. Uncomment the lines you use. Never use a real customer's email as the staff login. Restart after changing settings.

- Sign in via Management in the footer with the configured credentials. No default staff account is shipped. Edit the showroom address, hours, contact, header notice, coupons and product fields. Open an order row to manage its status.
- In another browser profile, register a customer with a distinct test email and password of at least ten characters. Add products, adjust quantities, check out and select Review order, then Place demo order. Buy now checks out one item separately. Pay at showroom collection is the sole payment method.
- Account shows history and pickup progress. After staff mark an order Collected, its customer can submit or update one review per purchased product. Dashboard values are the totals of collected orders by original order date, not reconciled payment records.
- Newsletter signups and enquiries appear in Customers and Showroom. No emails are sent. The report export contains order IDs, dates, statuses and totals.

## PostgreSQL and Vercel

1. Create a separate Neon PostgreSQL database for each environment. For a fresh demo database run 001.sql then 002.sql once using the SQL editor. For an existing database from the previous TechHaven version, back up first and run only 002.sql. Preserve the existing tables. 001.sql includes demo inserts. For an empty live catalog, run just its CREATE TABLE statements and load verified records yourself. Source product rows need complete non-null fields and local image filenames. The featured audio creative expects TH-101.
2. Add the pooled connection string with SSL as DATABASE_URL. POSTGRES_URL is accepted as a fallback. The application uses Prisma with the PostgreSQL driver adapter. SQL scripts own the schema, including constraints. Do not run prisma db push against an existing business database. npm install generates Prisma Client.
3. Set AUTH_SECRET to a private random value. Generate it with the following command.

    node -e "console.log(require('node:crypto').randomBytes(32).toString('base64url'))"

4. Set AUTH_URL to the exact HTTPS deployment origin and SITE_URL to the public canonical origin. Configure ADMIN_EMAIL and ADMIN_PASSWORD server-side. Keep all secrets out of Git and client variables. Do not share production admin credentials with previews.
5. Push only the project contents to a private repository when authorized. Import that repository in Vercel with the package.json folder as root. Select Next.js and Node 24. Use npm install and npm run build with default output. Set the environment variables before deployment. Frontend and API handlers deploy together. No Express server or static export is required.
6. On a private staging deployment verify /api/products, /api/store, registration, pickup stock decrement, account history, staff access, contact persistence and sign-out. Validate the sitemap after SITE_URL is configured. Without a database Vercel cannot save data. Do not expose a preview as a live store.

## Project map

- app/page.tsx, layout.tsx, tailwind.css, robots.ts and sitemap.ts provide the server entry, Geist and Manrope fonts, design tokens, responsive layouts and indexing configuration.
- components/Store.tsx, Home.tsx and Scroll.tsx implement navigation, search, filters, catalog routing, storytelling, GSAP, ScrollTrigger and Lenis. Motion handles overlays and transitions. The button and drawer use shadcn-style CVA and Radix primitives. components/state.ts holds Zustand state.
- Products.tsx, Commerce.tsx, Admin.tsx and Info.tsx contain product, account, shopping, staff, policy and enquiry interfaces.
- lib/auth.ts, db.ts and shared.ts handle credentials, storage, transactions and common types. app/api supplies the original GET products and POST enquiries endpoints plus Auth.js and store handlers. POST /api/store validates operations and checks the server session for protected actions. No separate services are required locally.
- public contains the original Unsplash sample photos, WebP derivatives and an AI-generated headphone illustration for Studio One. Original photo URLs use https://images.unsplash.com/photo- followed by each original JPG filename without the extension.
- prisma/schema.prisma maps commerce records. package.json and package-lock.json contain dependency versions. Auth.js uses the v5 beta credentials provider. No GLTF assets, product uploads, shipping integration, product variants, EMI terms or payment provider were supplied.

## Before a public launch

Use approved catalog assets and replace sample policies in components/Info.tsx. Merchandising sections use catalog order, not computed sales rankings. Align the hero and story with the featured product. Review private data handling, cookie policy, backups, throttling, account recovery, email verification and staff access controls. Test order concurrency, price changes, webhook requirements and cancellation handling for your own business. No online gateway, card collection, refund processing or delivery commitments are included. The dashboard supports editing existing inventory. New products are loaded through PostgreSQL. See QA.md for actual checks and limitations.
