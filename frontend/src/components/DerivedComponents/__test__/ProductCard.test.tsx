import "@testing-library/jest-dom";
import React from "react";
import { render } from "@testing-library/react";
import { ProductCard } from "../../DerivedComponents/ProductCard/ProductCard";

describe("ProductCard", () => {
  it("renders with product name", () => {
    const product = {
      id: "1",
      name: "Test Product",
      image: "/test.jpg",
      category: "Topwear",
      color: "Blue",
      price: 10,
    };
    const { getByText } = render(<ProductCard product={product} />);
    expect(getByText("Test Product")).toBeInTheDocument();
  });
});
