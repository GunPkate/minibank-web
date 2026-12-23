import type { Metadata } from "next";
import { connection } from "next/server";
import type { ReactNode } from "react";
import { AppLayout } from "@/components/layout/app-layout";
import "./globals.css";
import { Providers } from "./providers";

export const metadata: Metadata = {
  title: { template: "%s | mini-bank", default: "mini-bank" },
  description: "Your accounts, transfers and notifications",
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
      <body>
        <Providers>
          <AppLayout>{children}</AppLayout>
        </Providers>
      </body>
    </html>
  );
}
