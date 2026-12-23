import { expect, test } from "vitest";
import type { Transfer } from "@/api/types";
import { filterTransfers } from "./filter";

const make = (id: string, part: Partial<Transfer>): Transfer => ({
  id,
  fromAccount: "1000000008",
  toAccount: "1000000016",
  amount: "2850.00",
  note: "",
  status: "COMPLETED",
  createdAt: "2026-12-21T00:00:00Z",
  ...part,
});
const list = [
  make("a", { note: "Rent, December" }),
  make("b", { amount: "10.00", toAccount: "1000000057", status: "FAILED" }),
];
const find = (part: object) =>
  filterTransfers(list, {
    status: "ALL",
    search: "",
    account: "",
    ...part,
  }).map((t) => t.id);

test("FR-21 search ignores commas in amounts and finds notes", () => {
  expect(find({ search: "2,850" })).toEqual(["a"]);
  expect(find({ search: "rent, dec" })).toEqual(["a"]);
  expect(find({ search: "0057" })).toEqual(["b"]);
});

test("FR-21 the account filter works together with the status", () => {
  expect(find({ account: "1000000008" })).toEqual(["a", "b"]);
  expect(find({ account: "1000000057", status: "COMPLETED" })).toEqual([]);
});
