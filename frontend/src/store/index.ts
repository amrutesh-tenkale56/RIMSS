import { create } from "zustand";
import { devtools } from "zustand/middleware";
import type {
  CartState,
  ProductListState,
  ProductSearchState,
  ProductState,
  ShippingAddressFormState,
  CheckoutState, // <-- Add this import
} from "./types";
import { cartInitialState, cartActions } from "./cartStore";
import {
  productListInitialState,
  productListActions,
} from "./productListStore";
import {
  productSearchInitialState,
  productSearchActions,
} from "./productSearchStore";
import { productInitialState, productActions } from "./productStore";
import {
  shippingAddressFormInitialState,
  shippingAddressFormActions,
} from "./shippingAddressFormStore";
import { checkoutInitialState, checkoutActions } from "./checkoutStore";

// Centralized store type
type StoreType = CartState &
  ProductListState &
  ProductSearchState &
  ProductState &
  ShippingAddressFormState &
  CheckoutState;

// Centralized store implementation
export const useCentralStore = create<StoreType>()(
  devtools((set, get, api) => ({
    // Cart state and actions
    ...cartInitialState,
    ...cartActions(set, get, api),

    // Product list state and actions
    ...productListInitialState,
    ...productListActions(set, get, api),

    // Product search state and actions
    ...productSearchInitialState,
    ...productSearchActions(set, get, api),

    // Product state and actions
    ...productInitialState,
    ...productActions(set, get, api),

    // Shipping address form state and actions
    ...shippingAddressFormInitialState,
    ...shippingAddressFormActions(set, get, api),

    // Checkout state and actions
    ...checkoutInitialState,
    ...checkoutActions(set, get, api),
  })),
);
