import type { Metadata } from "next";
import { TransferHistory } from "./_sections/transfer-history";

export const metadata: Metadata = { title: "Transfers" };

export default function TransfersPage() {
  return <TransferHistory />;
}
