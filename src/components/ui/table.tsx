import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/utils/cn";

/** Scrolls sideways inside its card on small screens. */
export function Table({
  label,
  columns,
  className,
  children,
}: {
  label: string;
  /** Column titles. `end` puts the column on the end side. */
  columns: { title: string; end?: boolean; hidden?: boolean }[];
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      role="region"
      aria-label={label}
      tabIndex={0}
      className="relative overflow-x-auto"
    >
      <table className={cn("w-full text-body", className)}>
        <thead className="border-y border-line-soft">
          <tr>
            {columns.map(({ title, end, hidden }) => (
              <th
                key={title}
                scope="col"
                className={cn(
                  "px-5 py-3 text-caption font-medium text-ink-muted md:px-6",
                  end ? "text-end" : "text-start",
                )}
              >
                {hidden ? <span className="sr-only">{title}</span> : title}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line-soft">{children}</tbody>
      </table>
    </div>
  );
}

export function Cell({ className, ...props }: ComponentProps<"td">) {
  return <td className={cn("px-5 py-3 md:px-6", className)} {...props} />;
}
