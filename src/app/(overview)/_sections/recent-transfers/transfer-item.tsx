"use client";

import type { Transfer } from "@/api/types";
import { StatusBadge } from "@/components/shared/status-badge";
import { Icon } from "@/components/ui/icon";
import { useAccountLabel } from "@/hooks/use-account-label";
import { useDirection } from "@/hooks/use-direction";
import { useOverlays } from "@/hooks/use-overlays";
import { cn } from "@/utils/cn";
import { formatDay } from "@/utils/format";

export function TransferItem({ transfer }: { transfer: Transfer }) {
  const { openDetails } = useOverlays();
  const label = useAccountLabel();
  const { incoming, amount, tone } = useDirection()(transfer);
  return (
    <li>
      <button
        type="button"
        onClick={() => openDetails(transfer.id)}
        className="flex w-full items-center gap-3 px-5 py-3 text-start -outline-offset-2 hover:bg-surface-hover md:px-6"
      >
        <span
          className={cn(
            "flex size-10 shrink-0 items-center justify-center rounded-full",
            incoming
              ? "bg-success-soft text-success-ink"
              : "bg-surface-hover text-ink",
          )}
        >
          <Icon name={incoming ? "in" : "out"} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-body font-medium text-ink-strong">
            {incoming
              ? `From ${label(transfer.fromAccount)}`
              : `To ${label(transfer.toAccount)}`}
          </span>
          <span className="block truncate text-caption text-ink-muted">
            {transfer.note || "No note"} · {formatDay(transfer.createdAt)}
          </span>
        </span>
        <span className="flex shrink-0 flex-col items-end gap-1">
          <span className={cn("text-body font-medium tabular-nums", tone)}>
            {amount}
          </span>
          {transfer.status !== "COMPLETED" && (
            <StatusBadge status={transfer.status} />
          )}
        </span>
      </button>
    </li>
  );
}
