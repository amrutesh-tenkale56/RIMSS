import "@testing-library/jest-dom";
import React from "react";
import { render } from "@testing-library/react";
import { ProductsGridLayout } from "../ProductsGridLayout/ProductsGridLayout";

describe("ProductsGridLayout", () => {
  it("renders without crashing", () => {
    render(<ProductsGridLayout products={[]} />);
  });
});
