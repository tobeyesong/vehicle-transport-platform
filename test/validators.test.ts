import { describe, expect, it } from "vitest";
import { quoteRequestSchema, vehicleSchema } from "../src/lib/validators";

describe("quoteRequestSchema", () => {
  it("accepts a complete quote request", () => {
    const result = quoteRequestSchema.safeParse({
      vehicleId: "veh_aston",
      originCity: "Miami",
      originState: "FL",
      destinationCity: "Frisco",
      destinationState: "TX",
      readyDate: "2026-07-08",
      budgetCents: 220000,
    });

    expect(result.success).toBe(true);
  });

  it("rejects invalid state codes", () => {
    const result = quoteRequestSchema.safeParse({
      vehicleId: "veh_aston",
      originCity: "Miami",
      originState: "Florida",
      destinationCity: "Frisco",
      destinationState: "TX",
      readyDate: "2026-07-08",
    });

    expect(result.success).toBe(false);
  });
});

describe("vehicleSchema", () => {
  it("rejects VIN fragments with invalid characters", () => {
    const result = vehicleSchema.safeParse({
      year: 2024,
      make: "Mercedes-Benz",
      model: "G 63",
      vinLast6: "IOQ123",
      condition: "running",
      enclosedRequired: true,
    });

    expect(result.success).toBe(false);
  });
});
