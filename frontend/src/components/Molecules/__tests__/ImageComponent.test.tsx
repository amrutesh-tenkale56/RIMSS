import "@testing-library/jest-dom";
import React from "react";
import { render } from "@testing-library/react";
import { ImageComponent } from "../ImageComponent/ImageComponent";

describe("ImageComponent", () => {
  it("renders image with alt text", () => {
    const { getByAltText } = render(
      <ImageComponent src="/test.jpg" alt="Test Alt" />,
    );
    expect(getByAltText("Test Alt")).toBeInTheDocument();
  });
});
