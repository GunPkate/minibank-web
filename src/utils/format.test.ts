import { expect, test } from "vitest";
import { formatDayTime, maskAccount } from "./format";

test("NFR-04 shows Bangkok time for a UTC date", () => {
  expect(formatDayTime("2026-12-31T18:30:00Z")).toBe("1 Jan, 01:30");
});

test("masks all but the last four digits", () => {
  expect(maskAccount("1000000040")).toBe("xxxxxx0040");
});
