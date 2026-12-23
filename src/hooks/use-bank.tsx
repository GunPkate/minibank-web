"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  type ReactNode,
} from "react";
import {
  getAccounts,
  getNotifications,
  getPayees,
  getTransfer,
  getTransfers,
} from "@/api/bank";
import type { Account, Notification, Payee, Transfer } from "@/api/types";
import { useResource, type Resource } from "./use-resource";

const pollEvery = 5000; // FR-15

interface Bank {
  accounts: Resource<Account[]>;
  transfers: Resource<Transfer[]>;
  notifications: Resource<Notification[]>;
  payees: Resource<Payee[]>;
  /** Reloads everything that changes when money moves. */
  refresh: () => void;
  isOwn: (accountNumber: string) => boolean;
}

const BankContext = createContext<Bank | null>(null);

export function useBank() {
  const bank = useContext(BankContext);
  if (!bank) throw new Error("useBank needs a BankProvider");
  return bank;
}

export function BankProvider({ children }: { children: ReactNode }) {
  const accounts = useResource(getAccounts);
  const transfers = useResource(getTransfers);
  const notifications = useResource(getNotifications);
  const payees = useResource(getPayees);

  const { reload: reloadAccounts } = accounts;
  const { reload: reloadTransfers } = transfers;
  const { reload: reloadNotifications } = notifications;
  const refresh = useCallback(() => {
    reloadAccounts();
    reloadTransfers();
    reloadNotifications();
  }, [reloadAccounts, reloadTransfers, reloadNotifications]);

  // Asks about transfers that are being confirmed until all are settled
  const pending = (transfers.data ?? [])
    .filter((transfer) => transfer.status === "UNKNOWN")
    .map((transfer) => transfer.id)
    .join(",");
  useEffect(() => {
    if (!pending) return;
    const timer = setInterval(async () => {
      const answers = await Promise.allSettled(
        pending.split(",").map(getTransfer),
      );
      // A failed check is not a failed transfer: the next round asks again
      const settled = answers.some(
        (answer) =>
          answer.status === "fulfilled" && answer.value.status !== "UNKNOWN",
      );
      if (settled) refresh();
    }, pollEvery);
    return () => clearInterval(timer);
  }, [pending, refresh]);

  const bank = useMemo<Bank>(() => {
    const own = new Set(accounts.data?.map((a) => a.accountNumber));
    return {
      accounts,
      transfers,
      notifications,
      payees,
      refresh,
      isOwn: (accountNumber) => own.has(accountNumber),
    };
  }, [accounts, transfers, notifications, payees, refresh]);

  return <BankContext value={bank}>{children}</BankContext>;
}
