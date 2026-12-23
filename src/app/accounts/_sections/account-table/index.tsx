"use client";

import { EmptyMessage, Loaded } from "@/components/shared/states";
import { Button } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { Table } from "@/components/ui/table";
import { useBank } from "@/hooks/use-bank";
import { useOverlays } from "@/hooks/use-overlays";
import { AccountRow } from "./account-row";

const columns = [
  { title: "Account" },
  { title: "Number" },
  { title: "Opened" },
  { title: "Status" },
  { title: "Balance", end: true },
];

export function AccountTable() {
  const { accounts } = useBank();
  const { openAccountDialog } = useOverlays();
  return (
    <Card className="overflow-hidden">
      <div className="p-5 md:p-6">
        <CardHeader title="Your accounts">
          <Button variant="outline" onClick={openAccountDialog}>
            <Icon name="plus" />
            Open account
          </Button>
        </CardHeader>
      </div>
      <Loaded resource={accounts} className="m-5">
        {(list) =>
          list.length === 0 ? (
            <EmptyMessage title="No accounts yet">
              Open your first account to start.
            </EmptyMessage>
          ) : (
            <Table label="Accounts table" columns={columns}>
              {list.map((account) => (
                <AccountRow key={account.accountNumber} account={account} />
              ))}
            </Table>
          )
        }
      </Loaded>
    </Card>
  );
}
