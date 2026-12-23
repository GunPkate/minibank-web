"use client";

import { useRef, useState } from "react";
import { openAccount } from "@/api/bank";
import type { AccountType } from "@/api/types";
import { ErrorMessage } from "@/components/shared/states";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { InputField } from "@/components/ui/field";
import { useToast } from "@/components/ui/toast";
import { useBank } from "@/hooks/use-bank";
import { toSatang } from "@/utils/money";
import { DialogActions } from "../dialog-actions";

const minimum = 50_000n; // ฿500.00 in satang
const types: { value: AccountType; name: string; text: string }[] = [
  { value: "SAVINGS", name: "Savings", text: "1.25% interest a year" },
  { value: "CURRENT", name: "Current", text: "For everyday spending" },
];

export function OpenAccount({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { accounts } = useBank();
  const toast = useToast();
  const [type, setType] = useState<AccountType>("SAVINGS");
  const [deposit, setDeposit] = useState("");
  const [invalid, setInvalid] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<unknown>();
  const depositRef = useRef<HTMLInputElement>(null);
  const inFlight = useRef(false);

  const submit = async () => {
    const satang = toSatang(deposit);
    const tooSmall = satang === null || satang < minimum;
    setInvalid(tooSmall);
    if (tooSmall || inFlight.current) return;
    inFlight.current = true;
    setSending(true);
    setError(undefined);
    try {
      const { data } = await openAccount(type, deposit.trim());
      accounts.reload();
      toast(`${data.name} opened`);
      onClose();
    } catch (reason) {
      setError(reason);
    } finally {
      inFlight.current = false;
      setSending(false);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="Open a new account"
      description="Your new account number is ready straight away."
      initialFocus={depositRef}
      locked={sending}
    >
      <form
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          void submit();
        }}
      >
        <div className="flex flex-col gap-4 px-5 pb-6 md:px-6">
          {error !== undefined && <ErrorMessage error={error} />}
          <fieldset className="flex flex-col gap-1.5">
            <legend className="mb-1.5 text-body font-medium text-ink">
              Account type
            </legend>
            <div className="grid grid-cols-2 gap-2">
              {types.map(({ value, name, text }) => (
                <label
                  key={value}
                  className="flex cursor-pointer flex-col rounded-lg border border-line-control p-3 has-checked:border-brand-500 has-checked:bg-brand-soft has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-focus"
                >
                  <input
                    type="radio"
                    name="account-type"
                    className="sr-only"
                    checked={type === value}
                    onChange={() => setType(value)}
                  />
                  <span className="text-body font-medium text-ink-strong">
                    {name}
                  </span>
                  <span className="text-caption text-ink-muted">{text}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <InputField
            ref={depositRef}
            label="First deposit"
            prefix="฿"
            inputMode="decimal"
            autoComplete="off"
            placeholder="500.00"
            value={deposit}
            hint="Minimum ฿500.00"
            error={
              invalid
                ? "The first deposit must be at least ฿500.00."
                : undefined
            }
            onChange={(event) => {
              setDeposit(event.target.value);
              setInvalid(false);
            }}
          />
        </div>
        <DialogActions>
          <Button variant="outline" disabled={sending} onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" disabled={sending}>
            {sending ? "Opening…" : "Open account"}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
