import type { Product } from "./catalog";
export type Cart = Record<string, number>;
export type Order = {
  id: string;
  email: string;
  status: string;
  created: string;
  items: string;
  phone: string;
  total: number;
};
export type Review = { sku: string; rating: number; comment: string };
export type State = {
  user?: { email: string; name: string };
  admin: boolean;
  demo: boolean;
  orders: Order[];
  products: Product[];
  reviews: Review[];
  settings: Record<string, string>;
  customers: { name: string; email: string }[];
  coupons: { code: string; percent: number }[];
  enquiries: { name: string; email: string; message: string }[];
  subscribers: { email: string }[];
};
export const stages = [
  "Received",
  "Preparing",
  "Ready for pickup",
  "Collected",
];
export const money = (n: number) => "₹" + n.toLocaleString("en-IN");
export const title = (p: Product) => p.brand + " " + p.model;
export const stock = (p: Product) =>
  !p.stock
    ? "Unavailable"
    : p.stock < 4
      ? "Only " + p.stock + " left"
      : "In stock";
export const paths: Record<string, string> = {
  shop: "Shop",
  categories: "Categories",
  new: "New arrivals",
  offers: "Offers",
  compare: "Compare",
  contact: "Showroom",
  saved: "Wishlist",
  cart: "Cart",
  checkout: "Checkout",
  account: "Account",
  admin: "Management",
  brands: "Brands",
  faq: "FAQs",
  about: "About",
  shipping: "Shipping",
  privacy: "Privacy",
  returns: "Returns",
  terms: "Terms",
};
export const route = (page: string, x: Record<string, string> = {}) =>
  page === "home" ? "/" : "/?" + new URLSearchParams({ page, ...x });
export const product = (p: Product) => route("product", { sku: p.sku });
