import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import Home from "./page";

test("home page renders a top-level heading", () => {
  render(<Home />);
  const heading = screen.getByRole("heading", { level: 1 });
  expect(heading.textContent).toMatch(/get started/i);
});
