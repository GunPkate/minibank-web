import type { Notification } from "@/api/types";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/utils/cn";
import { formatDayTime } from "@/utils/format";

const looks = {
  CREDIT: { icon: "in", tone: "bg-success-soft text-success-ink" },
  DEBIT: { icon: "out", tone: "bg-surface-hover text-ink" },
  TRANSFER_FAILED: { icon: "alert", tone: "bg-danger-soft text-danger-ink" },
  TRANSFER_PENDING: { icon: "clock", tone: "bg-warning-soft text-warning-ink" },
} as const;

export function NotificationItem({
  notification,
}: {
  notification: Notification;
}) {
  const { icon, tone } = looks[notification.type];
  return (
    <>
      <span
        className={cn(
          "flex size-10 shrink-0 items-center justify-center rounded-full",
          tone,
        )}
      >
        <Icon name={icon} />
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <p className="text-body text-ink-strong">{notification.message}</p>
        <p className="text-caption text-ink-muted">
          {formatDayTime(notification.createdAt)}
        </p>
      </div>
    </>
  );
}
