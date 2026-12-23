"use client";

import { maskAccount } from "@/utils/format";
import { useBank } from "./use-bank";

/** "Mom (xxxxxx0040)" for a known account, "xxxxxx0040" for others. */
export function useAccountLabel() {
  const { accounts, payees } = useBank();
  return (accountNumber: string) => {
    const known =
      accounts.data?.find((a) => a.accountNumber === accountNumber) ??
      payees.data?.find((p) => p.accountNumber === accountNumber);
    const masked = maskAccount(accountNumber);
    return known ? `${known.name} (${masked})` : masked;
  };
}
