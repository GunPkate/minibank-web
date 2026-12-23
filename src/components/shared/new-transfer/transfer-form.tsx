"use client";

import type { RefObject } from "react";
import type { Account, NewTransfer } from "@/api/types";
import { EmptyMessage } from "@/components/shared/states";
import { Button } from "@/components/ui/button";
import { InputField, SelectField } from "@/components/ui/field";
import { useBank } from "@/hooks/use-bank";
import { maskAccount } from "@/utils/format";
import { formatBaht } from "@/utils/money";
import { DialogActions } from "../dialog-actions";
import type { TransferErrors } from "./validate";

interface TransferFormProps {
  accounts: Account[];
  from: Account | undefined;
  values: NewTransfer;
  errors: TransferErrors;
  toAccountRef: RefObject<HTMLInputElement | null>;
  onChange: (part: Partial<NewTransfer>) => void;
  onCancel: () => void;
  onSubmit: () => void;
}

export function TransferForm({
  accounts,
  from,
  values,
  errors,
  toAccountRef,
  onChange,
  onCancel,
  onSubmit,
}: TransferFormProps) {
  const { payees } = useBank();
  if (!from)
    return (
      <EmptyMessage title="No account to send from">
        Your accounts are still loading, or none of them can send money.
      </EmptyMessage>
    );
  return (
    <form
      noValidate
      className="flex flex-1 flex-col"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
    >
      <div className="flex flex-1 flex-col gap-4 p-5 md:p-6">
        <SelectField
          label="From"
          value={from.accountNumber}
          hint={`Available ${formatBaht(from.balance)}`}
          onChange={(event) => onChange({ fromAccount: event.target.value })}
        >
          {accounts.map((account) => (
            <option key={account.accountNumber} value={account.accountNumber}>
              {account.name} ({maskAccount(account.accountNumber)})
            </option>
          ))}
        </SelectField>
        <InputField
          ref={toAccountRef}
          label="To account number"
          inputMode="numeric"
          autoComplete="off"
          maxLength={10}
          placeholder="10 digits"
          value={values.toAccount}
          error={errors.toAccount}
          onChange={(event) =>
            onChange({ toAccount: event.target.value.replace(/\D/g, "") })
          }
        >
          {!!payees.data?.length && (
            <div
              role="group"
              aria-label="Saved payees"
              className="flex flex-wrap gap-2"
            >
              {payees.data.map((payee) => (
                <Button
                  key={payee.accountNumber}
                  variant="outline"
                  size="sm"
                  className="rounded-full"
                  onClick={() => onChange({ toAccount: payee.accountNumber })}
                >
                  {payee.name}
                </Button>
              ))}
            </div>
          )}
        </InputField>
        <InputField
          label="Amount"
          prefix="฿"
          inputMode="decimal"
          autoComplete="off"
          placeholder="0.00"
          value={values.amount}
          error={errors.amount}
          onChange={(event) => onChange({ amount: event.target.value })}
        />
        <InputField
          label="Note (optional)"
          maxLength={60}
          placeholder="Rent for January"
          value={values.note}
          onChange={(event) => onChange({ note: event.target.value })}
        />
      </div>
      <DialogActions>
        <Button variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">Review transfer</Button>
      </DialogActions>
    </form>
  );
}
