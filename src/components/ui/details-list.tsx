import type { ReactNode } from "react";

export function DetailsList({ children }: { children: ReactNode }) {
  return (
    <dl className="divide-y divide-line-soft rounded-xl border border-line text-body">
      {children}
    </dl>
  );
}

export function DetailsRow({
  label,
  title,
  children,
}: {
  label: string;
  title?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex justify-between gap-4 px-4 py-3">
      <dt className="shrink-0 text-ink-muted">{label}</dt>
      <dd
        title={title}
        className="min-w-0 text-end font-medium break-words text-ink-strong tabular-nums"
      >
        {children}
      </dd>
    </div>
  );
}
