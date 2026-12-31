import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Cart, State } from "../lib/shared";
import type { Product } from "../lib/catalog";
type List = "saved" | "compare" | "recent";
type Shop = {
  data?: State;
  cart: Cart;
  saved: string[];
  compare: string[];
  recent: string[];
  drawer: string;
  toast: string;
  busy: boolean;
  failed: boolean;
  show: (drawer: string) => void;
  notify: (s: string) => void;
  toggle: (key: List, id: string) => void;
  qty: (p: Product, n: number) => void;
  refresh: () => Promise<void>;
  send: (body: object, success?: string) => Promise<any>;
};
let timer: ReturnType<typeof setTimeout>;
export const useShop = create<Shop>()(
  persist(
    (set, get) => ({
      cart: {},
      saved: [],
      compare: [],
      recent: [],
      drawer: "",
      toast: "",
      busy: false,
      failed: false,
      show: (drawer) => set({ drawer }),
      notify: (toast) => {
        clearTimeout(timer);
        set({ toast });
        timer = setTimeout(() => set({ toast: "" }), 3000);
      },
      toggle: (key, id) => {
        const list = get()[key],
          has = list.includes(id);
        if (key === "compare" && !has && list.length >= 4)
          return get().notify("Compare up to four products");
        set({
          [key]:
            key === "recent"
              ? [id, ...list.filter((x) => x !== id)].slice(0, 6)
              : has
                ? list.filter((x) => x !== id)
                : [...list, id],
        });
        if (key !== "recent")
          get().notify(
            has
              ? "Removed"
              : key === "compare"
                ? "Added to comparison"
                : "Saved to wishlist",
          );
      },
      qty: (p, n) => {
        const cart = { ...get().cart };
        if (n > Math.min(99, p.stock))
          return get().notify("Quantity exceeds available stock");
        if (n <= 0) delete cart[p.sku];
        else cart[p.sku] = n;
        set({ cart });
      },
      refresh: async () => {
        try {
          const r = await fetch("/api/store", { cache: "no-store" });
          if (!r.ok) throw Error();
          set({ data: await r.json(), failed: false });
        } catch {
          set({ failed: true });
        }
      },
      send: async (body, success) => {
        if (get().busy) return;
        set({ busy: true });
        try {
          const r = await fetch("/api/store", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body),
          });
          const result = await r.json();
          if (!r.ok) {
            get().notify(result.error);
            return;
          }
          if (success) get().notify(success);
          await get().refresh();
          return result;
        } catch {
          get().notify(
            "Check your connection and order history before retrying.",
          );
        } finally {
          set({ busy: false });
        }
      },
    }),
    {
      name: "haven-v2",
      skipHydration: true,
      partialize: ({ cart, saved, compare, recent }) => ({
        cart,
        saved,
        compare,
        recent,
      }),
    },
  ),
);
