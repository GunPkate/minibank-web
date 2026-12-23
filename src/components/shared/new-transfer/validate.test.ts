import { expect, test } from "vitest";
import type { Account } from "@/api/types";
import { validate } from "./validate";

const from: Account = {
  accountNumber: "1000000008",
  name: "Everyday savings",
  type: "SAVINGS",
  status: "ACTIVE",
  balance: "100.10",
  openedAt: "2024-03-14T00:00:00Z",
};
const check = (toAccount: string, amount: string) =>
  validate(
    { fromAccount: from.accountNumber, toAccount, amount, note: "" },
    from,
  );

test("FR-10 accepts the whole balance and refuses one satang more", () => {
  expect(check("1000000016", "100.10")).toEqual({});
  expect(check("1000000016", "100.11").amount).toMatch(/^That's more than/);
});

test("FR-10 refuses zero and explains both problems at once", () => {
  expect(check("123", "0")).toEqual({
    toAccount: "Enter the full 10-digit account number.",
    amount: "Enter an amount like 1500 or 1500.50.",
  });
});
