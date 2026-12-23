import type { Account } from "@/api/types";
import { StatusBadge } from "@/components/shared/status-badge";
import { Cell } from "@/components/ui/table";
import { formatDate } from "@/utils/format";
import { formatBaht } from "@/utils/money";

export function AccountRow({ account }: { account: Account }) {
  return (
    <tr>
      <Cell>
        <p className="font-medium whitespace-nowrap text-ink-strong">
          {account.name}
        </p>
        <p className="text-caption text-ink-muted">
          {account.type === "SAVINGS" ? "Savings" : "Current"}
        </p>
      </Cell>
      <Cell className="tabular-nums">{account.accountNumber}</Cell>
      <Cell className="whitespace-nowrap">{formatDate(account.openedAt)}</Cell>
      <Cell>
        <StatusBadge status={account.status} />
      </Cell>
      <Cell className="text-end font-medium text-ink-strong tabular-nums">
        {formatBaht(account.balance)}
      </Cell>
    </tr>
  );
}
