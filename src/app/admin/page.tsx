import { AdminWorkQueue } from "@/components/admin-work-queue";
import { AppShell } from "@/components/app-shell";
import { MetricCard } from "@/components/metric-card";
import { adminQueue, quoteRequests, shipments } from "@/lib/mock-data";

export default function AdminPage() {
  return (
    <AppShell eyebrow="Admin dashboard" title="Operations control">
      <div className="@container">
        <div className="grid gap-5 @2xl:grid-cols-2 @5xl:grid-cols-4">
          <MetricCard
            detail="Current requests inside the manual pricing window."
            label="Quote SLA"
            value="4h"
          />
          <MetricCard
            detail="Shipments needing staff review."
            label="Escalations"
            value={
              adminQueue.filter((item) => item.severity !== "normal").length
            }
          />
          <MetricCard
            detail="Customers, agents, managers, and dealers."
            label="Accounts"
            value="128"
          />
          <MetricCard
            detail="Booked shipments divided by priced quotes."
            label="Close rate"
            value={`${Math.round((shipments.length / quoteRequests.length) * 100)}%`}
          />
        </div>
      </div>
      <div className="mt-6">
        <AdminWorkQueue items={adminQueue} />
      </div>
    </AppShell>
  );
}
