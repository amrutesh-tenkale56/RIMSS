import axios from "axios";
import {
  fetchApiHealthApi,
  fetchCartApi,
  addItemToCartApi,
  addMultipleItemsToCartApi,
  clearCartApi,
  createPaymentIntentApi,
  placeOrderApi,
  createOrderApi,
  fetchProductListApi,
  fetchProductByIdApi,
} from "@/api";
import { API_URL, userId } from "@/api/types/constants";

jest.mock("axios");

const mockedAxios = axios as jest.Mocked<typeof axios>;

describe("api wrappers", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("fetchApiHealthApi requests API root", async () => {
    mockedAxios.get.mockResolvedValueOnce({ data: "ok" } as never);

    const result = await fetchApiHealthApi();

    expect(mockedAxios.get).toHaveBeenCalledWith(API_URL);
    expect(result).toBe("ok");
  });

  it("fetchCartApi sends user header", async () => {
    const payload = { items: [], totalQuantity: 0, totalPrice: 0 };
    mockedAxios.get.mockResolvedValueOnce({ data: payload } as never);

    const result = await fetchCartApi();

    expect(mockedAxios.get).toHaveBeenCalledWith(`${API_URL}/api/cart`, {
      headers: { "x-user-id": userId },
    });
    expect(result).toEqual(payload);
  });

  it("cart mutation APIs post expected body", async () => {
    mockedAxios.post
      .mockResolvedValueOnce({ data: { item: { productId: "p1", quantity: 2 } } } as never)
      .mockResolvedValueOnce({ data: { items: [{ productId: "p1", quantity: 1 }] } } as never)
      .mockResolvedValueOnce({ data: { success: true } } as never);

    await addItemToCartApi("p1", 2);
    await addMultipleItemsToCartApi([{ productId: "p1", quantity: 1 }]);
    await clearCartApi();

    expect(mockedAxios.post).toHaveBeenNthCalledWith(
      1,
      `${API_URL}/api/cart/add`,
      { userId, productId: "p1", quantity: 2 },
    );
    expect(mockedAxios.post).toHaveBeenNthCalledWith(
      2,
      `${API_URL}/api/cart/add-multiple`,
      { items: [{ productId: "p1", quantity: 1 }], userId },
    );
    expect(mockedAxios.post).toHaveBeenNthCalledWith(
      3,
      `${API_URL}/api/cart/clear`,
      { userId },
    );
  });

  it("checkout APIs post expected payload", async () => {
    mockedAxios.post
      .mockResolvedValueOnce({ data: { clientSecret: "cs_1" } } as never)
      .mockResolvedValueOnce({ data: { message: "ok", orderId: "o1", paymentStatus: "paid" } } as never)
      .mockResolvedValueOnce({ data: { message: "created", orderId: "o2", paymentStatus: "pending" } } as never);

    await createPaymentIntentApi();
    await placeOrderApi("o1", "paid");
    await createOrderApi();

    expect(mockedAxios.post).toHaveBeenNthCalledWith(
      1,
      `${API_URL}/api/payments/create-intent`,
      { userId },
    );
    expect(mockedAxios.post).toHaveBeenNthCalledWith(
      2,
      `${API_URL}/api/orders/update-payment-status`,
      { userId, orderId: "o1", paymentStatus: "paid" },
    );
    expect(mockedAxios.post).toHaveBeenNthCalledWith(
      3,
      `${API_URL}/api/orders/create`,
      { userId },
    );
  });

  it("product APIs compose URL and headers", async () => {
    mockedAxios.get
      .mockResolvedValueOnce({
        data: { products: [], page: 2, pageSize: 20, total: 0, totalPages: 0 },
      } as never)
      .mockResolvedValueOnce({ data: { id: "p1" } } as never);

    await fetchProductListApi(2, 20, "q=shirt&category=tops");
    await fetchProductByIdApi("p1");

    expect(mockedAxios.get).toHaveBeenNthCalledWith(
      1,
      `${API_URL}/api/products?page=2&pageSize=20&q=shirt&category=tops`,
      { headers: { "x-user-id": userId } },
    );
    expect(mockedAxios.get).toHaveBeenNthCalledWith(
      2,
      `${API_URL}/api/products/p1`,
      { headers: { "x-user-id": userId } },
    );
  });

  it("fetchProductListApi uses defaults", async () => {
    mockedAxios.get.mockResolvedValueOnce({
      data: { products: [], page: 1, pageSize: 10, total: 0, totalPages: 0 },
    } as never);

    await fetchProductListApi();

    expect(mockedAxios.get).toHaveBeenCalledWith(
      `${API_URL}/api/products?page=1&pageSize=10&`,
      { headers: { "x-user-id": userId } },
    );
  });
});
