import type { VehicleProfile } from "@/lib/types";

export function VehicleGrid({ vehicles }: { vehicles: VehicleProfile[] }) {
  return (
    <div className="@container">
      <div className="grid gap-5 @3xl:grid-cols-2 @6xl:grid-cols-3">
        {vehicles.map((vehicle) => (
          <article
            className="overflow-hidden rounded-lg bg-white ring-1 ring-zinc-950/10"
            key={vehicle.id}
          >
            <div
              aria-label={`${vehicle.year} ${vehicle.make} ${vehicle.model}`}
              className="h-52 bg-zinc-100 bg-cover bg-center outline-1 -outline-offset-1 outline-black/5"
              role="img"
              style={{
                backgroundImage: vehicle.imageUrl
                  ? `url(${vehicle.imageUrl})`
                  : undefined,
              }}
            />
            <div className="p-5">
              <p className="text-sm font-medium text-emerald-700">
                {vehicle.nickname}
              </p>
              <h3 className="mt-1 text-xl font-semibold tracking-tight text-zinc-950 text-balance">
                {vehicle.year} {vehicle.make} {vehicle.model}
              </h3>
              <dl className="mt-4 grid grid-cols-2 gap-3 text-base/7 sm:text-sm/6">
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
    </div>
  );
}
