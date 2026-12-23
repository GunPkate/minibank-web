import { cn } from "@/utils/cn";

export function Timeline({
  steps,
}: {
  steps: { title: string; text: string; tone: string }[];
}) {
  return (
    <ol className="flex flex-col gap-4">
      {steps.map(({ title, text, tone }) => (
        <li key={title} className="flex gap-3">
          <span
            aria-hidden="true"
            className={cn("mt-1 size-3 shrink-0 rounded-full", tone)}
          />
          <div>
            <p className="text-body font-medium text-ink-strong">{title}</p>
            <p className="text-caption text-ink-muted">{text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
