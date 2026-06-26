import { headers } from "next/headers";
import { env } from "@/lib/env";
import { getStripeClient } from "@/lib/stripe";

export async function POST(request: Request) {
  const stripe = getStripeClient();
  const signature = (await headers()).get("stripe-signature");
  const rawBody = await request.text();

  if (!stripe || !env.STRIPE_WEBHOOK_SECRET) {
    return Response.json({ received: true, mode: "dry_run" });
  }

  if (!signature) {
    return Response.json({ error: "Missing Stripe signature" }, { status: 400 });
  }

  try {
    const event = stripe.webhooks.constructEvent(
      rawBody,
      signature,
      env.STRIPE_WEBHOOK_SECRET,
    );

    if (event.type === "payment_intent.succeeded") {
      return Response.json({ received: true, action: "mark_payment_succeeded" });
    }

    return Response.json({ received: true, ignored: event.type });
  } catch (error) {
    return Response.json(
      {
        error: "Invalid Stripe webhook signature",
        message: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 400 },
    );
  }
}
