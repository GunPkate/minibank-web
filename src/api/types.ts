/** Amounts are always text, such as "1500.50". See NFR-03. */
export type AccountType = "SAVINGS" | "CURRENT";

export interface Account {
  accountNumber: string;
  name: string;
  type: AccountType;
  status: "ACTIVE" | "FROZEN";
  balance: string;
  openedAt: string;
}

export type TransferStatus = "COMPLETED" | "FAILED" | "UNKNOWN";

export interface Transfer {
  id: string;
  fromAccount: string;
  toAccount: string;
  amount: string;
  note: string;
  status: TransferStatus;
  failureCode?: string;
  createdAt: string;
}

export interface NewTransfer {
  fromAccount: string;
  toAccount: string;
  amount: string;
  note: string;
}

export interface TransferAnswer {
  id: string;
  status: TransferStatus;
  failureCode?: string;
}

export interface Payee {
  name: string;
  accountNumber: string;
}

export interface Notification {
  id: string;
  type: "CREDIT" | "DEBIT" | "TRANSFER_FAILED" | "TRANSFER_PENDING";
  message: string;
  createdAt: string;
  read: boolean;
}
