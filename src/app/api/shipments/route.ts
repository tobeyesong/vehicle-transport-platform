import { listShipments } from "@/lib/repository";

export async function GET() {
  const data = await listShipments();
  return Response.json({ data });
}
