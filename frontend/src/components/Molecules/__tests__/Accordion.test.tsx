import "@testing-library/jest-dom";
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { Accordion } from "../Accordion/Accordion";

describe("Accordion", () => {
  const header = "Test Header";
  const panel = "Test Panel Content";
  const onToggle = jest.fn();

  it("renders header and panel content", () => {
    render(
      <Accordion
        header={header}
        panel={panel}
        accordionState={false}
        onToggle={onToggle}
      />,
    );
    expect(screen.getByText(header)).toBeInTheDocument();
    expect(screen.queryByText(panel)).not.toBeVisible();
  });

  it("shows panel content when expanded", () => {
    render(
      <Accordion
        header={header}
        panel={panel}
        accordionState={true}
        onToggle={onToggle}
      />,
    );
    expect(screen.getByText(panel)).toBeVisible();
  });

  it("calls onToggle when summary is clicked", () => {
    render(
      <Accordion
        header={header}
        panel={panel}
        accordionState={false}
        onToggle={onToggle}
      />,
    );
    fireEvent.click(screen.getByText(header));
    expect(onToggle).toHaveBeenCalled();
  });
});
