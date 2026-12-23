"use client";

import { Loaded } from "@/components/shared/states";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { useBank } from "@/hooks/use-bank";
import { useOverlays } from "@/hooks/use-overlays";
import { formatBaht, sumAmounts } from "@/utils/money";

export function BalanceSummary() {
  const { accounts } = useBank();
  const { openTransfer, openAccountDialog } = useOverlays();
  return (
    <Card className="flex flex-col gap-5 p-5 md:flex-row md:items-end md:justify-between md:p-6">
      <Loaded resource={accounts} lines={2} className="flex-1">
        {(list) => (
          <div className="flex flex-col gap-1">
            <p className="text-body text-ink-muted">
              Total balance across {list.length}{" "}
              {list.length === 1 ? "account" : "accounts"}
            </p>
            <p className="text-display-md font-semibold text-ink-strong tabular-nums">
              {formatBaht(sumAmounts(list.map((a) => a.balance)))}
            </p>
            <p className="text-body text-ink-muted">
              Transfers being confirmed are not taken off yet.
            </p>
          </div>
        )}
      </Loaded>
      <div className="flex flex-wrap gap-2">
        <Button onClick={() => openTransfer()}>
          <Icon name="send" />
          Transfer money
        </Button>
        <Button variant="outline" onClick={openAccountDialog}>
          <Icon name="plus" />
          Open account
        </Button>
      </div>
    </Card>
  );
}
