import { site } from "../lib/site";
export default function robots() {
  return {
    rules: {
      userAgent: "*",
      disallow: ["/cart", "/checkout", "/wishlist", "/api/"],
    },
    sitemap: new URL("/sitemap.xml", site).href,
  };
}
