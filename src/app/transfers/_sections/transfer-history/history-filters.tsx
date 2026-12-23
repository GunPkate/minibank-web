"use client";

import { Tabs } from "@base-ui/react/tabs";
import { SearchInput } from "@/components/ui/field";
import { useBank } from "@/hooks/use-bank";
import { useFilters } from "@/hooks/use-filters";
import { maskAccount } from "@/utils/format";

const tabs = [
  { value: "ALL", name: "All" },
  { value: "COMPLETED", name: "Completed" },
  { value: "UNKNOWN", name: "Being confirmed" },
  { value: "FAILED", name: "Failed" },
];

export function HistoryFilters() {
  const { accounts } = useBank();
  const { filters, change } = useFilters();
  return (
    <div className="flex flex-col gap-4 p-5 md:p-6 xl:flex-row xl:items-center xl:justify-between">
      <Tabs.List
        aria-label="Filter by status"
        className="flex max-w-full gap-1 overflow-x-auto rounded-lg bg-surface-hover p-1"
      >
        {tabs.map(({ value, name }) => (
          <Tabs.Tab
            key={value}
            value={value}
            className="h-9 shrink-0 rounded-lg px-3 text-body font-medium text-ink -outline-offset-2 data-active:bg-surface-overlay data-active:text-ink-strong data-active:shadow-control"
          >
            {name}
          </Tabs.Tab>
        ))}
      </Tabs.List>
      <div className="flex flex-col gap-2 md:flex-row">
        <SearchInput
          label="Search by account or amount"
          className="md:w-72"
          value={filters.search}
          onChange={(event) => change({ search: event.target.value })}
        />
        <select
          aria-label="Filter by account"
          value={filters.account}
          onChange={(event) => change({ account: event.target.value })}
          className="h-10 rounded-lg border border-line-control bg-surface-field px-3 text-body text-ink-strong"
        >
          <option value="">All accounts</option>
          {accounts.data?.map((account) => (
            <option key={account.accountNumber} value={account.accountNumber}>
              {account.name} ({maskAccount(account.accountNumber)})
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
