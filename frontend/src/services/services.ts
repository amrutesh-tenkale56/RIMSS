import axios from "axios";
import type { Product, Cart } from "@/lib";

const API_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:3001";
const userId = "user-123"; // Example user ID; replace with actual user context as needed

export const fetchApiHealth = async (): Promise<string> => {
  const response = await axios.get<string>(API_URL);
  return response.data;
};

export const fetchProductList = async (
  page: number = 1,
  pageSize: number = 10,
  searchParam: string = "",
): Promise<{
  products: Product[];
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}> => {
  const response = await axios.get<{
    products: Product[];
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  }>(`${API_URL}/api/products`, {
    headers: { "x-user-id": userId },
    params: { page, pageSize, searchParam },
  });
  return response.data;
};

export const fetchProductById = async (productId: string): Promise<Product> => {
  const response = await axios.get<Product>(
    `${API_URL}/api/products/${productId}`,
    {
      headers: { userId },
    },
  );
  return response.data;
};

export const createPaymentIntent = async (): Promise<{
  clientSecret: string;
}> => {
  const response = await axios.post<{ clientSecret: string }>(
    `${API_URL}/api/payments/create-intent`,
    { userId },
  );
  return response.data;
};

export const calculateCartTotal = async (
  items: { productId: string; quantity: number }[],
): Promise<{ total: number }> => {
  const response = await axios.post<{ total: number }>(
    `${API_URL}/api/cart/price`,
    { items },
  );
  return response.data;
};

export const fetchCart = async (): Promise<Cart> => {
  const response = await axios.get<Cart>(`${API_URL}/api/cart`, {
    headers: { "x-user-id": userId },
  });
  return response.data;
};

export const addItemToCart = async (
  productId: string,
  quantity: number,
): Promise<{
  item: { productId: string; quantity: number };
  totals: { total: number };
}> => {
  const response = await axios.post<{
    item: { productId: string; quantity: number };
    totals: { total: number };
  }>(`${API_URL}/api/cart/add`, {
    userId,
    productId: productId,
    quantity: quantity,
  });
  return response.data;
};

export const addMultipleItemsToCart = async (
  items: { productId: string; quantity: number }[],
): Promise<{
  items: { productId: string; quantity: number }[];
  totals: { total: number };
}> => {
  const response = await axios.post<{
    items: { productId: string; quantity: number }[];
    totals: { total: number };
  }>(`${API_URL}/api/cart/add-multiple`, { items, userId });
  return response.data;
};

export const clearCart = async (): Promise<{ success: boolean }> => {
  const response = await axios.post<{ success: boolean }>(
    `${API_URL}/api/cart/clear`,
    { userId },
  );
  return response.data;
};
