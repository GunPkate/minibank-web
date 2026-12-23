"use client";

import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { TransferStatus } from "@/api/types";

export interface Filters {
  status: TransferStatus | "ALL";
  search: string;
  account: string;
}

const noFilters: Filters = { status: "ALL", search: "", account: "" };

const FiltersContext = createContext<{
  filters: Filters;
  change: (part: Partial<Filters>) => void;
  clear: () => void;
} | null>(null);

export function useFilters() {
  const value = useContext(FiltersContext);
  if (!value) throw new Error("useFilters needs a FiltersProvider");
  return value;
}

/**
 * Shared by the header search and the history. Kept in memory and not in the
 * address, because a search can hold an account number.
 */
export function FiltersProvider({ children }: { children: ReactNode }) {
  const [filters, setFilters] = useState(noFilters);
  const value = useMemo(
    () => ({
      filters,
      change: (part: Partial<Filters>) =>
        setFilters((old) => ({ ...old, ...part })),
      clear: () => setFilters(noFilters),
    }),
    [filters],
  );
  return <FiltersContext value={value}>{children}</FiltersContext>;
}
