"use client";

import { usePathname, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { SearchInput } from "@/components/ui/field";
import { Icon } from "@/components/ui/icon";
import { useBank } from "@/hooks/use-bank";
import { useFilters } from "@/hooks/use-filters";
import { useOverlays } from "@/hooks/use-overlays";
import { pages } from "./pages";

export function Header({ onOpenMenu }: { onOpenMenu: () => void }) {
  const pathname = usePathname();
  const router = useRouter();
  const { notifications } = useBank();
  const { filters, change } = useFilters();
  const { openTransfer } = useOverlays();
  const title =
    pages.find((page) => page.path === pathname)?.name ?? "Page not found";
  const unread = notifications.data?.some((n) => !n.read);

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-2 border-b border-line bg-surface-field px-4 md:gap-3 md:px-6">
      <Button
        variant="outline"
        size="icon"
        aria-label="Open menu"
        className="xl:hidden"
        onClick={onOpenMenu}
      >
        <Icon name="menu" />
      </Button>
      <h1 className="truncate text-page font-semibold text-ink-strong">
        {title}
      </h1>
      <div className="ms-auto flex items-center gap-2">
        {pathname !== "/transfers" && (
          <SearchInput
            label="Search transfers"
            className="hidden w-64 md:block"
            value={filters.search}
            onChange={(event) => change({ search: event.target.value })}
            onKeyDown={(event) => {
              if (event.key === "Enter") router.push("/transfers");
            }}
          />
        )}
        <Button
          variant="ghost"
          size="icon"
          aria-label={unread ? "Notifications, some unread" : "Notifications"}
          className="relative"
          onClick={() => router.push("/notifications")}
        >
          <Icon name="bell" />
          {unread && (
            <span className="absolute end-2 top-2 size-2 rounded-full bg-brand-500" />
          )}
        </Button>
        <Button
          aria-label="New transfer"
          className="px-3 md:px-4"
          onClick={() => openTransfer()}
        >
          <Icon name="send" />
          <span className="hidden md:inline">New transfer</span>
        </Button>
      </div>
    </header>
  );
}
