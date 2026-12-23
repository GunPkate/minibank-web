"use client";

import { usePathname, useRouter } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Icon } from "@/components/ui/icon";
import { useBank } from "@/hooks/use-bank";
import { cn } from "@/utils/cn";
import { pages } from "./pages";

/** Logo, main navigation and customer. Used beside the page and in the menu. */
export function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const router = useRouter();
  const { notifications } = useBank();
  const unread = notifications.data?.filter((n) => !n.read).length ?? 0;

  return (
    <>
      <div className="flex h-16 items-center gap-3 px-6">
        <span className="flex size-9 items-center justify-center rounded-lg bg-brand-500 text-white">
          <Icon name="bank" />
        </span>
        <span className="text-page font-semibold text-ink-strong">
          mini-bank
        </span>
      </div>
      <nav aria-label="Main" className="flex flex-1 flex-col gap-1 px-5 py-4">
        {pages.map(({ path, name, icon }) => {
          const current = path === pathname;
          return (
            <button
              key={path}
              type="button"
              aria-current={current ? "page" : undefined}
              onClick={() => {
                router.push(path);
                onNavigate?.();
              }}
              className={cn(
                "flex h-11 items-center gap-3 rounded-lg px-3 text-body font-medium",
                current
                  ? "bg-brand-soft text-brand-ink"
                  : "text-ink hover:bg-surface-hover",
              )}
            >
              <Icon name={icon} />
              {name}
              {path === "/notifications" && unread > 0 && (
                <Badge color="brand" className="ms-auto">
                  {unread}
                  <span className="sr-only"> unread</span>
                </Badge>
              )}
            </button>
          );
        })}
      </nav>
      <div className="flex items-center gap-3 border-t border-line p-5">
        <span
          aria-hidden="true"
          className="flex size-10 shrink-0 items-center justify-center rounded-full bg-surface-hover text-body font-medium text-ink"
        >
          AC
        </span>
        <div className="min-w-0">
          <p className="truncate text-body font-medium text-ink-strong">
            Alice Customer
          </p>
          <p className="truncate text-caption text-ink-muted">
            alice@minibank.local
          </p>
        </div>
      </div>
    </>
  );
}
