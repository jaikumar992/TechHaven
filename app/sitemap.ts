import { site } from "../lib/site";
import { products, path, nav } from "../lib/catalog";
export default function sitemap() {
  return [...Object.keys(nav), ...products.map(path)].map((p) => ({
    url: new URL(p, site).href,
  }));
}
