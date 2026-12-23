"use client";

import { useState } from "react";
import { markAllRead } from "@/api/bank";
import { NotificationItem } from "@/components/shared/notification-item";
import { EmptyMessage, ErrorMessage, Loaded } from "@/components/shared/states";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { useToast } from "@/components/ui/toast";
import { useBank } from "@/hooks/use-bank";
import { newestFirst } from "@/utils/newest-first";

export function NotificationList() {
  const { notifications } = useBank();
  const toast = useToast();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<unknown>();
  const unread = notifications.data?.some((n) => !n.read) ?? false;

  const markRead = async () => {
    setSaving(true);
    setError(undefined);
    try {
      await markAllRead();
      notifications.reload();
      toast("All notifications marked as read");
    } catch (reason) {
      setError(reason);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Card className="overflow-hidden">
      <div className="flex flex-col gap-4 border-b border-line-soft p-5 md:p-6">
        <CardHeader title="Money in and out">
          <Button
            variant="outline"
            disabled={!unread || saving}
            onClick={() => void markRead()}
          >
            Mark all as read
          </Button>
        </CardHeader>
        {error !== undefined && <ErrorMessage error={error} />}
      </div>
      <Loaded resource={notifications} lines={5} className="m-5">
        {(list) =>
          list.length === 0 ? (
            <EmptyMessage title="No notifications yet">
              We tell you here when money moves.
            </EmptyMessage>
          ) : (
            <ul className="divide-y divide-line-soft">
              {newestFirst(list).map((notification) => (
                <li
                  key={notification.id}
                  className="flex items-start gap-3 px-5 py-4 md:px-6"
                >
                  <NotificationItem notification={notification} />
                  {!notification.read && <Badge color="brand">New</Badge>}
                </li>
              ))}
            </ul>
          )
        }
      </Loaded>
    </Card>
  );
}
