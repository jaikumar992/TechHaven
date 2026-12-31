import type { Product } from "./catalog";
export type State = {
  products: Product[];
  demo: boolean;
  settings: Record<string, string>;
};
export const money = (n: number) => "₹" + n.toLocaleString("en-IN");
export const title = (p: Product) => p.brand + " " + p.model;
export const stock = (p: Product) =>
  !p.stock
    ? "Unavailable"
    : p.stock < 4
      ? "Only " + p.stock + " left"
      : "In stock";
export const paths: Record<string, string> = {
  home: "Home",
  shop: "Product catalog",
  categories: "Categories",
  brands: "Brands",
  offers: "Offers",
  discover: "Product discovery",
  contact: "Showroom information",
};
export const route = (page: string, x: Record<string, string> = {}) =>
  page === "home" ? "/" : "/?" + new URLSearchParams({ page, ...x });
export const product = (p: Product) => route("discover", { sku: p.sku });
