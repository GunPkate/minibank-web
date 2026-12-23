import { expect, test } from "vitest";
import { cn } from "./cn";

test("keeps a font size next to a text color", () => {
  expect(cn("text-title", "text-ink-strong")).toBe(
    "text-title text-ink-strong",
  );
});

test("the last font size wins", () => {
  expect(cn("text-body", "text-title")).toBe("text-title");
});
