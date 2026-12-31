# TechHaven storefront

This branch exposes seven public views through the Next.js App Router. Navigation uses the page query parameter. The homepage is also available at the root.

| View | Local path |
| --- | --- |
| Homepage | / |
| Showroom information and enquiries | /?page=contact |
| Product catalog | /?page=shop |
| Categories | /?page=categories |
| Brands | /?page=brands |
| Offers | /?page=offers |
| Product discovery | /?page=discover |

Search and product details share Product Discovery. For example, use /?page=discover&q=pulse or /?page=discover&sku=TH-101. Category and brand links filter the catalog.

## Local preview

Use Node.js 24 and run npm install followed by npm run dev. On Windows you can also use Start.bat. Open http://127.0.0.1:3000 and leave the server running. Use npm run build and npm start to preview production. The sample catalog uses the existing SQL seed. Local demo enquiries disappear when the server restarts.

## Database

Keep previous database records intact. For a fresh PostgreSQL preview database run 001.sql and 002.sql. The previous schema is retained for compatibility. Set DATABASE_URL in .env.local and provide confirmed showroom information in the settings table under address, hours, contact and notice. SITE_URL supplies the canonical origin for the sitemap. Replace sample catalog data before launch. The public store and product endpoints are read-only. The only form submission is POST /api/enquiries. No checkout, accounts or staff dashboard are exposed.
