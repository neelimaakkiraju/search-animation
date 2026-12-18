import { escapeRegExp, splitByQuery } from "./highlight";

test("escapes regex metacharacters", () => {
  expect(escapeRegExp("a.b(c)[d]")).toBe("a\\.b\\(c\\)\\[d\\]");
});

test("does not throw on queries that are invalid regular expressions", () => {
  expect(() => splitByQuery("Report (final).pdf", "(")).not.toThrow();
  expect(splitByQuery("Report (final).pdf", "(").some((p) => p.match)).toBe(true);
});

test("marks case-insensitive matches", () => {
  expect(splitByQuery("Adam Cadribean", "ADAM")).toEqual([
    { text: "Adam", match: true },
    { text: " Cadribean", match: false },
  ]);
});

test("returns the whole string when the query is empty", () => {
  expect(splitByQuery("Hello", "  ")).toEqual([{ text: "Hello", match: false }]);
});
