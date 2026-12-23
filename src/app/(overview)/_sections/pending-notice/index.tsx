"use client";

import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { useBank } from "@/hooks/use-bank";
import { useOverlays } from "@/hooks/use-overlays";
import { maskAccount } from "@/utils/format";
import { formatBaht } from "@/utils/money";

/** Shown only while a transfer is being confirmed. */
export function PendingNotice() {
  const { transfers } = useBank();
  const { openDetails } = useOverlays();
  const pending = (transfers.data ?? []).filter((t) => t.status === "UNKNOWN");
  if (pending.length === 0) return null;
  const [first] = pending;
  return (
    <div className="flex gap-3 rounded-2xl bg-warning-soft p-5 text-warning-ink md:p-6">
      <Icon name="clock" />
      <div className="flex flex-col items-start gap-1">
        <h2 className="text-subtitle font-medium">
          {pending.length === 1
            ? "We are confirming 1 transfer"
            : `We are confirming ${pending.length} transfers`}
        </h2>
        <p className="text-body">
          {formatBaht(first.amount)} to {maskAccount(first.toAccount)}
          {pending.length > 1 && " and others"}. We check again automatically,
          so you don't need to send it again.
        </p>
        <Button
          variant="link"
          className="text-warning-ink underline"
          onClick={() => openDetails(first.id)}
        >
          Check status
        </Button>
      </div>
    </div>
  );
}
