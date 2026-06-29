import type { VehicleProfile } from "@/lib/types";

export function VehicleGrid({ vehicles }: { vehicles: VehicleProfile[] }) {
  return (
    <section className="@container rounded-[24px]">
      <div className="grid gap-5 @3xl:grid-cols-2 @6xl:grid-cols-3">
        {vehicles.map((vehicle) => (
          <article
            className="overflow-hidden rounded-[24px] bg-white/94 shadow-[0_18px_70px_rgba(21,24,33,0.08)] ring-1 ring-zinc-950/5"
            key={vehicle.id}
          >
            <div className="p-3">
              <div
                aria-label={`${vehicle.year} ${vehicle.make} ${vehicle.model}`}
                className="h-56 rounded-[18px] bg-[#eef4f8] bg-cover bg-center outline-1 -outline-offset-1 outline-black/5"
                role="img"
                style={{
                  backgroundImage: vehicle.imageUrl
                    ? `linear-gradient(to bottom, rgba(21,24,33,0.03), rgba(21,24,33,0.20)), url(${vehicle.imageUrl})`
                    : undefined,
                }}
              />
            </div>
            <div className="p-5">
              <p className="font-mono text-sm/6 font-semibold uppercase tracking-wide text-[#2563eb]">
                {vehicle.nickname}
              </p>
              <h3 className="mt-1 text-xl font-semibold tracking-tight text-zinc-950 text-balance">
                {vehicle.year} {vehicle.make} {vehicle.model}
              </h3>
              <dl className="mt-5 grid grid-cols-2 gap-3 text-base/7 sm:text-sm/6">
                <div>
                  <dt className="font-medium text-zinc-950">Condition</dt>
                  <dd className="mt-1 text-zinc-600">{vehicle.condition}</dd>
                </div>
                <div>
                  <dt className="font-medium text-zinc-950">Transport</dt>
                  <dd className="mt-1 text-zinc-600">
                    {vehicle.enclosedRequired ? "Enclosed" : "Open ok"}
                  </dd>
                </div>
                <div>
                  <dt className="font-medium text-zinc-950">VIN</dt>
                  <dd className="mt-1 text-zinc-600">
                    {vehicle.vinLast6 ?? "Needed"}
                  </dd>
                </div>
              </dl>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
