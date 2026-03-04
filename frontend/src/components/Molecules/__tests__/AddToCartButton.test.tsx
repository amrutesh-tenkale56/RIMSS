import React from "react";
import "@testing-library/jest-dom";
import { render, screen, fireEvent } from "@testing-library/react";
import { AddToCartButton } from "../AddToCartButton/AddToCartButton";

const mockProduct = {
  id: "1",
  name: "Test Product",
  selectedQuantity: 0,
  category: "Test Category",
  color: "Red",
  price: 100,
  image: "test-image.jpg",
};

jest.mock("@/components", () => ({
  useToast: () => ({ push: jest.fn() }),
}));
jest.mock("@/services", () => ({
  addItemToCart: jest.fn(() => Promise.resolve()),
}));
jest.mock("@/utils", () => ({
  useDebounced: (v: string) => v,
}));

describe("AddToCartButton", () => {
  it("renders button with correct text", () => {
    render(<AddToCartButton product={mockProduct} />);
    expect(screen.getByRole("button")).toHaveTextContent(/add to cart/i);
  });

  it('increments quantity when "Add to cart" is clicked', async () => {
    render(<AddToCartButton product={mockProduct} />);
    const button = screen.getByRole("button", {
      name: /add test product to cart/i,
    });
    fireEvent.click(button);
    // Wait for the quantity to update
    const qty = await screen.findByText("1");
    expect(qty).toBeInTheDocument();
  });

  it("shows quantity controls when quantity > 0", () => {
    render(
      <AddToCartButton product={{ ...mockProduct, selectedQuantity: 2 }} />,
    );
    expect(screen.getByText("2")).toBeInTheDocument();
    expect(screen.getByLabelText(/decrease quantity/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/increase quantity/i)).toBeInTheDocument();
  });

  it('decrements quantity when "-" is clicked', async () => {
    render(
      <AddToCartButton product={{ ...mockProduct, selectedQuantity: 2 }} />,
    );
    const decrementBtn = screen.getByLabelText(/decrease quantity/i);
    fireEvent.click(decrementBtn);
    // Wait for the quantity to update
    const qty = await screen.findByText("1");
    expect(qty).toBeInTheDocument();
  });

  it("disables increment button when quantity reaches maxQty", () => {
    render(
      <AddToCartButton
        product={{ ...mockProduct, selectedQuantity: 99 }}
        maxQty={99}
      />,
    );
    const incrementBtn = screen.getByLabelText(/increase quantity/i);
    expect(incrementBtn).toBeDisabled();
  });

  it("does not decrement below 0", async () => {
    render(<AddToCartButton product={mockProduct} />);
    const button = screen.getByRole("button", {
      name: /add test product to cart/i,
    });
    fireEvent.click(button); // qty = 1
    await screen.findByText("1");
    const decrementBtn = screen.getByLabelText(/decrease quantity/i);
    fireEvent.click(decrementBtn); // qty = 0
    // Wait for the "Add to cart" button to reappear
    const addToCartBtn = await screen.findByRole("button", {
      name: /add test product to cart/i,
    });
    expect(addToCartBtn).toBeInTheDocument();
  });
});
