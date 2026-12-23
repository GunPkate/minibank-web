"use client";

import { Dialog } from "@base-ui/react/dialog";
import { useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Header } from "./header";
import { Sidebar } from "./sidebar";

export function AppLayout({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="flex min-h-dvh">
      <aside className="sticky top-0 hidden h-dvh w-72.5 shrink-0 flex-col border-e border-line bg-surface-field xl:flex">
        <Sidebar />
      </aside>
      <Dialog.Root open={menuOpen} onOpenChange={setMenuOpen}>
        <Dialog.Portal>
          <Dialog.Backdrop className="fixed inset-0 z-40 bg-backdrop xl:hidden" />
          <Dialog.Popup className="fixed inset-y-0 start-0 z-50 flex w-72.5 max-w-full flex-col border-e border-line bg-surface-field transition-transform data-ending-style:-translate-x-full data-starting-style:-translate-x-full motion-reduce:transition-none xl:hidden rtl:data-ending-style:translate-x-full rtl:data-starting-style:translate-x-full">
            <Dialog.Title className="sr-only">Menu</Dialog.Title>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Close menu"
              className="absolute end-3 top-3"
              onClick={() => setMenuOpen(false)}
            >
              <Icon name="close" />
            </Button>
            <Sidebar onNavigate={() => setMenuOpen(false)} />
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
      <div className="flex min-w-0 flex-1 flex-col">
        <Header onOpenMenu={() => setMenuOpen(true)} />
        <main className="mx-auto w-full max-w-screen-2xl flex-1 p-4 md:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
