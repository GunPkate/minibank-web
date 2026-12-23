import type { Account, NewTransfer } from "@/api/types";
import { formatBaht, toSatang } from "@/utils/money";

export interface TransferErrors {
  toAccount?: string;
  amount?: string;
}

/** One message per problem (FR-10). The server checks everything again. */
export function validate(
  transfer: NewTransfer,
  from: Account | undefined,
): TransferErrors {
  const errors: TransferErrors = {};
  if (!/^\d{10}$/.test(transfer.toAccount))
    errors.toAccount = "Enter the full 10-digit account number.";
  else if (transfer.toAccount === transfer.fromAccount)
    errors.toAccount = "Choose a different account to send to.";

  const amount = toSatang(transfer.amount);
  if (!amount) errors.amount = "Enter an amount like 1500 or 1500.50.";
  else if (from && amount > (toSatang(from.balance) ?? 0n))
    errors.amount = `That's more than the ${formatBaht(from.balance)} available.`;
  return errors;
}
