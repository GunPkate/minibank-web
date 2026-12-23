"use client";

import { Tabs } from "@base-ui/react/tabs";
import { EmptyMessage, Loaded } from "@/components/shared/states";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Table } from "@/components/ui/table";
import { useBank } from "@/hooks/use-bank";
import { useFilters, type Filters } from "@/hooks/use-filters";
import { filterTransfers } from "./filter";
import { HistoryFilters } from "./history-filters";
import { TransferRow } from "./transfer-row";

const columns = [
  { title: "Date" },
  { title: "From and to" },
  { title: "Status" },
  { title: "Amount", end: true },
  { title: "Details", hidden: true },
];

export function TransferHistory() {
  const { transfers } = useBank();
  const { filters, change, clear } = useFilters();
  return (
    <Card className="overflow-hidden">
      <Tabs.Root
        value={filters.status}
        onValueChange={(status: Filters["status"]) => change({ status })}
      >
        <HistoryFilters />
        <Tabs.Panel value={filters.status} tabIndex={-1}>
          <Loaded resource={transfers} lines={8} className="m-5">
            {(all) => {
              const shown = filterTransfers(all, filters);
              return (
                <>
                  {all.length === 0 ? (
                    <EmptyMessage title="No transfers yet">
                      Your transfers appear here.
                    </EmptyMessage>
                  ) : shown.length === 0 ? (
                    <EmptyMessage title="No transfers match these filters">
                      Try another status or clear the search.
                      <Button variant="outline" onClick={clear}>
                        Clear filters
                      </Button>
                    </EmptyMessage>
                  ) : (
                    <Table label="Transfers table" columns={columns}>
                      {shown.map((transfer) => (
                        <TransferRow key={transfer.id} transfer={transfer} />
                      ))}
                    </Table>
                  )}
                  <p
                    role="status"
                    className="border-t border-line-soft px-5 py-3 text-body text-ink-muted md:px-6"
                  >
                    {`${shown.length} of ${all.length} transfers`}
                  </p>
                </>
              );
            }}
          </Loaded>
        </Tabs.Panel>
      </Tabs.Root>
    </Card>
  );
}
