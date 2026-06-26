import { AppShell } from "@/components/app-shell";
import { ShipmentTable } from "@/components/shipment-table";
import { shipments } from "@/lib/mock-data";

export default function ShipmentsPage() {
  return (
    <AppShell eyebrow="Shipment management" title="Shipments">
      <ShipmentTable shipments={shipments} />
    </AppShell>
  );
}
