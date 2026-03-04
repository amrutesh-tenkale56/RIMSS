import {
  fetchCartApi,
  addItemToCartApi,
  addMultipleItemsToCartApi,
  clearCartApi,
} from "@/api";
import type { AddMultipleItemsRequest } from "@/lib";

export const fetchCart = () => {
  return fetchCartApi();
};

export const addItemToCart = (productId: string, quantity: number) => {
  return addItemToCartApi(productId, quantity);
};

export const addMultipleItemsToCart = (items: AddMultipleItemsRequest[]) => {
  return addMultipleItemsToCartApi(items);
};

export const clearCart = () => {
  return clearCartApi();
};
