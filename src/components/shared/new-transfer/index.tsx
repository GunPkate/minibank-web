"use client";

import { useRef, useState } from "react";
import { createTransfer } from "@/api/bank";
import { ApiError } from "@/api/client";
import type { NewTransfer as TransferData, TransferAnswer } from "@/api/types";
import { Dialog } from "@/components/ui/dialog";
import { useBank } from "@/hooks/use-bank";
import type { TransferStart } from "@/hooks/use-overlays";
import { TransferForm } from "./transfer-form";
import { TransferResult } from "./transfer-result";
import { TransferReview } from "./transfer-review";
import { Steps } from "./steps";
import { validate, type TransferErrors } from "./validate";

type Step = "details" | "review" | "sending" | "result";

export function NewTransfer({
  open,
  start,
  onClose,
}: {
  open: boolean;
  start: TransferStart;
  onClose: () => void;
}) {
  const { accounts, refresh } = useBank();
  const active = (accounts.data ?? []).filter((a) => a.status === "ACTIVE");
  const [step, setStep] = useState<Step>("details");
  const [key, setKey] = useState(() => crypto.randomUUID());
  const [values, setValues] = useState({
    fromAccount: start.fromAccount ?? "",
    toAccount: start.toAccount ?? "",
    amount: start.amount ?? "",
    note: "",
  });
  const [errors, setErrors] = useState<TransferErrors>({});
  const [sendError, setSendError] = useState<unknown>();
  const [result, setResult] = useState<{
    answer: TransferAnswer;
    correlationId: string;
  }>();
  const toAccountRef = useRef<HTMLInputElement>(null);
  const inFlight = useRef(false);

  // The first active account is chosen until the customer picks another
  const from =
    active.find((a) => a.accountNumber === values.fromAccount) ?? active[0];
  const transfer: TransferData = {
    ...values,
    fromAccount: from?.accountNumber ?? "",
    amount: values.amount.trim(),
  };

  const change = (part: Partial<TransferData>) => {
    setValues((old) => ({ ...old, ...part }));
    setErrors({});
  };

  const review = () => {
    const found = validate(transfer, from);
    setErrors(found);
    if (Object.keys(found).length === 0) setStep("review");
  };

  const edit = () => {
    setSendError(undefined);
    setStep("details");
  };

  const send = async () => {
    if (inFlight.current) return;
    inFlight.current = true;
    setSendError(undefined);
    setStep("sending");
    try {
      const { data, correlationId } = await createTransfer(transfer, key);
      setResult({ answer: data, correlationId });
      setStep("result");
      refresh();
    } catch (error) {
      // Nothing is sent again by itself. Send reuses the same key (FR-16)
      setSendError(error);
      setStep("review");
    } finally {
      inFlight.current = false;
    }
  };

  const startAgain = () => {
    setKey(crypto.randomUUID());
    edit();
  };

  const keyWasUsed =
    sendError instanceof ApiError &&
    sendError.code === "IDEMPOTENCY_KEY_REUSED";

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="New transfer"
      placement="drawer"
      locked={step === "sending"}
      initialFocus={toAccountRef}
    >
      <Steps current={step === "details" ? 1 : step === "review" ? 2 : 3} />
      {step === "details" && (
        <TransferForm
          accounts={active}
          from={from}
          values={values}
          errors={errors}
          toAccountRef={toAccountRef}
          onChange={change}
          onCancel={onClose}
          onSubmit={review}
        />
      )}
      {step === "review" && from && (
        <TransferReview
          transfer={transfer}
          from={from}
          error={sendError}
          onEdit={edit}
          onSend={send}
          onStartAgain={keyWasUsed ? startAgain : undefined}
        />
      )}
      {(step === "sending" || step === "result") && (
        <TransferResult
          transfer={transfer}
          idempotencyKey={key}
          result={step === "result" ? result : undefined}
          onDone={onClose}
        />
      )}
    </Dialog>
  );
}
