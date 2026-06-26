export function MetricCard({
  label,
  value,
  detail,
}: {
  label: string;
  value: string | number;
  detail: string;
}) {
  return (
    <section className="@container rounded-lg bg-white p-5 ring-1 ring-zinc-950/10">
      <p className="truncate text-base/7 font-medium text-zinc-600 sm:text-sm/6">
        {label}
      </p>
      <p className="mt-2 truncate text-3xl font-semibold tracking-tight text-zinc-950 tabular-nums @xl:text-4xl">
        {value}
      </p>
      <p className="mt-4 max-w-[42ch] text-base/7 text-zinc-600 sm:text-sm/6">
        {detail}
      </p>
    </section>
  );
}
