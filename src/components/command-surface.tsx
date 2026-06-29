import Link from "next/link";
import { ArrowRight, CalendarClock, MapPin, RadioTower } from "lucide-react";
import { formatCurrency } from "@/lib/mock-data";
import type { QuoteRequest, Shipment } from "@/lib/types";

export function CommandSurface({
  shipments,
  quoteRequests,
}: {
  shipments: Shipment[];
  quoteRequests: QuoteRequest[];
}) {
  const primaryShipment = shipments[0];
  const pricedQuote = quoteRequests.find((quote) => quote.quotedPriceCents);

  return (
    <section className="relative overflow-hidden rounded-[28px] bg-white p-4 shadow-[0_28px_110px_rgba(21,24,33,0.12)] ring-1 ring-zinc-950/5 sm:p-5">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(to_right,rgba(117,167,255,0.12)_1px,transparent_1px),linear-gradient(to_bottom,rgba(117,167,255,0.10)_1px,transparent_1px)] bg-[size:44px_44px]"
      />
      <div className="relative grid gap-4 xl:grid-cols-[1.35fr_0.9fr]">
        <div className="min-h-[420px] overflow-hidden rounded-[22px] bg-[#f8fbff]/90 p-4 ring-1 ring-zinc-950/5 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 font-mono text-sm/6 font-semibold uppercase tracking-wide text-zinc-500">
              <span className="size-2 rounded-full bg-[#b7ff4a] shadow-[0_0_18px_rgba(183,255,74,0.7)]" />
              Live transport overview
            </div>
            <div className="rounded-full bg-white px-3 py-1 text-sm/6 font-medium text-zinc-500 ring-1 ring-zinc-950/5">
              3 carrier lanes online
            </div>
          </div>

          <div className="mt-5 grid gap-4 lg:grid-cols-[1fr_260px]">
            <div className="relative min-h-72 overflow-hidden rounded-[20px] bg-[#eef5ff] p-4 ring-1 ring-zinc-950/5 sm:p-5">
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[radial-gradient(circle_at_18px_18px,rgba(21,24,33,0.12)_1px,transparent_1.5px)] bg-[size:28px_28px] opacity-60"
              />
              <svg
                aria-hidden="true"
                className="absolute inset-0 size-full"
                fill="none"
                viewBox="0 0 640 420"
              >
                <path
                  d="M93 280 C190 166 257 354 366 220 C465 98 514 156 575 105"
                  stroke="#75A7FF"
                  strokeLinecap="round"
                  strokeWidth="3"
                />
                <path
                  d="M93 280 C190 166 257 354 366 220 C465 98 514 156 575 105"
                  stroke="#B7FF4A"
                  strokeDasharray="5 18"
                  strokeLinecap="round"
                  strokeWidth="3"
                />
              </svg>

              <div className="relative z-10 max-w-[34ch] rounded-2xl bg-white/92 p-4 shadow-[0_18px_60px_rgba(21,24,33,0.10)] ring-1 ring-zinc-950/5 backdrop-blur">
                <p className="font-mono text-sm/6 font-semibold uppercase tracking-wide text-[#2563eb]">
                  Priority lane
                </p>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight text-zinc-950 text-balance sm:text-3xl">
                  Miami, FL to Frisco, TX
                </h3>
                <p className="mt-3 max-w-[34ch] text-base/7 text-zinc-600 sm:text-sm/6">
                  Enclosed transport is assigned, pickup is scheduled, and the
                  delivery window is protected for arrival.
                </p>
                <div className="mt-5 flex flex-col gap-2 rounded-2xl bg-[#f5f9fc] p-2 ring-1 ring-zinc-950/5 sm:flex-row sm:items-center">
                  <div className="min-w-0 flex-1 px-2 text-base/7 text-zinc-500 sm:text-sm/6">
                    Quote priced at{" "}
                    {pricedQuote?.quotedPriceCents
                      ? formatCurrency(pricedQuote.quotedPriceCents)
                      : "pending"}
                  </div>
                  <Link
                    className="relative inline-flex min-h-9 shrink-0 items-center justify-center gap-2 rounded-xl bg-zinc-950 py-2 pr-3 pl-2 text-sm font-semibold text-white hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950"
                    href="/quote"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-fine:hidden absolute top-1/2 left-1/2 size-[max(100%,3rem)] -translate-1/2"
                    />
                    New quote
                    <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
                  </Link>
                </div>
              </div>

              {[
                ["MIA", "Pickup scheduled", "left-8 bottom-8"],
                ["OKC", "Checkpoint posted", "left-[48%] bottom-20"],
                ["DFW", "Delivery window", "right-8 top-10"],
              ].map(([code, label, position]) => (
                <div
                  className={`absolute ${position} hidden rounded-2xl bg-white/86 px-3 py-2 shadow-[0_14px_40px_rgba(21,24,33,0.10)] ring-1 ring-zinc-950/5 backdrop-blur 2xl:block`}
                  key={code}
                >
                  <p className="font-mono text-sm/6 font-semibold text-zinc-950">
                    {code}
                  </p>
                  <p className="text-base/7 text-zinc-500 sm:text-sm/6">
                    {label}
                  </p>
                </div>
              ))}
            </div>

            <div className="grid gap-4">
              <div className="rounded-[20px] bg-white p-4 ring-1 ring-zinc-950/5">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-mono text-sm/6 font-semibold uppercase tracking-wide text-zinc-500">
                    Priced lane
                  </p>
                  <span className="size-2 rounded-full bg-[#b7ff4a]" />
                </div>
                <p className="mt-4 text-3xl font-semibold tracking-tight text-zinc-950 tabular-nums">
                  {pricedQuote?.quotedPriceCents
                    ? formatCurrency(pricedQuote.quotedPriceCents)
                    : "$0"}
                </p>
                <p className="mt-2 text-base/7 text-zinc-500 sm:text-sm/6">
                  {pricedQuote
                    ? `${pricedQuote.originCity} to ${pricedQuote.destinationCity}`
                    : "No priced quotes"}
                </p>
              </div>

              <div className="rounded-[20px] bg-white p-4 ring-1 ring-zinc-950/5">
                <p className="font-mono text-sm/6 font-semibold uppercase tracking-wide text-zinc-500">
                  Carrier signal
                </p>
                <div className="mt-4 flex items-center gap-3">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-[#ecf4ff]">
                    <RadioTower
                      aria-hidden="true"
                      className="size-5 stroke-[#2563eb]"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-base/7 font-semibold text-zinc-950 sm:text-sm/6">
                      {primaryShipment?.carrierName ?? "Carrier pending"}
                    </p>
                    <p className="text-base/7 text-zinc-500 sm:text-sm/6">
                      insured enclosed match
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-1">
          <div className="rounded-[22px] bg-white p-5 ring-1 ring-zinc-950/5">
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-lg font-semibold text-zinc-950">
                Active lane
              </h3>
              <span className="rounded-full bg-[#edffe1] px-3 py-1 text-sm/6 font-medium text-zinc-800 ring-1 ring-[#b7ff4a]/40">
                on schedule
              </span>
            </div>
            {primaryShipment && (
              <div className="mt-5 space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin
                    aria-hidden="true"
                    className="mt-1 size-5 shrink-0 stroke-[#2563eb] sm:size-4"
                  />
                  <div className="min-w-0">
                    <p className="text-base/7 font-semibold text-zinc-950 sm:text-sm/6">
                      {primaryShipment.originCity}, {primaryShipment.originState} to{" "}
                      {primaryShipment.destinationCity},{" "}
                      {primaryShipment.destinationState}
                    </p>
                    <p className="mt-1 text-base/7 text-zinc-500 sm:text-sm/6">
                      {primaryShipment.latestEvent}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CalendarClock
                    aria-hidden="true"
                    className="mt-1 size-5 shrink-0 stroke-[#2563eb] sm:size-4"
                  />
                  <p className="text-base/7 text-zinc-600 sm:text-sm/6">
                    Delivery target{" "}
                    {new Intl.DateTimeFormat("en-US", {
                      month: "short",
                      day: "numeric",
                    }).format(new Date(primaryShipment.deliveryWindowEnd))}
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="rounded-[22px] bg-zinc-950 p-5 text-white shadow-[0_22px_80px_rgba(21,24,33,0.20)]">
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-lg font-semibold">Ops pulse</h3>
              <span className="size-2 rounded-full bg-[#b7ff4a] shadow-[0_0_18px_rgba(183,255,74,0.80)]" />
            </div>
            <div className="mt-5 space-y-4">
              {[
                ["Driver call", "Jul 7, 10:30 AM"],
                ["VIN photo gap", "1 profile"],
                ["CRM sync", "queued"],
              ].map(([label, value]) => (
                <div
                  className="flex items-center justify-between gap-4 border-t border-white/10 pt-4 first:border-t-0 first:pt-0"
                  key={label}
                >
                  <p className="text-base/7 text-white/65 sm:text-sm/6">
                    {label}
                  </p>
                  <p className="text-base/7 font-medium text-white sm:text-sm/6">
                    {value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
