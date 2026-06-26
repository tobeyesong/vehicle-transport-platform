import Stripe from "stripe";
import { env } from "@/lib/env";

export function getStripeClient() {
  if (!env.STRIPE_SECRET_KEY) {
    return null;
  }

  return new Stripe(env.STRIPE_SECRET_KEY);
}

export async function createShipmentPaymentIntent(input: {
  shipmentId: string;
  amountCents: number;
  customerEmail?: string;
}) {
  const stripe = getStripeClient();

  if (!stripe) {
    return {
      mode: "dry_run" as const,
      clientSecret: "pi_demo_secret",
      paymentIntentId: `pi_demo_${input.shipmentId}`,
    };
  }

  const paymentIntent = await stripe.paymentIntents.create({
    amount: input.amountCents,
    currency: "usd",
    receipt_email: input.customerEmail,
    automatic_payment_methods: { enabled: true },
    metadata: {
      shipment_id: input.shipmentId,
      platform_fee_bps: String(env.STRIPE_PLATFORM_FEE_BPS),
    },
  });

  return {
    mode: "live" as const,
    clientSecret: paymentIntent.client_secret,
    paymentIntentId: paymentIntent.id,
  };
}
