import { products } from "../lib/db";
import { product, paths, route } from "../lib/shared";
export const dynamic = "force-dynamic";
export default async function sitemap() {
  const base = process.env.SITE_URL;
  if (!base) return [];
  return [
    ...Object.keys(paths).map((k) => route(k)),
    ...(await products()).map(product),
  ].map((p) => ({ url: new URL(p, base).href }));
}
