import { cn } from "@/utils/cn";

const names = ["Details", "Review", "Result"];

export function Steps({ current }: { current: number }) {
  return (
    <ol
      aria-label="Progress"
      className="flex gap-4 border-y border-line-soft px-5 py-3 text-caption font-medium md:px-6"
    >
      {names.map((name, index) => (
        <li
          key={name}
          aria-current={index + 1 === current ? "step" : undefined}
          className={cn(
            "flex items-center gap-1.5",
            index < current ? "text-ink-strong" : "text-ink-muted",
          )}
        >
          <span
            className={cn(
              "flex size-5 items-center justify-center rounded-full border",
              index < current
                ? "border-transparent bg-brand-500 text-white"
                : "border-line-control",
            )}
          >
            {index + 1}
          </span>
          {name}
        </li>
      ))}
    </ol>
  );
}
