import type { Transfer } from "@/api/types";
import type { Filters } from "@/hooks/use-filters";

/** Matches account numbers, amount (commas ignored) and note (FR-21). */
export function filterTransfers(
  transfers: Transfer[],
  { status, search, account }: Filters,
) {
  const text = search.trim().toLowerCase();
  const digits = text.replaceAll(",", "");
  return transfers.filter(
    (t) =>
      (status === "ALL" || t.status === status) &&
      (!account || t.fromAccount === account || t.toAccount === account) &&
      (!text ||
        t.note.toLowerCase().includes(text) ||
        (digits !== "" &&
          [t.fromAccount, t.toAccount, t.amount].some((value) =>
            value.includes(digits),
          ))),
  );
}
