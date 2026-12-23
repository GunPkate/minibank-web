import type { Account, Notification, Payee, Transfer } from "@/api/types";

const at = (date: string) => new Date(`${date}+07:00`).toISOString();

export const payees: Payee[] = [
  { name: "Bob (rent)", accountNumber: "1000000032" },
  { name: "Mom", accountNumber: "1000000040" },
  { name: "Condo fee", accountNumber: "1000000057" },
];

/** A fresh copy for every visitor, so tests never affect each other. */
export function startData() {
  const accounts: Account[] = [
    [
      "1000000008",
      "Everyday savings",
      "SAVINGS",
      "ACTIVE",
      "84250.00",
      "2024-03-14",
    ],
    [
      "1000000016",
      "Current account",
      "CURRENT",
      "ACTIVE",
      "12480.50",
      "2025-01-09",
    ],
    [
      "1000000024",
      "Holiday fund",
      "SAVINGS",
      "FROZEN",
      "4200.00",
      "2025-11-02",
    ],
  ].map(([accountNumber, name, type, status, balance, opened]) => ({
    accountNumber,
    name,
    type: type as Account["type"],
    status: status as Account["status"],
    balance,
    openedAt: at(`${opened}T09:00`),
  }));

  const transfers: Transfer[] = (
    [
      [
        "t-1012",
        "2026-12-21T18:42",
        "1000000008",
        "1000000016",
        "3000.00",
        "COMPLETED",
        "Move to current",
      ],
      [
        "t-1011",
        "2026-12-21T09:15",
        "1000000016",
        "1000000057",
        "2850.00",
        "COMPLETED",
        "Condo fee December",
      ],
      [
        "t-1010",
        "2026-12-20T20:03",
        "1000000016",
        "1000000040",
        "15000.00",
        "FAILED",
        "New Year gift",
        "INSUFFICIENT_FUNDS",
      ],
      [
        "t-1009",
        "2026-12-20T12:31",
        "1000000040",
        "1000000008",
        "5000.00",
        "COMPLETED",
        "Payback",
      ],
      [
        "t-1008",
        "2026-12-19T22:47",
        "1000000024",
        "1000000016",
        "800.00",
        "FAILED",
        "",
        "ACCOUNT_FROZEN",
      ],
      [
        "t-1007",
        "2026-12-19T19:20",
        "1000000008",
        "1000000032",
        "1500.00",
        "UNKNOWN",
        "Utilities share",
      ],
      [
        "t-1006",
        "2026-12-18T08:05",
        "1000000008",
        "1000000032",
        "9500.00",
        "COMPLETED",
        "Rent for December",
      ],
      [
        "t-1005",
        "2026-12-17T14:40",
        "1000000016",
        "1000000057",
        "420.00",
        "FAILED",
        "Parking",
        "ACCOUNT_SERVICE_CIRCUIT_OPEN",
      ],
      [
        "t-1004",
        "2026-12-15T10:12",
        "1000000032",
        "1000000016",
        "1200.00",
        "COMPLETED",
        "Dinner split",
      ],
      [
        "t-1003",
        "2026-12-12T17:58",
        "1000000008",
        "1000000024",
        "4200.00",
        "COMPLETED",
        "Holiday fund",
      ],
    ] as const
  ).map(
    ([
      id,
      date,
      fromAccount,
      toAccount,
      amount,
      status,
      note,
      failureCode,
    ]) => ({
      id,
      createdAt: at(date),
      fromAccount,
      toAccount,
      amount,
      status,
      note,
      ...(failureCode ? { failureCode } : {}),
    }),
  );

  const notifications: Notification[] = (
    [
      [
        "TRANSFER_FAILED",
        "2026-12-20T20:03",
        false,
        "Transfer of ฿15,000.00 to account xxxxxx0040 failed (not enough money). No money was moved.",
      ],
      [
        "CREDIT",
        "2026-12-20T12:31",
        false,
        "Received ฿5,000.00 from account xxxxxx0040",
      ],
      [
        "TRANSFER_PENDING",
        "2026-12-19T19:20",
        false,
        "Transfer of ฿1,500.00 to account xxxxxx0032 is being confirmed. We will tell you the result.",
      ],
      [
        "DEBIT",
        "2026-12-18T08:05",
        true,
        "Transferred ฿9,500.00 to account xxxxxx0032",
      ],
      [
        "CREDIT",
        "2026-12-15T10:12",
        true,
        "Received ฿1,200.00 from account xxxxxx0032",
      ],
    ] as const
  ).map(([type, date, read, message], index) => ({
    id: `n-${index + 1}`,
    type,
    message,
    read,
    createdAt: at(date),
  }));

  return { accounts, transfers, notifications };
}
