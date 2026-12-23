import { request } from "./client";
import type {
  Account,
  AccountType,
  NewTransfer,
  Notification,
  Payee,
  Transfer,
  TransferAnswer,
} from "./types";

const get = async <T>(path: string) => (await request<T>(path)).data;

export const getAccounts = () => get<Account[]>("/v1/accounts");
export const getPayees = () => get<Payee[]>("/v1/payees");
export const getTransfers = () => get<Transfer[]>("/v1/transfers");
export const getTransfer = (id: string) =>
  get<TransferAnswer>(`/v1/transfers/${encodeURIComponent(id)}`);
export const getNotifications = () => get<Notification[]>("/v1/notifications");

export const openAccount = (type: AccountType, initialDeposit: string) =>
  request<Account>("/v1/accounts", {
    method: "POST",
    body: { type, initialDeposit },
  });

export const markAllRead = () =>
  request<unknown>("/v1/notifications/read", { method: "POST", body: {} });

export const createTransfer = (transfer: NewTransfer, idempotencyKey: string) =>
  request<TransferAnswer>("/v1/transfers", {
    method: "POST",
    body: transfer,
    idempotencyKey,
  });
