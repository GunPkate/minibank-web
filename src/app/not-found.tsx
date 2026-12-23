import type { Metadata } from "next";
import Link from "next/link";
import { EmptyMessage } from "@/components/shared/states";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <EmptyMessage title="We can't find this page">
      The address may be wrong, or the page was removed.
      <Link
        href="/"
        className="font-medium text-brand-ink underline-offset-4 hover:underline"
      >
        Back to overview
      </Link>
    </EmptyMessage>
  );
}
