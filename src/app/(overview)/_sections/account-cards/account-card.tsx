"use client";

import type { Account } from "@/api/types";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";
import { useOverlays } from "@/hooks/use-overlays";
import { formatBaht } from "@/utils/money";

export function AccountCard({ account }: { account: Account }) {
  const { openTransfer } = useOverlays();
  const toast = useToast();
  const frozen = account.status === "FROZEN";

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(account.accountNumber);
      toast("Account number copied");
    } catch {
      toast("Could not copy. Select the number and copy it by hand");
    }
  };

  return (
    <article className="flex flex-col gap-5 rounded-2xl border border-line bg-surface-card p-5 md:p-6">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="text-subtitle font-medium text-ink-strong">
            {account.name}
          </h3>
          <p className="text-caption text-ink-muted tabular-nums">
            {account.type === "SAVINGS" ? "Savings" : "Current"}{" "}
            {account.accountNumber}
          </p>
        </div>
        <StatusBadge status={account.status} />
      </div>
      <p className="text-display-sm font-semibold text-ink-strong tabular-nums">
        {formatBaht(account.balance)}
      </p>
      <div className="flex gap-2">
        <Button
          variant="outline"
          size="sm"
          disabled={frozen}
          title={frozen ? "A frozen account can't send money" : undefined}
          onClick={() => openTransfer({ fromAccount: account.accountNumber })}
        >
          Transfer
        </Button>
        <Button variant="ghost" size="sm" onClick={() => void copy()}>
          Copy number
        </Button>
      </div>
    </article>
  );
}
