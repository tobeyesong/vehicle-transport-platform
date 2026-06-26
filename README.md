# Atlas Auto Logistics

A production-oriented foundation for a vehicle transportation SaaS platform serving athletes, agents, managers, dealerships, and retail customers.

Phase 1 focuses on the customer portal and operations workflow: authentication-ready architecture, quote requests, vehicle profiles, shipment management, notifications, admin work queue, Supabase data model, Stripe payment seams, and HubSpot CRM sync seams.

## Stack

- Next.js App Router, React, TypeScript, Tailwind CSS
- Supabase Auth/Postgres with row-level security migration
- Stripe Payment Intents and webhook handler scaffolding
- HubSpot CRM client and webhook handler scaffolding
- REST route handlers with Zod validation
- Vitest unit tests and browser QA notes

## Local Setup

```bash
bun install
cp .env.example .env.local
bun dev
```

Open [http://localhost:3000](http://localhost:3000).

The app runs with mock data when service credentials are not present. Add real keys in `.env.local` to enable Supabase, Stripe, and HubSpot integrations.

## Verification

```bash
bun run typecheck
bun run lint
bun test
bun run build
```

Responsive QA has been checked at 390px, 768px, and 1440px across the dashboard, quote, shipments, vehicles, and admin routes.

## Environment

See `.env.example` for the full list.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Browser-safe Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Browser-safe Supabase anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only admin key for protected writes |
| `STRIPE_SECRET_KEY` | Server-side Stripe API key |
| `STRIPE_WEBHOOK_SECRET` | Stripe webhook signature verification |
| `HUBSPOT_PRIVATE_APP_TOKEN` | HubSpot private app token |
| `HUBSPOT_WEBHOOK_SECRET` | HubSpot webhook signature verification |

## Project Map

```text
src/app                 App Router pages and route handlers
src/components          Portal, dashboard, form, and admin UI
src/lib                 Types, validation, repositories, integration clients
supabase/migrations     Initial Postgres schema, indexes, and RLS policies
docs                    Product plan, architecture, API, QA, timeline
test                    Vitest coverage for validators
```

## Documentation

- [Product plan](docs/product-plan.md)
- [Architecture](docs/architecture.md)
- [API contract](docs/api.md)
- [Testing and QA](docs/testing-qa.md)
- [Timeline and budget](docs/timeline-budget.md)
- [Autoplan review](docs/autoplan-review.md)
