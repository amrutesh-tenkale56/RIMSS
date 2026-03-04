import "@testing-library/jest-dom";
import React from "react";
import { render } from "@testing-library/react";
import { ContainerLayout } from "../ContainerLayout/ContainerLayout";

describe("ContainerLayout", () => {
  it("renders children", () => {
    const { getByText } = render(
      <ContainerLayout>
        <div>Test Child</div>
      </ContainerLayout>,
    );
    expect(getByText("Test Child")).toBeInTheDocument();
  });
});
