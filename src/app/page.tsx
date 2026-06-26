import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { MetricCard } from "@/components/metric-card";
import { NotificationList } from "@/components/notification-list";
import { ShipmentTable } from "@/components/shipment-table";
import {
  formatCurrency,
  getDashboardMetrics,
  notifications,
  quoteRequests,
  shipments,
} from "@/lib/mock-data";
import { StatusBadge } from "@/components/status-badge";

export default function DashboardPage() {
  const metrics = getDashboardMetrics();

  return (
    <AppShell
      actions={
        <Link
          className="relative hidden min-h-9 items-center rounded-md bg-emerald-700 px-3 py-2 text-sm font-semibold text-white hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 sm:inline-flex"
          href="/quote"
        >
          <span
            aria-hidden="true"
            className="pointer-fine:hidden absolute top-1/2 left-1/2 size-[max(100%,3rem)] -translate-1/2"
          />
          New quote
        </Link>
      }
      eyebrow="Customer portal"
      title="Transport command center"
    >
      <div className="@container">
        <div className="grid gap-5 @2xl:grid-cols-2 @5xl:grid-cols-4">
          <MetricCard
            detail="Carrier assigned or actively moving."
            label="Active shipments"
            value={metrics.activeShipments}
          />
          <MetricCard
            detail="Quotes that need pricing or approval."
            label="Pending quotes"
            value={metrics.pendingQuotes}
          />
          <MetricCard
            detail="VIN, condition, and transport preferences stored."
            label="Vehicles"
            value={metrics.vehiclesOnFile}
          />
          <MetricCard
            detail="Booked revenue currently in motion."
            label="In-flight value"
            value={formatCurrency(metrics.revenueInFlightCents)}
          />
        </div>
      </div>

      <div className="mt-6 grid gap-5 xl:grid-cols-[1fr_360px]">
        <ShipmentTable shipments={shipments} />
        <div className="space-y-5">
          <section className="rounded-lg bg-white p-5 ring-1 ring-zinc-950/10">
            <h3 className="text-lg font-semibold text-zinc-950">
              Quote approvals
            </h3>
            <div className="mt-4 space-y-4">
              {quoteRequests.map((quote) => (
                <article
                  className="rounded-md bg-zinc-50 p-4 ring-1 ring-zinc-950/10"
                  key={quote.id}
                >
                  <div className="flex items-center justify-between gap-3">
                    <StatusBadge status={quote.status} />
                    <p className="text-base/7 font-medium text-zinc-500 sm:text-sm/6">
                      {quote.id}
                    </p>
                  </div>
                  <p className="mt-3 text-base/7 font-semibold text-zinc-950 sm:text-sm/6">
                    {quote.originCity}, {quote.originState} to{" "}
                    {quote.destinationCity}, {quote.destinationState}
                  </p>
                  <p className="mt-2 text-base/7 text-zinc-600 sm:text-sm/6">
                    {quote.notes}
                  </p>
                  {quote.quotedPriceCents && (
                    <p className="mt-3 text-xl font-semibold tracking-tight text-zinc-950 tabular-nums">
                      {formatCurrency(quote.quotedPriceCents)}
                    </p>
                  )}
                </article>
              ))}
            </div>
          </section>
          <NotificationList notifications={notifications} />
        </div>
      </div>
    </AppShell>
  );
}
