"use client";

import { useEffect, useRef } from "react";
import { failureReason } from "@/api/messages";
import type { NewTransfer, TransferAnswer } from "@/api/types";
import { Button } from "@/components/ui/button";
import { DetailsList, DetailsRow } from "@/components/ui/details-list";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/utils/cn";
import { maskAccount } from "@/utils/format";
import { formatBaht } from "@/utils/money";
import { DialogActions } from "../dialog-actions";

function describe(transfer: NewTransfer, answer: TransferAnswer) {
  switch (answer.status) {
    case "COMPLETED":
      return {
        icon: "check",
        tone: "bg-success-soft text-success-ink",
        title: "Money sent",
        text: `${formatBaht(transfer.amount)} is now in account ${maskAccount(transfer.toAccount)}. The receiver gets a notification.`,
      } as const;
    case "FAILED":
      return {
        icon: "close",
        tone: "bg-danger-soft text-danger-ink",
        title: "Transfer not sent",
        text: `${failureReason(answer.failureCode)}. No money was moved.`,
      } as const;
    case "UNKNOWN":
      return {
        icon: "clock",
        tone: "bg-warning-soft text-warning-ink",
        title: "We are confirming your transfer",
        text: "The bank did not answer in time. Your money is safe: it either moved once or not at all, and we check again automatically. You'll get a notification with the result. Please don't send it again.",
      } as const;
  }
}

export function TransferResult({
  transfer,
  idempotencyKey,
  result,
  onDone,
}: {
  transfer: NewTransfer;
  idempotencyKey: string;
  /** Missing while the request is on its way. */
  result?: { answer: TransferAnswer; correlationId: string };
  onDone: () => void;
}) {
  const doneRef = useRef<HTMLButtonElement>(null);
  const finished = result !== undefined;
  useEffect(() => {
    if (finished) doneRef.current?.focus();
  }, [finished]);

  const view = result && describe(transfer, result.answer);
  return (
    <>
      <div className="flex flex-1 flex-col gap-5 p-5 md:p-6">
        <div
          role="status"
          className="flex flex-col items-center gap-3 py-6 text-center"
        >
          {view ? (
            <>
              <span
                className={cn(
                  "flex size-14 items-center justify-center rounded-full",
                  view.tone,
                )}
              >
                <Icon name={view.icon} className="size-7" />
              </span>
              <h3 className="text-title font-semibold text-ink-strong">
                {view.title}
              </h3>
              <p className="text-body text-ink">{view.text}</p>
            </>
          ) : (
            <>
              <Icon
                name="spinner"
                className="size-8 animate-spin text-brand-ink motion-reduce:animate-none"
              />
              <p className="text-body font-medium text-ink-strong">Sending…</p>
              <p className="text-body text-ink-muted">Keep this window open.</p>
            </>
          )}
        </div>
        {result && (
          <DetailsList>
            <DetailsRow label="Reference for support">
              <span className="break-all">{result.correlationId}</span>
            </DetailsRow>
            <DetailsRow label="Request key" title="Idempotency-Key header">
              <span className="break-all">{idempotencyKey}</span>
            </DetailsRow>
          </DetailsList>
        )}
      </div>
      {result && (
        <DialogActions>
          <Button ref={doneRef} onClick={onDone}>
            Done
          </Button>
        </DialogActions>
      )}
    </>
  );
}
