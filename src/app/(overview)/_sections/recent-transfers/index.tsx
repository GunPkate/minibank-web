"use client";

import { useRouter } from "next/navigation";
import { EmptyMessage, Loaded } from "@/components/shared/states";
import { Button } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { useBank } from "@/hooks/use-bank";
import { TransferItem } from "./transfer-item";

export function RecentTransfers() {
  const { transfers } = useBank();
  const router = useRouter();
  return (
    <Card className="overflow-hidden">
      <div className="border-b border-line-soft p-5 md:p-6">
        <CardHeader title="Recent transfers">
          <Button variant="link" onClick={() => router.push("/transfers")}>
            View history
          </Button>
        </CardHeader>
      </div>
      <Loaded resource={transfers} lines={5} className="m-5">
        {(list) =>
          list.length === 0 ? (
            <EmptyMessage title="No transfers yet">
              Your transfers appear here.
            </EmptyMessage>
          ) : (
            <ul className="divide-y divide-line-soft">
              {list.slice(0, 5).map((transfer) => (
                <TransferItem key={transfer.id} transfer={transfer} />
              ))}
            </ul>
          )
        }
      </Loaded>
    </Card>
  );
}
