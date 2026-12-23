import type { IconName } from "@/components/ui/icon";

export const pages: { path: string; name: string; icon: IconName }[] = [
  { path: "/", name: "Overview", icon: "overview" },
  { path: "/accounts", name: "Accounts", icon: "wallet" },
  { path: "/transfers", name: "Transfers", icon: "transfer" },
  { path: "/notifications", name: "Notifications", icon: "bell" },
];
