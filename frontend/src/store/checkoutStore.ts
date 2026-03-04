import { type StateCreator } from "zustand";
import { type CheckoutState } from "./types";

// Initial state for product list
export const checkoutInitialState: Pick<CheckoutState, "orderId"> = {
  orderId: null,
};

// Actions for checkout
export const checkoutActions: StateCreator<
  CheckoutState,
  [],
  [],
  CheckoutState
> = (set) => ({
  orderId: checkoutInitialState.orderId,
  setOrderId: (orderId: string | null) =>
    set((state) => ({
      ...state,
      orderId,
    })),
});
