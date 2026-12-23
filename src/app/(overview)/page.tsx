import type { Metadata } from "next";
import { AccountCards } from "./_sections/account-cards";
import { BalanceSummary } from "./_sections/balance-summary";
import { LatestNotifications } from "./_sections/latest-notifications";
import { PendingNotice } from "./_sections/pending-notice";
import { RecentTransfers } from "./_sections/recent-transfers";

export const metadata: Metadata = { title: "Overview" };

export default function OverviewPage() {
  return (
    <div className="grid grid-cols-12 gap-4 md:gap-6">
      <div className="col-span-12">
        <BalanceSummary />
      </div>
      <div className="col-span-12">
        <AccountCards />
      </div>
      <div className="col-span-12 xl:col-span-7">
        <RecentTransfers />
      </div>
      <div className="col-span-12 flex flex-col gap-4 md:gap-6 xl:col-span-5">
        <PendingNotice />
        <LatestNotifications />
      </div>
    </div>
  );
}
