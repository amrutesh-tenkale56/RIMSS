import { cartActions } from "@/store/cartStore";
import { checkoutActions } from "@/store/checkoutStore";
import { productActions } from "@/store/productStore";
import { productListActions } from "@/store/productListStore";
import { productSearchActions } from "@/store/productSearchStore";
import { shippingAddressFormActions } from "@/store/shippingAddressFormStore";

const createHarness = (creator: any) => {
  let state: Record<string, any> = {};

  const set = (partial: any) => {
    const next = typeof partial === "function" ? partial(state) : partial;
    state = { ...state, ...next };
  };
  const get = () => state;

  const slice = creator(set, get, {});
  state = { ...state, ...slice };

  return {
    getState: () => state,
  };
};

describe("store action slices", () => {
  it("cartActions computes totals and supports update/remove/clear", () => {
    const cart = createHarness(cartActions);

    cart.getState().setCart([
      { id: "p1", price: 100, selectedQuantity: 2, discountPercent: 10 },
      { id: "p2", price: 50, selectedQuantity: 1 },
    ]);

    expect(cart.getState().totalQuantity).toBe(3);
    expect(cart.getState().totalPrice).toBe(230);

    cart.getState().updateQty("p2", 3);
    expect(cart.getState().items.find((x: any) => x.id === "p2").selectedQuantity).toBe(3);
    expect(cart.getState().totalQuantity).toBe(5);

    cart.getState().removeItem("p1");
    expect(cart.getState().items).toHaveLength(1);

    cart.getState().clearCart();
    expect(cart.getState().items).toEqual([]);
    expect(cart.getState().totalQuantity).toBe(0);
    expect(cart.getState().totalPrice).toBe(0);
  });

  it("productListActions sets product list", () => {
    const store = createHarness(productListActions);
    store.getState().setProducts([{ id: "p1" }, { id: "p2" }]);
    expect(store.getState().products).toHaveLength(2);
  });

  it("productActions sets active product", () => {
    const store = createHarness(productActions);
    store.getState().setProduct({ id: "p1", name: "Shirt" });
    expect(store.getState().product.id).toBe("p1");
    store.getState().setProduct(null);
    expect(store.getState().product).toBeNull();
  });

  it("checkoutActions sets orderId", () => {
    const store = createHarness(checkoutActions);
    store.getState().setOrderId("order-1");
    expect(store.getState().orderId).toBe("order-1");
    store.getState().setOrderId(null);
    expect(store.getState().orderId).toBeNull();
  });

  it("productSearchActions updates filters and UI flags", () => {
    const store = createHarness(productSearchActions);

    store.getState().setQ("shirt");
    store.getState().setCategory("Tops");
    store.getState().setColor("Blue");
    store.getState().setMinPrice("10");
    store.getState().setMaxPrice("100");
    store.getState().setDiscounted(true);
    store.getState().setItems([{ id: "p1" }]);
    store.getState().setLoading(true);

    expect(store.getState().q).toBe("shirt");
    expect(store.getState().category).toBe("Tops");
    expect(store.getState().color).toBe("Blue");
    expect(store.getState().minPrice).toBe("10");
    expect(store.getState().maxPrice).toBe("100");
    expect(store.getState().discounted).toBe(true);
    expect(store.getState().items).toHaveLength(1);
    expect(store.getState().loading).toBe(true);
  });

  it("shippingAddressFormActions validates completeness and resets form", () => {
    const store = createHarness(shippingAddressFormActions);

    expect(store.getState().isFormComplete()).toBe(false);

    store.getState().setForm({
      fullName: "Jane Doe",
      address: "12 Main St",
      city: "Pune",
      state: "MH",
      zip: "411001",
      country: "India",
      contactNumber: "9999999999",
    });

    expect(store.getState().isFormComplete()).toBe(true);

    store.getState().resetForm();
    expect(store.getState().form.fullName).toBe("");
    expect(store.getState().isFormComplete()).toBe(false);
  });
});
