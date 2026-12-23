"use client";

import { useRouter } from "next/navigation";
import { EmptyMessage, Loaded } from "@/components/shared/states";
import { Button } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { useBank } from "@/hooks/use-bank";
import { AccountCard } from "./account-card";

export function AccountCards() {
  const { accounts } = useBank();
  const router = useRouter();
  return (
    <section className="flex flex-col gap-4">
      <CardHeader title="Your accounts">
        <Button variant="link" onClick={() => router.push("/accounts")}>
          See all accounts
        </Button>
      </CardHeader>
      <Loaded resource={accounts}>
        {(list) =>
          list.length === 0 ? (
            <Card>
              <EmptyMessage title="No accounts yet">
                Open your first account to start.
              </EmptyMessage>
            </Card>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 md:gap-6 xl:grid-cols-3">
              {list.map((account) => (
                <AccountCard key={account.accountNumber} account={account} />
              ))}
            </div>
          )
        }
      </Loaded>
    </section>
  );
}
