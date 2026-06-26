import type { QuoteStatus, ShipmentStatus } from "@/lib/types";

const shipmentStyles: Record<ShipmentStatus, string> = {
  quote_requested: "bg-zinc-100 text-zinc-700 ring-zinc-950/10",
  quote_sent: "bg-blue-50 text-blue-700 ring-blue-700/10",
  booked: "bg-emerald-50 text-emerald-700 ring-emerald-700/10",
  pickup_scheduled: "bg-amber-50 text-amber-800 ring-amber-700/10",
  in_transit: "bg-cyan-50 text-cyan-800 ring-cyan-700/10",
  delivery_scheduled: "bg-violet-50 text-violet-800 ring-violet-700/10",
  delivered: "bg-green-50 text-green-800 ring-green-700/10",
  issue: "bg-red-50 text-red-700 ring-red-700/10",
};

const quoteStyles: Record<QuoteStatus, string> = {
  draft: "bg-zinc-100 text-zinc-700 ring-zinc-950/10",
  requested: "bg-amber-50 text-amber-800 ring-amber-700/10",
  priced: "bg-blue-50 text-blue-700 ring-blue-700/10",
  accepted: "bg-green-50 text-green-800 ring-green-700/10",
  expired: "bg-zinc-100 text-zinc-700 ring-zinc-950/10",
  cancelled: "bg-red-50 text-red-700 ring-red-700/10",
};

function label(value: string) {
  return value
    .split("_")
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(" ");
}

export function StatusBadge({
  status,
}: {
  status: ShipmentStatus | QuoteStatus;
}) {
  const style =
    status in shipmentStyles
      ? shipmentStyles[status as ShipmentStatus]
      : quoteStyles[status as QuoteStatus];

  return (
    <div
      className={`inline-flex min-h-8 items-center rounded-full px-3 text-sm/6 font-medium ring-1 ring-inset sm:min-h-7 sm:text-xs/5 ${style}`}
    >
      {label(status)}
    </div>
  );
}
