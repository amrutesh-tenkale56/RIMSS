import "@testing-library/jest-dom";
import React from "react";
import { render } from "@testing-library/react";
import { CheckoutStripe } from "../../DerivedComponents/CheckoutStripe/CheckoutStripe";

describe("CheckoutStripe", () => {
  it("renders without crashing", () => {
    render(<CheckoutStripe />);
  });
});
