# API Contract

## `POST /api/quotes`

Creates a quote request and queues a HubSpot deal sync.

```json
{
  "vehicleId": "veh_aston",
  "originCity": "Miami",
  "originState": "FL",
  "destinationCity": "Frisco",
  "destinationState": "TX",
  "readyDate": "2026-07-08",
  "targetDeliveryDate": "2026-07-13",
  "budgetCents": 220000,
  "notes": "Enclosed transport required."
}
```

Success:

```json
{
  "data": {
    "id": "quote_demo_123",
    "status": "requested"
  },
  "crm": {
    "mode": "dry_run",
    "dealId": "deal_demo_quote_demo_123"
  }
}
```

## `PATCH /api/shipments/:id`

Updates staff-owned shipment state.

```json
{
  "status": "in_transit",
  "latestEvent": "Vehicle departed Oklahoma City checkpoint.",
  "carrierName": "Westbound Auto Logistics",
  "carrierPhone": "+1-555-0188"
}
```

## Error shape

```json
{
  "error": "Invalid quote request",
  "details": {}
}
```

## Webhooks

Stripe webhooks verify `stripe-signature` when `STRIPE_WEBHOOK_SECRET` is configured. HubSpot webhooks verify `x-hubspot-signature-v3` and `x-hubspot-request-timestamp` when `HUBSPOT_WEBHOOK_SECRET` is configured.
