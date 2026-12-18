import { render, screen, fireEvent } from "@testing-library/react";
import App from "./App";

beforeAll(() => {
  window.matchMedia =
    window.matchMedia ||
    (() => ({ matches: false, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} }));
});

test("renders the search box and the default tabs", () => {
  render(<App />);
  expect(screen.getByRole("searchbox", { name: /search files and people/i })).toBeInTheDocument();
  expect(screen.getByRole("tab", { name: /all/i })).toHaveAttribute("aria-selected", "true");
});

test("typing a regex metacharacter does not crash the app", () => {
  render(<App />);
  fireEvent.change(screen.getByRole("searchbox"), { target: { value: "(" } });
  expect(screen.getByRole("searchbox")).toHaveValue("(");
});
