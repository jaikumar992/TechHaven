import { create } from "zustand";
import type { State } from "../lib/shared";
type Shop = {
  data?: State;
  drawer: string;
  failed: boolean;
  show: (drawer: string) => void;
  refresh: () => Promise<void>;
};
export const useShop = create<Shop>((set) => ({
  drawer: "",
  failed: false,
  show: (drawer) => set({ drawer }),
  refresh: async () => {
    try {
      const r = await fetch("/api/store", { cache: "no-store" });
      if (!r.ok) throw Error();
      set({ data: await r.json(), failed: false });
    } catch {
      set({ failed: true });
    }
  },
}));
