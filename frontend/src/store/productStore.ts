import { type StateCreator } from "zustand";
import { type ProductState } from "./types";

// Initial state for product
export const productInitialState: Pick<ProductState, "product"> = {
  product: null,
};

// Actions for product
export const productActions: StateCreator<
  ProductState,
  [],
  [],
  ProductState
> = (set) => ({
  product: productInitialState.product,
  setProduct: (product) => set({ product }),
});
