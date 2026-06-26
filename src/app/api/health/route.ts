export async function GET() {
  return Response.json({
    ok: true,
    service: "vehicle-transport-platform",
    timestamp: new Date().toISOString(),
  });
}
