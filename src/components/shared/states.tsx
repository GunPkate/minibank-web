"use client";

import type { ReactNode } from "react";
import { ApiError } from "@/api/client";
import { errorMessage } from "@/api/messages";
import { Button } from "@/components/ui/button";
import type { Resource } from "@/hooks/use-resource";
import { cn } from "@/utils/cn";

/** What happened, what to do next, and the reference for support (FR-40). */
export function ErrorMessage({
  error,
  className,
  children,
}: {
  error: unknown;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div
      role="alert"
      className={cn(
        "flex flex-col items-start gap-2 rounded-xl bg-danger-soft p-4 text-body text-danger-ink",
        className,
      )}
    >
      <p>{errorMessage(error)}</p>
      {error instanceof ApiError && (
        <p className="text-caption break-all">
          Reference for support: {error.correlationId}
        </p>
      )}
      {children}
    </div>
  );
}

export function EmptyMessage({
  title,
  children,
}: {
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center gap-1 px-5 py-12 text-center">
      <p className="text-body font-medium text-ink-strong">{title}</p>
      <div className="flex flex-col items-center gap-3 text-body text-ink-muted">
        {children}
      </div>
    </div>
  );
}

/** Shows loading and error for one resource, and the content when ready. */
export function Loaded<T>({
  resource,
  lines = 3,
  className,
  children,
}: {
  resource: Resource<T>;
  lines?: number;
  className?: string;
  children: (data: T) => ReactNode;
}) {
  if (resource.data !== undefined) return children(resource.data);
  if (resource.error !== undefined)
    return (
      <ErrorMessage error={resource.error} className={className}>
        <Button variant="outline" size="sm" onClick={resource.reload}>
          Try again
        </Button>
      </ErrorMessage>
    );
  return (
    <div role="status" className={cn("flex flex-col gap-3", className)}>
      <span className="sr-only">Loading…</span>
      {Array.from({ length: lines }, (_, index) => (
        <div
          key={index}
          className="h-12 animate-pulse rounded-lg bg-surface-hover motion-reduce:animate-none"
        />
      ))}
    </div>
  );
}
