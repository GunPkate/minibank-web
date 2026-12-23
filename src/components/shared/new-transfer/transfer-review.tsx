"use client";

import type { Account, NewTransfer } from "@/api/types";
import { ErrorMessage } from "@/components/shared/states";
import { Button } from "@/components/ui/button";
import { DetailsList, DetailsRow } from "@/components/ui/details-list";
import { Icon } from "@/components/ui/icon";
import { useBank } from "@/hooks/use-bank";
import { maskAccount } from "@/utils/format";
import { formatBaht } from "@/utils/money";
import { DialogActions } from "../dialog-actions";

export function TransferReview({
  transfer,
  from,
  error,
  onEdit,
  onSend,
  onStartAgain,
}: {
  transfer: NewTransfer;
  from: Account;
  error?: unknown;
  onEdit: () => void;
  onSend: () => void;
  /** Set when this transfer can't be sent any more. Replaces Send. */
  onStartAgain?: () => void;
}) {
  const { payees } = useBank();
  const payee = payees.data?.find(
    (p) => p.accountNumber === transfer.toAccount,
  );
  const masked = maskAccount(transfer.toAccount);
  const amount = formatBaht(transfer.amount);
  return (
    <>
      <div className="flex flex-1 flex-col gap-5 p-5 md:p-6">
        {error !== undefined && <ErrorMessage error={error} />}
        <div className="flex flex-col gap-1 rounded-xl bg-surface-hover p-5 text-center">
          <p className="text-body text-ink-muted">You are sending</p>
          <p className="text-display-md font-semibold text-ink-strong tabular-nums">
            {amount}
          </p>
        </div>
        <DetailsList>
          <DetailsRow label="From">
            {`${from.name} (${maskAccount(from.accountNumber)})`}
          </DetailsRow>
          <DetailsRow label="To">
            {payee ? `${payee.name} (${masked})` : masked}
          </DetailsRow>
          <DetailsRow label="Note">{transfer.note || "None"}</DetailsRow>
          <DetailsRow label="Fee">Free</DetailsRow>
        </DetailsList>
        <div className="flex gap-2 text-body text-ink-muted">
          <Icon name="shield" className="text-success-ink" />
          <p>
            If the connection drops, pressing Send again is safe. This transfer
            can only happen once.
          </p>
        </div>
      </div>
      <DialogActions>
        <Button variant="outline" onClick={onEdit}>
          Edit
        </Button>
        {onStartAgain ? (
          <Button onClick={onStartAgain}>Start a new transfer</Button>
        ) : (
          <Button autoFocus onClick={onSend}>
            Send {amount}
          </Button>
        )}
      </DialogActions>
    </>
  );
}
