jest.mock("@/api", () => ({
  fetchCartApi: jest.fn(() => Promise.resolve({ items: [] })),
  addItemToCartApi: jest.fn(() => Promise.resolve({ success: true })),
  addMultipleItemsToCartApi: jest.fn(() => Promise.resolve({ success: true })),
  clearCartApi: jest.fn(() => Promise.resolve({ success: true })),
}));

import {
  fetchCart,
  addItemToCart,
  addMultipleItemsToCart,
  clearCart,
} from "@/services";
import * as api from "@/api";

describe("cartServices", () => {
  it("fetchCart calls fetchCartApi and returns data", async () => {
    const res = await fetchCart();
    expect((api.fetchCartApi as jest.Mock).mock.calls.length).toBeGreaterThan(
      0,
    );
    expect(res).toHaveProperty("items");
  });

  it("addItemToCart forwards productId and quantity", async () => {
    const productId = "p1";
    const qty = 2;
    await addItemToCart(productId, qty);
    expect(api.addItemToCartApi).toHaveBeenCalledWith(productId, qty);
  });

  it("addMultipleItemsToCart forwards items", async () => {
    const items = [{ productId: "p1", quantity: 1 }];
    await addMultipleItemsToCart(items as any);
    expect(api.addMultipleItemsToCartApi).toHaveBeenCalledWith(items);
  });

  it("clearCart calls clearCartApi", async () => {
    await clearCart();
    expect(api.clearCartApi).toHaveBeenCalled();
  });
});
