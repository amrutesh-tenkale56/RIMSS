import { type StateCreator } from "zustand";
import { type CartState } from "./types";

// Initial state for cart
export const cartInitialState: Pick<
  CartState,
  "items" | "totalQuantity" | "totalPrice"
> = {
  items: [],
  totalQuantity: 0,
  totalPrice: 0,
};

// Actions for cart
export const cartActions: StateCreator<CartState, [], [], CartState> = (
  set,
  get,
) => ({
  ...cartInitialState,
  setCart: (items) => {
    const totalQuantity = items.reduce(
      (acc, item) => acc + (item.selectedQuantity || 0),
      0,
    );
    const totalPrice = items.reduce(
      (acc, item) =>
        acc +
        (item.selectedQuantity || 0) *
          item.price *
          (1 - (item.discountPercent ?? 0) / 100),
      0,
    );
    set({ items, totalQuantity, totalPrice });
  },
  updateQty: (id, qty) => {
    const items = get().items.map((item) =>
      item.id === id ? { ...item, selectedQuantity: qty } : item,
    );
    get().setCart(items);
  },
  removeItem: (id) => {
    const items = get().items.filter((item) => item.id !== id);
    get().setCart(items);
  },
  clearCart: () => set({ items: [], totalQuantity: 0, totalPrice: 0 }),
});
