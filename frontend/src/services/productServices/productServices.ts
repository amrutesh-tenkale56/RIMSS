import { fetchProductByIdApi, fetchProductListApi } from "@/api";

export const fetchProductList = (
  page: number = 1,
  pageSize: number = 10,
  searchParam: string = "",
) => {
  return fetchProductListApi(page, pageSize, searchParam);
};

export const fetchProductById = (productId: string) => {
  return fetchProductByIdApi(productId);
};
