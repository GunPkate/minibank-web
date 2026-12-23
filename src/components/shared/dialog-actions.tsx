import type { ReactNode } from "react";

/** Buttons at the bottom of a dialog, same width, main action last. */
export function DialogActions({ children }: { children: ReactNode }) {
  return (
    <div className="flex gap-2 border-t border-line-soft p-5 *:flex-1 md:p-6">
      {children}
    </div>
  );
}
