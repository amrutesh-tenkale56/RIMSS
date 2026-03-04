import axios from "axios";
import { API_URL, userId } from "../types/constants";
import type {
  AddItemResponse,
  AddMultipleItemsRequest,
  AddMultipleItemsResponse,
  CartResponse,
  ClearCartResponse,
} from "@/lib";

const CART_API_BASE = `${API_URL}/api/cart`;

export const fetchCartApi = async (): Promise<CartResponse> => {
  const { data } = await axios.get<CartResponse>(`${CART_API_BASE}`, {
    headers: { "x-user-id": userId },
  });
  return data;
};

export const addItemToCartApi = async (
  productId: string,
  quantity: number,
): Promise<AddItemResponse> => {
  const { data } = await axios.post<AddItemResponse>(`${CART_API_BASE}/add`, {
    userId,
    productId: productId,
    quantity: quantity,
  });
  return data;
};

export const addMultipleItemsToCartApi = async (
  items: AddMultipleItemsRequest[],
): Promise<AddMultipleItemsResponse> => {
  const { data } = await axios.post<AddMultipleItemsResponse>(
    `${CART_API_BASE}/add-multiple`,
    { items, userId },
  );
  return data;
};

export const clearCartApi = async (): Promise<ClearCartResponse> => {
  const { data } = await axios.post<ClearCartResponse>(
    `${CART_API_BASE}/clear`,
    { userId },
  );
  return data;
};
