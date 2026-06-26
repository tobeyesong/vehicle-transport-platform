import { NextRequest } from "next/server";
import { createQuote, listQuotes } from "@/lib/repository";
import { quoteRequestSchema } from "@/lib/validators";
import { upsertQuoteDeal } from "@/lib/hubspot";

export async function GET() {
  const quotes = await listQuotes();
  return Response.json({ data: quotes });
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const parsed = quoteRequestSchema.safeParse(body);

  if (!parsed.success) {
    return Response.json(
      { error: "Invalid quote request", details: parsed.error.flatten() },
      { status: 400 },
    );
  }

  const quote = await createQuote(parsed.data);
  const route = `${parsed.data.originCity}, ${parsed.data.originState} to ${parsed.data.destinationCity}, ${parsed.data.destinationState}`;

  const crm = await upsertQuoteDeal({
    quoteId: quote.id,
    route,
    amountCents: parsed.data.budgetCents,
  });

  return Response.json({ data: quote, crm }, { status: 201 });
}
