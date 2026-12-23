import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/utils/cn";

const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border text-body font-medium whitespace-nowrap transition-colors disabled:cursor-not-allowed disabled:opacity-60",
  {
    variants: {
      variant: {
        primary:
          "border-transparent bg-brand-500 text-white shadow-control hover:bg-brand-600",
        outline:
          "border-line-control bg-surface-card text-ink shadow-control hover:bg-surface-hover",
        ghost: "border-transparent text-ink-muted hover:bg-surface-hover",
        link: "border-transparent text-brand-ink underline-offset-4 hover:underline",
      },
      size: {
        sm: "h-9 px-3",
        md: "h-10 px-4",
        icon: "size-10",
        link: "h-auto",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

type ButtonProps = ComponentProps<"button"> &
  VariantProps<typeof buttonVariants>;

export function Button({
  variant,
  size,
  className,
  type = "button",
  ...props
}: ButtonProps) {
  const usedSize = variant === "link" ? "link" : size;
  return (
    <button
      type={type}
      className={cn(buttonVariants({ variant, size: usedSize }), className)}
      {...props}
    />
  );
}
