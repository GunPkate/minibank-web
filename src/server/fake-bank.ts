import "server-only";
import { randomUUID } from "node:crypto";
import type { NewTransfer, Transfer, TransferStatus } from "@/api/types";
import { maskAccount } from "@/utils/format";
import { formatBaht, toAmount, toSatang } from "@/utils/money";
import { payees, startData } from "./fake-data";

/**
 * Fake bank for development and tests. It runs on the server only. Each
 * browser gets its own data, kept in memory.
 *
 * Try each answer by hand with the last two digits of the amount:
 *   .13 -> FAILED      .14 -> UNKNOWN (settles after 20 seconds)
 * Tests choose the answer with the X-Mock-Outcome header (see e2e/app.ts).
 */
type Bank = ReturnType<typeof startData> & {
  answers: Map<string, { body: string; answer?: [number, unknown] }>;
  settleAt: Map<string, number>;
};

// Kept on globalThis, so it survives a reload of this file during development
const store = globalThis as { fakeBanks?: Map<string, Bank> };
const banks = (store.fakeBanks ??= new Map());

const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));

class Refusal extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
  ) {
    super(code);
  }
}

function bankFor(request: Request): { bank: Bank; newSession?: string } {
  const cookie = request.headers.get("cookie") ?? "";
  const id = /mock_session=([\w-]+)/.exec(cookie)?.[1];
  const known = id && banks.get(id);
  if (known) return { bank: known };
  const newSession = id ?? randomUUID();
  const bank = { ...startData(), answers: new Map(), settleAt: new Map() };
  banks.set(newSession, bank);
  return { bank, newSession };
}

function notify(bank: Bank, transfer: Transfer) {
  const what = `${formatBaht(transfer.amount)} to account ${maskAccount(transfer.toAccount)}`;
  const [type, message] = {
    COMPLETED: ["DEBIT", `Transferred ${what}`],
    FAILED: [
      "TRANSFER_FAILED",
      `Transfer of ${what} failed. No money was moved.`,
    ],
    UNKNOWN: [
      "TRANSFER_PENDING",
      `Transfer of ${what} is being confirmed. We will tell you the result.`,
    ],
  }[transfer.status] as [Bank["notifications"][number]["type"], string];
  bank.notifications.unshift({
    id: `n-${randomUUID()}`,
    type,
    message,
    read: false,
    createdAt: new Date().toISOString(),
  });
}

/**
 * Takes the money from the sender. The receiver is not credited, even when it
 * is the customer's own account: FR-12 expects the total to drop, and so did
 * the mockup.
 */
function debit(bank: Bank, transfer: Transfer) {
  const from = bank.accounts.find(
    (a) => a.accountNumber === transfer.fromAccount,
  );
  if (from)
    from.balance = toAmount(
      toSatang(from.balance)! - toSatang(transfer.amount)!,
    );
}

function settle(bank: Bank, transfer: Transfer) {
  transfer.status = "COMPLETED";
  bank.settleAt.delete(transfer.id);
  debit(bank, transfer);
  notify(bank, transfer);
}

function decide(
  bank: Bank,
  body: NewTransfer,
  forced: string | undefined,
): [TransferStatus, string?] {
  const from = bank.accounts.find((a) => a.accountNumber === body.fromAccount);
  const amount = toSatang(body.amount);
  if (!from) throw new Refusal(403, "NOT_YOUR_ACCOUNT");
  if (
    !/^\d{10}$/.test(body.toAccount) ||
    body.toAccount === body.fromAccount ||
    !amount
  )
    throw new Refusal(400, "INVALID_TRANSFER");
  if (from.status === "FROZEN") return ["FAILED", "ACCOUNT_FROZEN"];
  if (amount > toSatang(from.balance)!) return ["FAILED", "INSUFFICIENT_FUNDS"];
  if (forced === "FAILED" || (!forced && amount % 100n === 13n))
    return ["FAILED", "INSUFFICIENT_FUNDS"];
  if (forced === "UNKNOWN" || (!forced && amount % 100n === 14n))
    return ["UNKNOWN"];
  return ["COMPLETED"];
}

async function createTransfer(
  bank: Bank,
  request: Request,
): Promise<[number, unknown]> {
  const text = await request.text();
  const key = request.headers.get("idempotency-key");
  if (!key) throw new Refusal(400, "IDEMPOTENCY_KEY_MISSING");

  const known = bank.answers.get(key);
  if (known) {
    if (known.body !== text) throw new Refusal(422, "IDEMPOTENCY_KEY_REUSED");
    if (!known.answer) throw new Refusal(409, "REQUEST_IN_PROGRESS");
    return known.answer;
  }
  const entry: { body: string; answer?: [number, unknown] } = { body: text };
  bank.answers.set(key, entry);
  try {
    await wait(1100);
    const body = JSON.parse(text) as NewTransfer;
    const forced = request.headers.get("x-mock-outcome") ?? undefined;
    const [status, failureCode] = decide(bank, body, forced);
    const transfer: Transfer = {
      id: `t-${1003 + bank.transfers.length}`,
      fromAccount: body.fromAccount,
      toAccount: body.toAccount,
      amount: toAmount(toSatang(body.amount)!),
      note: body.note ?? "",
      status,
      ...(failureCode ? { failureCode } : {}),
      createdAt: new Date().toISOString(),
    };
    bank.transfers.unshift(transfer);
    if (status === "COMPLETED") debit(bank, transfer);
    if (status === "UNKNOWN")
      bank.settleAt.set(transfer.id, Date.now() + 20_000);
    notify(bank, transfer);
    const { id } = transfer;
    entry.answer = [
      status === "UNKNOWN" ? 202 : 201,
      { id, status, failureCode },
    ];
    return entry.answer;
  } catch (error) {
    bank.answers.delete(key);
    throw error;
  }
}

async function openAccount(
  bank: Bank,
  request: Request,
): Promise<[number, unknown]> {
  const { type, initialDeposit } = JSON.parse(await request.text()) as Record<
    string,
    string
  >;
  const deposit = toSatang(initialDeposit ?? "");
  if (deposit === null || deposit < 50_000n)
    throw new Refusal(400, "DEPOSIT_TOO_SMALL");
  const account = {
    accountNumber: String(1000000041 + bank.accounts.length * 8),
    name: type === "CURRENT" ? "New current" : "New savings",
    type: type === "CURRENT" ? ("CURRENT" as const) : ("SAVINGS" as const),
    status: "ACTIVE" as const,
    balance: toAmount(deposit),
    openedAt: new Date().toISOString(),
  };
  bank.accounts.push(account);
  return [201, account];
}

async function answer(
  bank: Bank,
  request: Request,
  path: string,
): Promise<[number, unknown]> {
  for (const transfer of bank.transfers)
    if ((bank.settleAt.get(transfer.id) ?? Infinity) < Date.now())
      settle(bank, transfer);

  switch (`${request.method} ${path}`) {
    case "GET /accounts":
      return [200, bank.accounts];
    case "POST /accounts":
      return openAccount(bank, request);
    case "GET /payees":
      return [200, payees];
    case "GET /transfers":
      return [200, bank.transfers];
    case "POST /transfers":
      return createTransfer(bank, request);
    case "GET /notifications":
      return [200, bank.notifications];
    case "POST /notifications/read":
      for (const notification of bank.notifications) notification.read = true;
      return [200, {}];
    case "POST /mock/settle":
      for (const transfer of bank.transfers)
        if (transfer.status === "UNKNOWN") settle(bank, transfer);
      return [200, {}];
  }
  const id = /^\/transfers\/([\w-]+)$/.exec(path)?.[1];
  const found = bank.transfers.find((transfer) => transfer.id === id);
  if (request.method === "GET" && found) return [200, found];
  throw new Refusal(404, "NOT_FOUND");
}

export async function fakeBank(request: Request, path: string) {
  const { bank, newSession } = bankFor(request);
  let status: number;
  let body: unknown;
  try {
    [status, body] = await answer(bank, request, path);
  } catch (error) {
    [status, body] =
      error instanceof Refusal
        ? [error.status, { code: error.code }]
        : [500, { code: "INTERNAL_ERROR" }];
  }
  const headers = new Headers({ "Cache-Control": "no-store" });
  if (newSession)
    headers.set(
      "Set-Cookie",
      `mock_session=${newSession}; Path=/; HttpOnly; SameSite=Lax`,
    );
  return Response.json(body, { status, headers });
}
