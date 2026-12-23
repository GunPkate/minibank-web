"use client";

import { useId, type ComponentProps, type ReactNode } from "react";
import { cn } from "@/utils/cn";

const control =
  "h-11 w-full rounded-lg border border-line-control bg-surface-field px-4 text-body text-ink-strong placeholder:text-ink-faint aria-invalid:border-danger";

interface FieldProps {
  label: string;
  error?: string;
  hint?: ReactNode;
}

function useFieldIds(id: string | undefined, { error, hint }: FieldProps) {
  const own = useId();
  const controlId = id ?? own;
  const messageId = `${controlId}-message`;
  return {
    controlId,
    messageId,
    describedBy: error || hint ? messageId : undefined,
  };
}

function Message({
  id,
  error,
  hint,
}: { id: string } & Omit<FieldProps, "label">) {
  if (error)
    return (
      <p id={id} role="alert" className="text-caption text-danger-ink">
        {error}
      </p>
    );
  if (hint)
    return (
      <p id={id} className="text-caption text-ink-muted">
        {hint}
      </p>
    );
  return null;
}

export function InputField({
  label,
  error,
  hint,
  prefix,
  id,
  className,
  children,
  ...props
}: Omit<ComponentProps<"input">, "prefix"> & FieldProps & { prefix?: string }) {
  const ids = useFieldIds(id, { label, error, hint });
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={ids.controlId} className="text-body font-medium text-ink">
        {label}
      </label>
      <div className="relative">
        {prefix && (
          <span className="pointer-events-none absolute inset-y-0 start-4 flex items-center text-body text-ink-muted">
            {prefix}
          </span>
        )}
        <input
          id={ids.controlId}
          aria-invalid={error ? true : undefined}
          aria-describedby={ids.describedBy}
          className={cn(control, prefix && "ps-8", className)}
          {...props}
        />
      </div>
      <Message id={ids.messageId} error={error} hint={hint} />
      {children}
    </div>
  );
}

export function SelectField({
  label,
  hint,
  error,
  id,
  className,
  ...props
}: ComponentProps<"select"> & FieldProps) {
  const ids = useFieldIds(id, { label, error, hint });
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={ids.controlId} className="text-body font-medium text-ink">
        {label}
      </label>
      <select
        id={ids.controlId}
        aria-describedby={ids.describedBy}
        className={cn(control, className)}
        {...props}
      />
      <Message id={ids.messageId} error={error} hint={hint} />
    </div>
  );
}

/** Search box without a visible label. The placeholder repeats the label. */
export function SearchInput({
  label,
  className,
  ...props
}: ComponentProps<"input"> & { label: string }) {
  return (
    <input
      type="search"
      aria-label={label}
      placeholder={label}
      className={cn(control, "h-10", className)}
      {...props}
    />
  );
}
