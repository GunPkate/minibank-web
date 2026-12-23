"use client";

import type { Transfer } from "@/api/types";
import { formatBaht } from "@/utils/money";
import { useBank } from "./use-bank";

/** Money is coming in only when it was sent from someone else's account. */
export function useDirection() {
  const { isOwn } = useBank();
  return (transfer: Transfer) => {
    const incoming = !isOwn(transfer.fromAccount);
    return {
      incoming,
      amount: `${incoming ? "+" : "−"}${formatBaht(transfer.amount)}`,
      tone:
        transfer.status === "FAILED"
          ? "text-ink-muted line-through"
          : incoming
            ? "text-success-ink"
            : "text-ink-strong",
    };
  };
}
