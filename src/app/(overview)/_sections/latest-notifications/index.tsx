"use client";

import { NotificationItem } from "@/components/shared/notification-item";
import { EmptyMessage, Loaded } from "@/components/shared/states";
import { Card, CardHeader } from "@/components/ui/card";
import { useBank } from "@/hooks/use-bank";
import { newestFirst } from "@/utils/newest-first";

export function LatestNotifications() {
  const { notifications } = useBank();
  return (
    <Card className="flex flex-col gap-5 p-5 md:p-6">
      <CardHeader title="Latest notifications" />
      <Loaded resource={notifications}>
        {(list) =>
          list.length === 0 ? (
            <EmptyMessage title="No notifications yet">
              We tell you here when money moves.
            </EmptyMessage>
          ) : (
            <ul className="flex flex-col gap-4">
              {newestFirst(list)
                .slice(0, 3)
                .map((notification) => (
                  <li key={notification.id} className="flex gap-3">
                    <NotificationItem notification={notification} />
                  </li>
                ))}
            </ul>
          )
        }
      </Loaded>
    </Card>
  );
}
