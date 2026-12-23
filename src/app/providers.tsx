"use client";

import type { ReactNode } from "react";
import { OverlaysProvider } from "@/components/shared/overlays";
import { ToastProvider } from "@/components/ui/toast";
import { BankProvider } from "@/hooks/use-bank";
import { FiltersProvider } from "@/hooks/use-filters";

/** Data and dialogs that stay while the customer moves between pages. */
export function Providers({ children }: { children: ReactNode }) {
  return (
    <ToastProvider>
      <BankProvider>
        <FiltersProvider>
          <OverlaysProvider>{children}</OverlaysProvider>
        </FiltersProvider>
      </BankProvider>
    </ToastProvider>
  );
}
