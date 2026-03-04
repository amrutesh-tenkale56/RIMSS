jest.mock("@/api", () => ({
  fetchProductListApi: jest.fn((page, pageSize, search) =>
    Promise.resolve({ page, pageSize, search, items: [] }),
  ),
  fetchProductByIdApi: jest.fn((id) => Promise.resolve({ id })),
  createOrderApi: jest.fn(() => Promise.resolve({ orderId: "o1" })),
  createPaymentIntentApi: jest.fn(() => Promise.resolve({ clientSecret: "s" })),
  placeOrderApi: jest.fn((orderId, status) =>
    Promise.resolve({ orderId, status }),
  ),
}));

import * as services from "@/services";
import * as api from "@/api";

describe("productServices", () => {
  it("fetchProductList forwards pagination and search params", async () => {
    const res = await services.fetchProductList(2, 5, "shirt");
    expect(api.fetchProductListApi).toHaveBeenCalledWith(2, 5, "shirt");
    expect(res).toHaveProperty("items");
  });

  it("fetchProductById forwards id", async () => {
    const id = "prod-1";
    const res = await services.fetchProductById(id);
    expect(api.fetchProductByIdApi).toHaveBeenCalledWith(id);
    expect(res).toHaveProperty("id", id);
  });
});

describe("checkoutService", () => {
  it("createPaymentIntentService calls API", async () => {
    const res = await services.createPaymentIntentService();
    expect(api.createPaymentIntentApi).toHaveBeenCalled();
    expect(res).toHaveProperty("clientSecret");
  });

  it("placeOrderService forwards orderId and paymentStatus", async () => {
    const res = await services.placeOrderService("o1", "paid");
    expect(api.placeOrderApi).toHaveBeenCalledWith("o1", "paid");
    expect(res).toHaveProperty("status", "paid");
  });

  it("createOrderService calls createOrderApi", async () => {
    const res = await services.createOrderService();
    expect(api.createOrderApi).toHaveBeenCalled();
    expect(res).toHaveProperty("orderId");
  });
});
