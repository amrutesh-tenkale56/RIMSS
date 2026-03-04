import { type StateCreator } from "zustand";
import { type ProductSearchState } from "./types";
import { type Product } from "@/lib";

// Initial state for product search
export const productSearchInitialState: Pick<
  ProductSearchState,
  | "q"
  | "category"
  | "color"
  | "minPrice"
  | "maxPrice"
  | "discounted"
  | "items"
  | "loading"
> = {
  q: "",
  category: "All",
  color: "All",
  minPrice: "",
  maxPrice: "",
  discounted: false,
  items: [],
  loading: false,
};

// Actions for product search
export const productSearchActions: StateCreator<
  ProductSearchState,
  [],
  [],
  ProductSearchState
> = (set) => ({
  ...productSearchInitialState,
  setQ: (q: string) => set({ q }),
  setCategory: (category: string) => set({ category }),
  setColor: (color: string) => set({ color }),
  setMinPrice: (minPrice: string) => set({ minPrice }),
  setMaxPrice: (maxPrice: string) => set({ maxPrice }),
  setDiscounted: (discounted: boolean) => set({ discounted }),
  setItems: (items: Product[]) => set({ items }),
  setLoading: (loading: boolean) => set({ loading }),
});
