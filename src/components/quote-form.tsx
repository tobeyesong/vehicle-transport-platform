"use client";

import { useState } from "react";
import { ChevronDown, Send } from "lucide-react";

const fields = [
  ["originCity", "Origin city"],
  ["originState", "Origin state"],
  ["destinationCity", "Destination city"],
  ["destinationState", "Destination state"],
] as const;

const labelClass = "text-base/7 font-medium text-zinc-950 sm:text-sm/6";
const inputClass =
  "h-12 w-full rounded-xl bg-white/88 px-3 text-base text-zinc-950 outline-1 -outline-offset-1 outline-zinc-950/10 placeholder:text-zinc-400 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-[#2563eb] sm:h-10 sm:text-sm/6";

export function QuoteForm() {
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "error">(
    "idle",
  );

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("saving");

    const formData = new FormData(event.currentTarget);
    const payload = {
      vehicleId: String(formData.get("vehicleId")),
      originCity: String(formData.get("originCity")),
      originState: String(formData.get("originState")).toUpperCase(),
      destinationCity: String(formData.get("destinationCity")),
      destinationState: String(formData.get("destinationState")).toUpperCase(),
      readyDate: String(formData.get("readyDate")),
      budgetCents: Number(formData.get("budgetCents")) * 100 || undefined,
      notes: String(formData.get("notes") ?? ""),
    };

    const response = await fetch("/api/quotes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    setStatus(response.ok ? "saved" : "error");
  }

  return (
    <form
      className="overflow-hidden rounded-[28px] bg-white/94 p-5 shadow-[0_24px_90px_rgba(21,24,33,0.10)] ring-1 ring-zinc-950/5 sm:p-6"
      onSubmit={submit}
    >
      <div className="rounded-[22px] bg-[#f8fbff] p-5 ring-1 ring-zinc-950/5">
        <p className="font-mono text-sm/6 font-semibold uppercase tracking-wide text-[#2563eb]">
          Quote request
        </p>
        <h3 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-950 text-balance">
          Price a vehicle move in one pass
        </h3>
        <p className="mt-1 max-w-[64ch] text-base/7 text-zinc-600 sm:text-sm/6">
          Capture the lane, timing, vehicle, and budget in one pass.
        </p>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <label className={labelClass} htmlFor="vehicleId">
            Vehicle
          </label>
          <div className="grid grid-cols-1">
            <select
              className={`${inputClass} col-start-1 row-start-1 appearance-none pr-8`}
              id="vehicleId"
              name="vehicleId"
            >
              <option value="veh_aston">2024 Mercedes-Benz G 63</option>
              <option value="veh_dealer">2020 Nissan GT-R</option>
              <option value="veh_family">2015 Nissan Juke</option>
            </select>
            <ChevronDown
              aria-hidden="true"
              className="pointer-events-none col-start-1 row-start-1 mr-2 size-5 shrink-0 self-center justify-self-end stroke-zinc-500 sm:size-4"
            />
          </div>
        </div>
        <div className="space-y-2">
          <label className={labelClass} htmlFor="readyDate">
            Ready date
          </label>
          <input
            className={inputClass}
            id="readyDate"
            name="readyDate"
            required
            type="date"
          />
        </div>
        {fields.map(([name, label]) => (
          <div className="space-y-2" key={name}>
            <label className={labelClass} htmlFor={name}>
              {label}
            </label>
            <input
              className={inputClass}
              id={name}
              maxLength={name.endsWith("State") ? 2 : 80}
              name={name}
              required
            />
          </div>
        ))}
        <div className="space-y-2">
          <label className={labelClass} htmlFor="budgetCents">
            Budget
          </label>
          <input
            className={inputClass}
            id="budgetCents"
            min={1}
            name="budgetCents"
            placeholder="2500"
            type="number"
          />
        </div>
        <div className="space-y-2 sm:col-span-2">
          <label className={labelClass} htmlFor="notes">
            Notes
          </label>
          <textarea
            className={`${inputClass} min-h-32 py-3 sm:min-h-28`}
            id="notes"
            name="notes"
            placeholder="Timing constraints, enclosed transport, contact preference, access notes."
          />
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button
          className="relative inline-flex min-h-9 items-center gap-2 rounded-xl bg-zinc-950 py-2 pr-3 pl-2 text-sm font-semibold text-white hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 disabled:cursor-not-allowed disabled:bg-zinc-400"
          disabled={status === "saving"}
          type="submit"
        >
          <span
            aria-hidden="true"
            className="pointer-fine:hidden absolute top-1/2 left-1/2 size-[max(100%,3rem)] -translate-1/2"
          />
          <Send aria-hidden="true" className="size-4 shrink-0" />
          {status === "saving" ? "Submitting" : "Submit quote"}
        </button>
        {status === "saved" && (
          <p className="text-base/7 font-medium text-zinc-700 sm:text-sm/6">
            Quote captured. CRM sync queued.
          </p>
        )}
        {status === "error" && (
          <p className="text-base/7 font-medium text-red-700 sm:text-sm/6">
            Check required fields and try again.
          </p>
        )}
      </div>
    </form>
  );
}
