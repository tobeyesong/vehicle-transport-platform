import { AlertTriangle, ArrowUpRight } from "lucide-react";
import type { AdminWorkQueueItem } from "@/lib/types";

const severity = {
  normal: "bg-[#eef5ff] text-[#2563eb] ring-[#75a7ff]/20",
  high: "bg-amber-50 text-amber-800 ring-amber-700/10",
  urgent: "bg-red-50 text-red-700 ring-red-700/10",
};

export function AdminWorkQueue({ items }: { items: AdminWorkQueueItem[] }) {
  return (
    <section className="overflow-hidden rounded-[24px] bg-white/94 shadow-[0_18px_70px_rgba(21,24,33,0.08)] ring-1 ring-zinc-950/5">
      <div className="border-b border-zinc-950/5 p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-lg font-semibold text-zinc-950">
            Ops work queue
          </h3>
          <span className="rounded-full bg-[#edffe1] px-3 py-1 text-sm/6 font-medium text-zinc-800 ring-1 ring-[#b7ff4a]/40">
            staffed
          </span>
        </div>
        <p className="mt-1 max-w-[64ch] text-base/7 text-zinc-600 sm:text-sm/6">
          Manual decisions that block quote speed, pickup confidence, or CRM hygiene.
        </p>
      </div>
      <div className="divide-y divide-zinc-950/5">
        {items.map((item) => (
          <article
            className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between"
            key={item.id}
          >
            <div className="flex gap-3">
              <AlertTriangle
                aria-hidden="true"
                className="mt-1 size-5 shrink-0 stroke-[#2563eb] sm:size-4"
              />
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <div
                    className={`inline-flex min-h-8 items-center rounded-full px-3 text-sm/6 font-medium ring-1 ring-inset sm:min-h-7 sm:text-xs/5 ${severity[item.severity]}`}
                  >
                    {item.severity}
                  </div>
                  <p className="text-base/7 text-zinc-500 sm:text-sm/6">
                    {item.owner}
                  </p>
                </div>
                <h4 className="mt-2 text-base/7 font-semibold text-zinc-950 sm:text-sm/6">
                  {item.title}
                </h4>
                <p className="mt-1 text-base/7 text-zinc-600 sm:text-sm/6">
                  Waiting {item.ageHours} hours
                </p>
              </div>
            </div>
            <button
              className="relative inline-flex min-h-9 items-center justify-center gap-2 rounded-xl bg-white px-3 py-2 text-sm font-semibold text-zinc-800 ring-1 ring-zinc-950/5 hover:text-[#2563eb]"
              type="button"
            >
              <span
                aria-hidden="true"
                className="pointer-fine:hidden absolute top-1/2 left-1/2 size-[max(100%,3rem)] -translate-1/2"
              />
              Open
              <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
