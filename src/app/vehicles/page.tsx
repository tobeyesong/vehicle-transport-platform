import { AppShell } from "@/components/app-shell";
import { VehicleGrid } from "@/components/vehicle-grid";
import { vehicles } from "@/lib/mock-data";

export default function VehiclesPage() {
  return (
    <AppShell eyebrow="Vehicle profiles" title="Vehicles">
      <VehicleGrid vehicles={vehicles} />
    </AppShell>
  );
}
