import { Client } from "@hubspot/api-client";
import { env } from "@/lib/env";

export function getHubSpotClient() {
  if (!env.HUBSPOT_PRIVATE_APP_TOKEN) {
    return null;
  }

  return new Client({ accessToken: env.HUBSPOT_PRIVATE_APP_TOKEN });
}

export async function upsertQuoteDeal(input: {
  quoteId: string;
  email?: string;
  route: string;
  amountCents?: number;
}) {
  const hubspot = getHubSpotClient();

  if (!hubspot) {
    return {
      mode: "dry_run" as const,
      dealId: `deal_demo_${input.quoteId}`,
    };
  }

  const properties: Record<string, string> = {
    dealname: `Vehicle transport: ${input.route}`,
    pipeline: "default",
    dealstage: "appointmentscheduled",
    quote_id: input.quoteId,
  };

  if (input.amountCents) {
    properties.amount = String(input.amountCents / 100);
  }

  if (input.email) {
    properties.customer_email = input.email;
  }

  const deal = await hubspot.crm.deals.basicApi.create({
    properties,
  });

  return {
    mode: "live" as const,
    dealId: deal.id,
  };
}
