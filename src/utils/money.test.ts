import { expect, test } from "vitest";
import { formatBaht, sumAmounts, toSatang } from "./money";

test("NFR-03 formats baht with two decimals", () => {
  expect(formatBaht("1500")).toBe("฿1,500.00");
  expect(formatBaht("84250.5")).toBe("฿84,250.50");
  expect(formatBaht("0.05")).toBe("฿0.05");
  expect(formatBaht("1234567.00")).toBe("฿1,234,567.00");
});

test("NFR-03 adds amounts exactly", () => {
  expect(sumAmounts(["0.10", "0.20"])).toBe("0.30");
  expect(sumAmounts(["90071992547409.93", "0.01"])).toBe("90071992547409.94");
  expect(sumAmounts([])).toBe("0.00");
});

test("NFR-03 refuses text that is not an amount", () => {
  for (const text of ["", "abc", "-5", "10.555", "1,000", "1e3", "."])
    expect(toSatang(text), text).toBeNull();
});
