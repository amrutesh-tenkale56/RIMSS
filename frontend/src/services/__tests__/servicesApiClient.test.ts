import axios from "axios";
import {
  fetchApiHealth,
  fetchProductList,
  fetchProductById,
  createPaymentIntent,
  calculateCartTotal,
  fetchCart,
  addItemToCart,
  addMultipleItemsToCart,
  clearCart,
} from "@/services/services";

jest.mock("axios");

const mockedAxios = axios as jest.Mocked<typeof axios>;
const API_URL = "http://localhost:3001";

describe("services/services api client", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("fetches API health", async () => {
    mockedAxios.get.mockResolvedValueOnce({ data: "healthy" } as never);

    const result = await fetchApiHealth();

    expect(mockedAxios.get).toHaveBeenCalledWith(API_URL);
    expect(result).toBe("healthy");
  });

  it("fetches product list with params", async () => {
    mockedAxios.get.mockResolvedValueOnce({ data: { products: [] } } as never);

    await fetchProductList(2, 5, "q=shoe");

    expect(mockedAxios.get).toHaveBeenCalledWith(`${API_URL}/api/products`, {
      headers: { "x-user-id": "user-123" },
      params: { page: 2, pageSize: 5, searchParam: "q=shoe" },
    });
  });

  it("calls product/cart/order endpoints", async () => {
    mockedAxios.get
      .mockResolvedValueOnce({ data: { id: "p1" } } as never)
      .mockResolvedValueOnce({ data: { items: [] } } as never);
    mockedAxios.post
      .mockResolvedValueOnce({ data: { clientSecret: "cs" } } as never)
      .mockResolvedValueOnce({ data: { total: 100 } } as never)
      .mockResolvedValueOnce({ data: { item: { productId: "p1", quantity: 1 } } } as never)
      .mockResolvedValueOnce({ data: { items: [{ productId: "p1", quantity: 1 }] } } as never)
      .mockResolvedValueOnce({ data: { success: true } } as never);

    await fetchProductById("p1");
    await createPaymentIntent();
    await calculateCartTotal([{ productId: "p1", quantity: 1 }]);
    await fetchCart();
    await addItemToCart("p1", 1);
    await addMultipleItemsToCart([{ productId: "p1", quantity: 1 }]);
    await clearCart();

    expect(mockedAxios.get).toHaveBeenNthCalledWith(1, `${API_URL}/api/products/p1`, {
      headers: { userId: "user-123" },
    });
    expect(mockedAxios.post).toHaveBeenNthCalledWith(
      1,
      `${API_URL}/api/payments/create-intent`,
      { userId: "user-123" },
    );
    expect(mockedAxios.post).toHaveBeenNthCalledWith(2, `${API_URL}/api/cart/price`, {
      items: [{ productId: "p1", quantity: 1 }],
    });
    expect(mockedAxios.get).toHaveBeenNthCalledWith(2, `${API_URL}/api/cart`, {
      headers: { "x-user-id": "user-123" },
    });
    expect(mockedAxios.post).toHaveBeenNthCalledWith(3, `${API_URL}/api/cart/add`, {
      userId: "user-123",
      productId: "p1",
      quantity: 1,
    });
    expect(mockedAxios.post).toHaveBeenNthCalledWith(
      4,
      `${API_URL}/api/cart/add-multiple`,
      { items: [{ productId: "p1", quantity: 1 }], userId: "user-123" },
    );
    expect(mockedAxios.post).toHaveBeenNthCalledWith(5, `${API_URL}/api/cart/clear`, {
      userId: "user-123",
    });
  });
});
