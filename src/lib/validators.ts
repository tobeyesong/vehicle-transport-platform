import { z } from "zod";

export const vehicleSchema = z.object({
  year: z.number().int().min(1900).max(2100),
  make: z.string().min(1).max(80),
  model: z.string().min(1).max(80),
  vinLast6: z.string().regex(/^[A-HJ-NPR-Z0-9]{6}$/i).optional(),
  condition: z.enum(["running", "inoperable", "modified"]),
  enclosedRequired: z.boolean().default(false),
});

export const quoteRequestSchema = z.object({
  vehicleId: z.string().min(1),
  originCity: z.string().min(2).max(80),
  originState: z.string().length(2),
  destinationCity: z.string().min(2).max(80),
  destinationState: z.string().length(2),
  readyDate: z.string().date(),
  targetDeliveryDate: z.string().date().optional(),
  budgetCents: z.number().int().positive().optional(),
  notes: z.string().max(1000).optional(),
});

export const shipmentPatchSchema = z.object({
  status: z
    .enum([
      "quote_requested",
      "quote_sent",
      "booked",
      "pickup_scheduled",
      "in_transit",
      "delivery_scheduled",
      "delivered",
      "issue",
    ])
    .optional(),
  latestEvent: z.string().min(2).max(500).optional(),
  carrierName: z.string().min(2).max(120).optional(),
  carrierPhone: z.string().min(7).max(40).optional(),
});

export type QuoteRequestInput = z.infer<typeof quoteRequestSchema>;
export type ShipmentPatchInput = z.infer<typeof shipmentPatchSchema>;
