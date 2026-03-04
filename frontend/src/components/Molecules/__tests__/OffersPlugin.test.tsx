import "@testing-library/jest-dom";
import React from "react";
import { render } from "@testing-library/react";
import { OffersPlugin } from "../OffersPlugin/OffersPlugin";

describe("OffersPlugin", () => {
  it("renders without crashing", () => {
    render(<OffersPlugin />);
  });
});
