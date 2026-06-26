import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { notifications, quoteRequests, shipments, vehicles } from "@/lib/mock-data";
import type { QuoteRequestInput, ShipmentPatchInput } from "@/lib/validators";

const demoCustomerId = "usr_demo";

export async function listShipments() {
  const supabase = createSupabaseAdminClient();

  if (!supabase) {
    return shipments;
  }

  const { data, error } = await supabase
    .from("shipments")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    throw error;
  }

  return data;
}

export async function getShipment(id: string) {
  const supabase = createSupabaseAdminClient();

  if (!supabase) {
    return shipments.find((shipment) => shipment.id === id) ?? null;
  }

  const { data, error } = await supabase
    .from("shipments")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    throw error;
  }

  return data;
}

export async function updateShipment(id: string, input: ShipmentPatchInput) {
  const supabase = createSupabaseAdminClient();

  if (!supabase) {
    const existing = shipments.find((shipment) => shipment.id === id);
    return existing ? { ...existing, ...input } : null;
  }

  const { data, error } = await supabase
    .from("shipments")
    .update({
      status: input.status,
      latest_event: input.latestEvent,
      carrier_name: input.carrierName,
      carrier_phone: input.carrierPhone,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id)
    .select()
    .single();

  if (error) {
    throw error;
  }

  return data;
}

export async function listQuotes() {
  const supabase = createSupabaseAdminClient();

  if (!supabase) {
    return quoteRequests;
  }

  const { data, error } = await supabase
    .from("quote_requests")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    throw error;
  }

  return data;
}

export async function createQuote(input: QuoteRequestInput) {
  const supabase = createSupabaseAdminClient();

  if (!supabase) {
    return {
      id: `quote_demo_${Date.now()}`,
      customerId: demoCustomerId,
      status: "requested",
      createdAt: new Date().toISOString(),
      ...input,
    };
  }

  const { data, error } = await supabase
    .from("quote_requests")
    .insert({
      customer_id: demoCustomerId,
      vehicle_id: input.vehicleId,
      status: "requested",
      origin_city: input.originCity,
      origin_state: input.originState,
      destination_city: input.destinationCity,
      destination_state: input.destinationState,
      ready_date: input.readyDate,
      target_delivery_date: input.targetDeliveryDate,
      budget_cents: input.budgetCents,
      notes: input.notes,
    })
    .select()
    .single();

  if (error) {
    throw error;
  }

  return data;
}

export async function getPortalSnapshot() {
  return {
    shipments,
    quoteRequests,
    vehicles,
    notifications,
  };
}
