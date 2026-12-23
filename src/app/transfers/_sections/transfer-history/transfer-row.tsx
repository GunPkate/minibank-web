"use client";

import { failureReason } from "@/api/messages";
import type { Transfer } from "@/api/types";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Cell } from "@/components/ui/table";
import { useDirection } from "@/hooks/use-direction";
import { useOverlays } from "@/hooks/use-overlays";
import { cn } from "@/utils/cn";
import { formatDay, formatTime, maskAccount } from "@/utils/format";

export function TransferRow({ transfer }: { transfer: Transfer }) {
  const { openDetails } = useOverlays();
  const { amount, tone } = useDirection()(transfer);
  const open = () => openDetails(transfer.id);
  return (
    // The button in the last cell does the same for the keyboard
    <tr className="cursor-pointer hover:bg-surface-hover" onClick={open}>
      <Cell className="whitespace-nowrap">
        <p className="text-ink">{formatDay(transfer.createdAt)}</p>
        <p className="text-caption text-ink-muted">
          {formatTime(transfer.createdAt)}
        </p>
      </Cell>
      <Cell>
        <p className="font-medium whitespace-nowrap text-ink-strong tabular-nums">
          {maskAccount(transfer.fromAccount)}{" "}
          <span className="font-normal text-ink-muted">to</span>{" "}
          {maskAccount(transfer.toAccount)}
        </p>
        <p className="text-caption text-ink-muted">
          {transfer.note || "No note"}
        </p>
      </Cell>
      <Cell>
        <StatusBadge status={transfer.status} />
        {transfer.status === "FAILED" && (
          <p className="text-caption text-ink-muted">
            {failureReason(transfer.failureCode)}
          </p>
        )}
      </Cell>
      <Cell
        className={cn(
          "text-end font-medium whitespace-nowrap tabular-nums",
          tone,
        )}
      >
        {amount}
      </Cell>
      <Cell className="w-16">
        <Button
          variant="ghost"
          size="icon"
          aria-label={`Details of ${transfer.id}`}
          onClick={(event) => {
            event.stopPropagation();
            open();
          }}
        >
          <Icon name="next" className="rtl:-scale-x-100" />
        </Button>
      </Cell>
    </tr>
  );
}
