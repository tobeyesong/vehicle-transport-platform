export type UserRole = "customer" | "agent" | "manager" | "dealer" | "admin";

export type QuoteStatus =
  | "draft"
  | "requested"
  | "priced"
  | "accepted"
  | "expired"
  | "cancelled";

export type ShipmentStatus =
  | "quote_requested"
  | "quote_sent"
  | "booked"
  | "pickup_scheduled"
  | "in_transit"
  | "delivery_scheduled"
  | "delivered"
  | "issue";

export type VehicleCondition = "running" | "inoperable" | "modified";

export type VehicleProfile = {
  id: string;
  ownerId: string;
  nickname: string;
  year: number;
  make: string;
  model: string;
  vinLast6?: string;
  condition: VehicleCondition;
  enclosedRequired: boolean;
  imageUrl?: string;
};

export type QuoteRequest = {
  id: string;
  customerId: string;
  vehicleId: string;
  status: QuoteStatus;
  originCity: string;
  originState: string;
  destinationCity: string;
  destinationState: string;
  readyDate: string;
  targetDeliveryDate?: string;
  budgetCents?: number;
  quotedPriceCents?: number;
  notes?: string;
  createdAt: string;
};

export type Shipment = {
  id: string;
  customerId: string;
  quoteId: string;
  vehicleId: string;
  status: ShipmentStatus;
  originCity: string;
  originState: string;
  destinationCity: string;
  destinationState: string;
  pickupWindowStart: string;
  pickupWindowEnd: string;
  deliveryWindowStart: string;
  deliveryWindowEnd: string;
  carrierName?: string;
  carrierPhone?: string;
  latestEvent: string;
  priceCents: number;
  createdAt: string;
};

export type Notification = {
  id: string;
  userId: string;
  title: string;
  body: string;
  readAt?: string;
  createdAt: string;
};

export type DashboardMetrics = {
  activeShipments: number;
  pendingQuotes: number;
  vehiclesOnFile: number;
  unreadNotifications: number;
  revenueInFlightCents: number;
};

export type ShipmentTimelineEvent = {
  label: string;
  status: "complete" | "current" | "upcoming" | "blocked";
  timestamp?: string;
};

export type AdminWorkQueueItem = {
  id: string;
  kind: "quote" | "shipment" | "payment" | "crm";
  owner: string;
  title: string;
  ageHours: number;
  severity: "normal" | "high" | "urgent";
};
