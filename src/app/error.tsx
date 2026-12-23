"use client";

import { EmptyMessage } from "@/components/shared/states";
import { Button } from "@/components/ui/button";

/** Shown when a page breaks. The error itself is never shown (FR-40). */
export default function PageError({ reset }: { reset: () => void }) {
  return (
    <EmptyMessage title="Something went wrong on our side">
      Your money is safe. Try again in a minute.
      <Button variant="outline" onClick={reset}>
        Try again
      </Button>
    </EmptyMessage>
  );
}
