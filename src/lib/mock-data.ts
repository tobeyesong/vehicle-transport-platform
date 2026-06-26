import type {
  AdminWorkQueueItem,
  DashboardMetrics,
  Notification,
  QuoteRequest,
  Shipment,
  ShipmentTimelineEvent,
  VehicleProfile,
} from "./types";

export const vehicles: VehicleProfile[] = [
  {
    id: "veh_aston",
    ownerId: "usr_demo",
    nickname: "Training camp car",
    year: 2024,
    make: "Mercedes-Benz",
    model: "G 63",
    vinLast6: "82K441",
    condition: "running",
    enclosedRequired: true,
    imageUrl:
      "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "veh_dealer",
    ownerId: "usr_demo",
    nickname: "Dealer trade",
    year: 2023,
    make: "Porsche",
    model: "911 Carrera",
    vinLast6: "19P022",
    condition: "running",
    enclosedRequired: true,
    imageUrl:
      "https://images.unsplash.com/photo-1611859266238-4b98091d9d9b?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "veh_family",
    ownerId: "usr_demo",
    nickname: "Relocation SUV",
    year: 2022,
    make: "Cadillac",
    model: "Escalade",
    condition: "running",
    enclosedRequired: false,
    imageUrl:
      "https://images.unsplash.com/photo-1609521263047-f8f205293f24?auto=format&fit=crop&w=1200&q=80",
  },
];

export const quoteRequests: QuoteRequest[] = [
  {
    id: "quote_1001",
    customerId: "usr_demo",
    vehicleId: "veh_aston",
    status: "priced",
    originCity: "Miami",
    originState: "FL",
    destinationCity: "Frisco",
    destinationState: "TX",
    readyDate: "2026-07-08",
    targetDeliveryDate: "2026-07-13",
    budgetCents: 220000,
    quotedPriceCents: 247500,
    notes: "Athlete arrival window is fixed. Enclosed transport required.",
    createdAt: "2026-06-25T14:10:00Z",
  },
  {
    id: "quote_1002",
    customerId: "usr_demo",
    vehicleId: "veh_dealer",
    status: "requested",
    originCity: "Newport Beach",
    originState: "CA",
    destinationCity: "Scottsdale",
    destinationState: "AZ",
    readyDate: "2026-07-02",
    budgetCents: 120000,
    notes: "Dealer-to-dealer with inspection photos at pickup.",
    createdAt: "2026-06-26T08:32:00Z",
  },
];

export const shipments: Shipment[] = [
  {
    id: "ship_4401",
    customerId: "usr_demo",
    quoteId: "quote_1001",
    vehicleId: "veh_aston",
    status: "pickup_scheduled",
    originCity: "Miami",
    originState: "FL",
    destinationCity: "Frisco",
    destinationState: "TX",
    pickupWindowStart: "2026-07-08T12:00:00Z",
    pickupWindowEnd: "2026-07-08T18:00:00Z",
    deliveryWindowStart: "2026-07-12T15:00:00Z",
    deliveryWindowEnd: "2026-07-13T22:00:00Z",
    carrierName: "Ironline Enclosed",
    carrierPhone: "+1-555-0144",
    latestEvent: "Carrier assigned. Driver call scheduled for July 7.",
    priceCents: 247500,
    createdAt: "2026-06-25T18:44:00Z",
  },
  {
    id: "ship_4402",
    customerId: "usr_demo",
    quoteId: "quote_0999",
    vehicleId: "veh_family",
    status: "in_transit",
    originCity: "Atlanta",
    originState: "GA",
    destinationCity: "Las Vegas",
    destinationState: "NV",
    pickupWindowStart: "2026-06-25T09:00:00Z",
    pickupWindowEnd: "2026-06-25T13:00:00Z",
    deliveryWindowStart: "2026-06-29T14:00:00Z",
    deliveryWindowEnd: "2026-06-30T21:00:00Z",
    carrierName: "Westbound Auto Logistics",
    carrierPhone: "+1-555-0188",
    latestEvent: "Vehicle departed Oklahoma City checkpoint.",
    priceCents: 168000,
    createdAt: "2026-06-20T20:11:00Z",
  },
];

export const notifications: Notification[] = [
  {
    id: "not_1",
    userId: "usr_demo",
    title: "Quote ready for approval",
    body: "Miami to Frisco enclosed transport is priced at $2,475.",
    createdAt: "2026-06-26T16:00:00Z",
  },
  {
    id: "not_2",
    userId: "usr_demo",
    title: "Driver checkpoint posted",
    body: "The Escalade has cleared Oklahoma City and remains on schedule.",
    createdAt: "2026-06-26T13:40:00Z",
  },
  {
    id: "not_3",
    userId: "usr_demo",
    title: "Vehicle profile needs VIN",
    body: "Add the last 6 VIN characters to speed up carrier assignment.",
    readAt: "2026-06-25T22:12:00Z",
    createdAt: "2026-06-25T21:55:00Z",
  },
];

export const adminQueue: AdminWorkQueueItem[] = [
  {
    id: "queue_1",
    kind: "quote",
    owner: "Dispatch",
    title: "Dealer Porsche quote needs manual lane price",
    ageHours: 5,
    severity: "high",
  },
  {
    id: "queue_2",
    kind: "shipment",
    owner: "Ops",
    title: "Confirm enclosed carrier insurance certificate",
    ageHours: 12,
    severity: "urgent",
  },
  {
    id: "queue_3",
    kind: "crm",
    owner: "Sales",
    title: "HubSpot deal missing agent relationship",
    ageHours: 2,
    severity: "normal",
  },
];

export function getDashboardMetrics(): DashboardMetrics {
  return {
    activeShipments: shipments.filter((shipment) => shipment.status !== "delivered")
      .length,
    pendingQuotes: quoteRequests.filter((quote) =>
      ["requested", "priced"].includes(quote.status),
    ).length,
    vehiclesOnFile: vehicles.length,
    unreadNotifications: notifications.filter((item) => !item.readAt).length,
    revenueInFlightCents: shipments.reduce(
      (total, shipment) => total + shipment.priceCents,
      0,
    ),
  };
}

export function getTimeline(status: Shipment["status"]): ShipmentTimelineEvent[] {
  const steps: Array<{ status: Shipment["status"]; label: string }> = [
    { status: "quote_requested", label: "Quote requested" },
    { status: "quote_sent", label: "Quote priced" },
    { status: "booked", label: "Booked" },
    { status: "pickup_scheduled", label: "Pickup scheduled" },
    { status: "in_transit", label: "In transit" },
    { status: "delivery_scheduled", label: "Delivery scheduled" },
    { status: "delivered", label: "Delivered" },
  ];
  const currentIndex = steps.findIndex((step) => step.status === status);

  if (status === "issue") {
    return steps.map((step, index) => ({
      label: step.label,
      status: index < 3 ? "complete" : "blocked",
    }));
  }

  return steps.map((step, index) => ({
    label: step.label,
    status:
      index < currentIndex
        ? "complete"
        : index === currentIndex
          ? "current"
          : "upcoming",
  }));
}

export function formatCurrency(cents: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(cents / 100);
}
