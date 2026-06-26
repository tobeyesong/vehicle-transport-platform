# Architecture

## System map

```text
Browser
  |
  v
Next.js App Router
  |-- Server Components: dashboards, shipment views, vehicle profiles
  |-- Client Components: quote form, future upload widgets
  |-- Route Handlers: /api/quotes, /api/shipments, webhooks
  |
  +--> Supabase Auth
  +--> Supabase Postgres with RLS
  +--> Stripe Payment Intents and webhooks
  +--> HubSpot CRM deal sync
```

RLS means row level security. The database checks which rows a user can read or write, instead of trusting every API route to remember it.

## Data model

```text
organizations
  |-- organization_memberships -- profiles
  |-- vehicle_profiles
  |-- quote_requests -- vehicle_profiles
  |-- shipments -- quote_requests -- vehicle_profiles
      |-- shipment_events
      |-- payment_records
  |-- notifications
  |-- crm_sync_jobs
```

## Auth and authorization

Supabase Auth owns identity. `profiles` stores role and contact data. `organization_memberships` maps users to customer, agency, dealer, carrier, or internal orgs.

The browser should use the Supabase anon key only. Admin writes, Stripe events, and HubSpot sync use server-only secrets in route handlers or background jobs.

## API surface

| Endpoint | Method | Purpose |
| --- | --- | --- |
| `/api/health` | GET | Readiness check for deploys and monitors |
| `/api/quotes` | GET | List quote requests |
| `/api/quotes` | POST | Create quote request, validate input, queue CRM sync |
| `/api/shipments` | GET | List shipments |
| `/api/shipments/:id` | GET | Read one shipment |
| `/api/shipments/:id` | PATCH | Admin shipment status and carrier update |
| `/api/webhooks/stripe` | POST | Verify Stripe signature and process payment events |
| `/api/webhooks/hubspot` | POST | Verify HubSpot signature and accept CRM events |

## Integration choices

| Integration | Phase 1 use | Later |
| --- | --- | --- |
| Supabase | Auth, Postgres, RLS, storage-ready schema | Realtime status updates, file uploads |
| Stripe | Payment intents for quote acceptance | Connect payouts to carrier network |
| HubSpot | Create/update quote deal records | Lifecycle automation, attribution, agent relationships |
| REST APIs | Internal and external integration boundary | Carrier matching and dispatch APIs |

## Production gaps to close before launch

1. Replace mock repository fallback with Supabase queries scoped to authenticated user orgs.
2. Add storage buckets for vehicle photos and inspection files.
3. Add webhook idempotency so duplicate Stripe or HubSpot events do not double-update state.
4. Add audit log entries for admin shipment changes.
5. Add email/SMS notification provider after copy and consent flows are approved.
6. Add carrier insurance and compliance tables before carrier automation.
