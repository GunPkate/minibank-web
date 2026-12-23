"use client";

/** Shown when a page breaks. The error itself is never shown. */
export default function PageError({ reset }: { reset: () => void }) {
  return (
    <main className="flex flex-col items-center gap-3 px-5 py-16 text-center">
      <h1 className="text-page font-semibold text-ink-strong">
        Something went wrong on our side
      </h1>
      <button
        type="button"
        onClick={reset}
        className="h-10 rounded-lg bg-brand-500 px-4 text-body font-medium text-white hover:bg-brand-600"
      >
        Try again
      </button>
    </main>
  );
}
