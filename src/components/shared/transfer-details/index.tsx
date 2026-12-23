"use client";

import { failureReason } from "@/api/messages";
import type { Transfer } from "@/api/types";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { DetailsList, DetailsRow } from "@/components/ui/details-list";
import { Dialog } from "@/components/ui/dialog";
import { useBank } from "@/hooks/use-bank";
import { useOverlays } from "@/hooks/use-overlays";
import { cn } from "@/utils/cn";
import { formatDayTime } from "@/utils/format";
import { formatBaht } from "@/utils/money";
import { useAccountLabel } from "@/hooks/use-account-label";
import { DialogActions } from "../dialog-actions";
import { Timeline } from "./timeline";

function lastStep(transfer: Transfer) {
  if (transfer.status === "COMPLETED")
    return {
      title: "Money moved",
      text: "The transfer is complete",
      tone: "bg-success",
    };
  if (transfer.status === "FAILED")
    return {
      title: failureReason(transfer.failureCode),
      text: "No money was moved",
      tone: "bg-danger",
    };
  return {
    title: "No answer from the bank in time",
    text: "We check again every 5 seconds",
    tone: "bg-warning",
  };
}

export function TransferDetails({
  open,
  id,
  onClose,
}: {
  open: boolean;
  id: string;
  onClose: () => void;
}) {
  const { transfers, isOwn } = useBank();
  const { openTransfer } = useOverlays();
  const label = useAccountLabel();
  const transfer = transfers.data?.find((t) => t.id === id);
  if (!transfer) return null;

  // Another try can't work from a frozen account (FR-22)
  const canRetry =
    transfer.status === "FAILED" &&
    transfer.failureCode !== "ACCOUNT_FROZEN" &&
    isOwn(transfer.fromAccount);
  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="Transfer details"
      placement="drawer"
    >
      <div className="flex flex-1 flex-col gap-6 px-5 pb-6 md:px-6">
        <div role="status" className="flex flex-col items-center gap-2">
          <p
            className={cn(
              "text-display-md font-semibold text-ink-strong tabular-nums",
              transfer.status === "FAILED" && "text-ink-muted line-through",
            )}
          >
            {formatBaht(transfer.amount)}
          </p>
          <StatusBadge status={transfer.status} />
        </div>
        <Timeline
          steps={[
            {
              title: "Sent",
              text: formatDayTime(transfer.createdAt),
              tone: "bg-success",
            },
            lastStep(transfer),
          ]}
        />
        <DetailsList>
          <DetailsRow label="From">{label(transfer.fromAccount)}</DetailsRow>
          <DetailsRow label="To">{label(transfer.toAccount)}</DetailsRow>
          <DetailsRow label="Note">{transfer.note || "None"}</DetailsRow>
          <DetailsRow label="Reference">{transfer.id}</DetailsRow>
        </DetailsList>
      </div>
      {canRetry && (
        <DialogActions>
          <Button
            onClick={() =>
              openTransfer({
                fromAccount: transfer.fromAccount,
                toAccount: transfer.toAccount,
                amount: transfer.amount,
              })
            }
          >
            Try this transfer again
          </Button>
        </DialogActions>
      )}
    </Dialog>
  );
}
