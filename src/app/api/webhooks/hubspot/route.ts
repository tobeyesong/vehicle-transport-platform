import { createHmac, timingSafeEqual } from "node:crypto";
import { headers } from "next/headers";
import { env } from "@/lib/env";

function verifyHubSpotSignature({
  body,
  method,
  url,
  timestamp,
  signature,
}: {
  body: string;
  method: string;
  url: string;
  timestamp: string;
  signature: string;
}) {
  if (!env.HUBSPOT_WEBHOOK_SECRET) {
    return true;
  }

  const ageMs = Math.abs(Date.now() - Number(timestamp));
  if (!Number.isFinite(ageMs) || ageMs > 5 * 60 * 1000) {
    return false;
  }

  const source = `${method}${url}${body}${timestamp}`;
  const expected = createHmac("sha256", env.HUBSPOT_WEBHOOK_SECRET)
    .update(source)
    .digest("base64");

  return timingSafeEqual(Buffer.from(signature), Buffer.from(expected));
}

export async function POST(request: Request) {
  const headerStore = await headers();
  const signature = headerStore.get("x-hubspot-signature-v3");
  const timestamp = headerStore.get("x-hubspot-request-timestamp");
  const body = await request.text();

  if (env.HUBSPOT_WEBHOOK_SECRET && (!signature || !timestamp)) {
    return Response.json({ error: "Missing HubSpot signature" }, { status: 400 });
  }

  if (
    signature &&
    timestamp &&
    !verifyHubSpotSignature({
      body,
      method: "POST",
      url: request.url,
      timestamp,
      signature,
    })
  ) {
    return Response.json({ error: "Invalid HubSpot signature" }, { status: 400 });
  }

  return Response.json({ received: true });
}
