import type { Metadata } from "next";
import { connection } from "next/server";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: { template: "%s | My app", default: "My app" },
};

export default async function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  // Every page is made per request: the security nonce in proxy.ts needs it
  await connection();
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
