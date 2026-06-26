import Link from "next/link";
import { ArrowUpRight, CalendarClock, MapPin } from "lucide-react";
import { formatCurrency, getTimeline } from "@/lib/mock-data";
import type { Shipment } from "@/lib/types";
import { StatusBadge } from "@/components/status-badge";

export function ShipmentTable({ shipments }: { shipments: Shipment[] }) {
  return (
    <section className="rounded-lg bg-white ring-1 ring-zinc-950/10">
      <div className="border-b border-zinc-950/10 p-5">
        <h3 className="text-lg font-semibold text-zinc-950">Active shipments</h3>
        <p className="mt-1 max-w-[64ch] text-base/7 text-zinc-600 sm:text-sm/6">
          Pickup windows, delivery risk, carrier assignment, and payment state.
        </p>
      </div>
      <div className="divide-y divide-zinc-950/5">
        {shipments.map((shipment) => (
          <article className="@container p-5" key={shipment.id}>
            <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-3">
                  <StatusBadge status={shipment.status} />
                  <p className="text-base/7 font-medium text-zinc-500 sm:text-sm/6">
                    {shipment.id}
                  </p>
                </div>
                <h4 className="mt-3 text-xl font-semibold tracking-tight text-zinc-950 text-balance">
                  {shipment.originCity}, {shipment.originState} to{" "}
                  {shipment.destinationCity}, {shipment.destinationState}
                </h4>
                <div className="mt-3 grid gap-3 text-base/7 text-zinc-600 sm:grid-cols-2 sm:text-sm/6">
                  <p className="flex min-w-0 items-center gap-2">
                    <MapPin
                      aria-hidden="true"
                      className="size-5 shrink-0 stroke-emerald-700 sm:size-4"
                    />
                    {shipment.carrierName ?? "Carrier pending"}
                  </p>
                  <p className="flex min-w-0 items-center gap-2">
                    <CalendarClock
                      aria-hidden="true"
                      className="size-5 shrink-0 stroke-emerald-700 sm:size-4"
                    />
                    Delivery target{" "}
                    {new Intl.DateTimeFormat("en-US", {
                      month: "short",
                      day: "numeric",
                    }).format(new Date(shipment.deliveryWindowEnd))}
                  </p>
                </div>
                <p className="mt-3 max-w-[68ch] text-base/7 text-zinc-700 sm:text-sm/6">
                  {shipment.latestEvent}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-3 xl:flex-col xl:items-end">
                <p className="text-2xl font-semibold tracking-tight text-zinc-950 tabular-nums">
                  {formatCurrency(shipment.priceCents)}
                </p>
                <Link
                  className="relative inline-flex min-h-9 items-center gap-2 rounded-md px-3 py-2 text-sm font-semibold text-zinc-800 ring-1 ring-zinc-950/10 hover:bg-zinc-50 hover:text-emerald-700"
                  href={`/shipments?selected=${shipment.id}`}
                >
                  <span
                    aria-hidden="true"
                    className="pointer-fine:hidden absolute top-1/2 left-1/2 size-[max(100%,3rem)] -translate-1/2"
                  />
                  Details
                  <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
                </Link>
              </div>
            </div>
            <ol className="mt-5 grid gap-2 @3xl:grid-cols-7" role="list">
              {getTimeline(shipment.status).map((event) => (
                <li
                  className="rounded-md bg-zinc-50 p-3 ring-1 ring-zinc-950/10"
                  key={`${shipment.id}-${event.label}`}
                >
                  <div
                    className={`mb-2 size-2 rounded-full ${
                      event.status === "complete"
                        ? "bg-emerald-600"
                        : event.status === "current"
                          ? "bg-amber-500"
                        : event.status === "blocked"
                            ? "bg-red-500"
                            : "bg-zinc-300"
                    }`}
                  />
                  <p className="text-base/7 font-medium text-zinc-700 sm:text-sm/6">
                    {event.label}
                  </p>
                </li>
              ))}
            </ol>
          </article>
        ))}
      </div>
    </section>
  );
}
