import axios from "axios";
import { type Product } from "@/lib";
import { API_URL, userId } from "../types/constants";
import { type ProductListResponse } from "@/lib";

export const fetchProductListApi = async (
  page: number = 1,
  pageSize: number = 10,
  searchParam: string = "",
): Promise<ProductListResponse> => {
  const { data } = await axios.get<ProductListResponse>(
    `${API_URL}/api/products?page=${page}&pageSize=${pageSize}&${searchParam}`,
    {
      headers: { "x-user-id": userId },
    },
  );
  return data;
};

export const fetchProductByIdApi = async (
  productId: string,
): Promise<Product> => {
  const { data } = await axios.get<Product>(
    `${API_URL}/api/products/${productId}`,
    {
      headers: { "x-user-id": userId },
    },
  );
  return data;
};
