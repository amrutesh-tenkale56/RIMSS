import * as api from "@/api";
import * as services from "@/services";
import * as utils from "@/utils";
import * as lib from "@/lib";

describe("barrel exports", () => {
  it("exports api wrappers", () => {
    expect(typeof api.fetchProductByIdApi).toBe("function");
    expect(typeof api.fetchCartApi).toBe("function");
  });

  it("exports services wrappers", () => {
    expect(typeof services.fetchProductList).toBe("function");
    expect(typeof services.clearCart).toBe("function");
  });

  it("exports utilities", () => {
    expect(typeof utils.debounce).toBe("function");
    expect(typeof utils.useDebounced).toBe("function");
  });

  it("exports lib constants", () => {
    expect(lib.placeholderImage).toContain("svg");
  });
});
