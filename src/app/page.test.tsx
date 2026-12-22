import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import Home from "./page";

test("renders the title", () => {
  render(<Home />);
  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(
    "Avatar Studio",
  );
});

test("links to the GitHub repository", () => {
  render(<Home />);
  expect(
    screen.getByRole("link", { name: /view source on github/i }).getAttribute("href"),
  ).toBe("https://github.com/HernaniPereira/avatar-studio");
});

test("shows Gallery and Builder as coming soon, not as links", () => {
  render(<Home />);
  screen.getByRole("heading", { level: 2, name: "Gallery" });
  screen.getByRole("heading", { level: 2, name: "Builder" });
  expect(screen.getAllByText("Coming soon")).toHaveLength(2);
  expect(screen.queryByRole("link", { name: /gallery/i })).toBeNull();
  expect(screen.queryByRole("link", { name: /builder/i })).toBeNull();
});
