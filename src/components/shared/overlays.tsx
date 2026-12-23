"use client";

import { useMemo, useState, type ReactNode } from "react";
import { OverlaysContext, type TransferStart } from "@/hooks/use-overlays";
import { NewTransfer } from "./new-transfer";
import { OpenAccount } from "./open-account";
import { TransferDetails } from "./transfer-details";

export function OverlaysProvider({ children }: { children: ReactNode }) {
  // `count` gives every new transfer a fresh form and a fresh key (FR-16)
  const [transfer, setTransfer] = useState<{
    open: boolean;
    count: number;
    start: TransferStart;
  }>({ open: false, count: 0, start: {} });
  const [details, setDetails] = useState({ open: false, id: "" });
  const [account, setAccount] = useState({ open: false, count: 0 });

  const overlays = useMemo(
    () => ({
      openTransfer: (start: TransferStart = {}) => {
        setDetails((old) => ({ ...old, open: false }));
        setTransfer((old) => ({ open: true, count: old.count + 1, start }));
      },
      openDetails: (id: string) => setDetails({ open: true, id }),
      openAccountDialog: () =>
        setAccount((old) => ({ open: true, count: old.count + 1 })),
    }),
    [],
  );

  return (
    <OverlaysContext value={overlays}>
      {children}
      <NewTransfer
        key={`transfer-${transfer.count}`}
        open={transfer.open}
        start={transfer.start}
        onClose={() => setTransfer((old) => ({ ...old, open: false }))}
      />
      <TransferDetails
        open={details.open}
        id={details.id}
        onClose={() => setDetails((old) => ({ ...old, open: false }))}
      />
      <OpenAccount
        key={`account-${account.count}`}
        open={account.open}
        onClose={() => setAccount((old) => ({ ...old, open: false }))}
      />
    </OverlaysContext>
  );
}
