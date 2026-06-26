import { NextRequest } from "next/server";
import { getShipment, updateShipment } from "@/lib/repository";
import { shipmentPatchSchema } from "@/lib/validators";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const shipment = await getShipment(id);

  if (!shipment) {
    return Response.json({ error: "Shipment not found" }, { status: 404 });
  }

  return Response.json({ data: shipment });
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const parsed = shipmentPatchSchema.safeParse(await request.json());

  if (!parsed.success) {
    return Response.json(
      { error: "Invalid shipment update", details: parsed.error.flatten() },
      { status: 400 },
    );
  }

  const shipment = await updateShipment(id, parsed.data);

  if (!shipment) {
    return Response.json({ error: "Shipment not found" }, { status: 404 });
  }

  return Response.json({ data: shipment });
}
