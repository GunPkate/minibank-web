"use client";

import { Dialog as Base } from "@base-ui/react/dialog";
import type { ReactNode, RefObject } from "react";
import { cn } from "@/utils/cn";
import { Button } from "./button";
import { Icon } from "./icon";

interface DialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  /** "drawer" slides in from the end side, "center" sits in the middle. */
  placement?: "center" | "drawer";
  /** Blocks Escape, the backdrop and the close button. */
  locked?: boolean;
  initialFocus?: RefObject<HTMLElement | null>;
  children: ReactNode;
}

export function Dialog({
  open,
  onClose,
  title,
  description,
  placement = "center",
  locked = false,
  initialFocus,
  children,
}: DialogProps) {
  return (
    <Base.Root
      open={open}
      onOpenChange={(next) => {
        if (!next && !locked) onClose();
      }}
    >
      <Base.Portal>
        <Base.Backdrop className="fixed inset-0 z-40 bg-backdrop transition-opacity data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none" />
        <Base.Popup
          initialFocus={initialFocus}
          className={cn(
            "fixed z-50 flex w-full flex-col overflow-y-auto border-line bg-surface-overlay shadow-overlay transition motion-reduce:transition-none",
            placement === "drawer"
              ? "inset-y-0 end-0 max-w-md border-s data-ending-style:translate-x-full data-starting-style:translate-x-full rtl:data-ending-style:-translate-x-full rtl:data-starting-style:-translate-x-full"
              : "inset-x-0 top-1/2 mx-auto max-h-dvh max-w-md -translate-y-1/2 rounded-2xl border data-ending-style:opacity-0 data-starting-style:opacity-0",
          )}
        >
          <div className="flex items-start justify-between gap-4 p-5 md:p-6">
            <div className="flex flex-col gap-1">
              <Base.Title className="text-title font-semibold text-ink-strong">
                {title}
              </Base.Title>
              {description && (
                <Base.Description className="text-body text-ink-muted">
                  {description}
                </Base.Description>
              )}
            </div>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Close"
              disabled={locked}
              onClick={onClose}
            >
              <Icon name="close" />
            </Button>
          </div>
          {children}
        </Base.Popup>
      </Base.Portal>
    </Base.Root>
  );
}
