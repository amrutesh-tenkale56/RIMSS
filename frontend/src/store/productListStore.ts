import { type StateCreator } from "zustand";
import { type ProductListState } from "./types";

// Initial state for product list
export const productListInitialState: Pick<ProductListState, "products"> = {
  products: [],
};

// Actions for product list
export const productListActions: StateCreator<
  ProductListState,
  [],
  [],
  ProductListState
> = (set) => ({
  products: productListInitialState.products,
  setProducts: (products) => set({ products }),
});
