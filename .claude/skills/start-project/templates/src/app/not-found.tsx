import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex flex-col items-center gap-3 px-5 py-16 text-center">
      <h1 className="text-page font-semibold text-ink-strong">
        We can&apos;t find this page
      </h1>
      <Link
        href="/"
        className="text-body font-medium text-brand-ink underline-offset-4 hover:underline"
      >
        Back to start
      </Link>
    </main>
  );
}
