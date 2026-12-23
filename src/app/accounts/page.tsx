import type { Metadata } from "next";
import { AccountTable } from "./_sections/account-table";

export const metadata: Metadata = { title: "Accounts" };

export default function AccountsPage() {
  return <AccountTable />;
}
