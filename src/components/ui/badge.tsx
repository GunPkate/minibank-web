import { cva, type VariantProps } from "class-variance-authority";
import type { ReactNode } from "react";
import { cn } from "@/utils/cn";
import { Icon, type IconName } from "./icon";

const badgeVariants = cva(
  "inline-flex w-fit items-center gap-1 rounded-full px-2 py-0.5 text-caption font-medium whitespace-nowrap",
  {
    variants: {
      color: {
        success: "bg-success-soft text-success-ink",
        danger: "bg-danger-soft text-danger-ink",
        warning: "bg-warning-soft text-warning-ink",
        brand: "bg-brand-soft text-brand-ink",
        neutral: "bg-surface-hover text-ink",
      },
    },
    defaultVariants: { color: "neutral" },
  },
);

export function Badge({
  color,
  icon,
  className,
  children,
}: VariantProps<typeof badgeVariants> & {
  icon?: IconName;
  className?: string;
  children: ReactNode;
}) {
  return (
    <span className={cn(badgeVariants({ color }), className)}>
      {icon && <Icon name={icon} className="size-3" />}
      {children}
    </span>
  );
}
