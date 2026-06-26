# Testing and QA

## Current checks

```bash
bun run typecheck
bun run lint
bun test
bun run build
```

Latest browser QA covered `/`, `/quote`, `/shipments`, `/vehicles`, and `/admin` at 390px, 768px, and 1440px. Assertions checked page render success, no horizontal overflow, no local content overflow, expected desktop sidebar behavior, expected mobile disclosure navigation, and heading fit.

## Phase 1 test plan

| Flow | Coverage |
| --- | --- |
| Quote request validation | Unit tests for required fields, state codes, dates, and budget |
| Shipment status update | Route handler test for bad status, missing shipment, and valid update |
| RLS policies | Supabase local test users across customer, dealer, agent, and admin orgs |
| Stripe webhook | Signature pass, signature fail, duplicate event |
| HubSpot webhook | Timestamp replay rejection, signature pass, signature fail |
| Customer dashboard | Browser test for responsive layout and no overlapping text |
| Admin queue | Browser test for urgent/high/normal severity rendering |

## QA checklist before production

1. Create customer, agent, dealer, and admin accounts.
2. Confirm each role only sees its own organization data.
3. Submit a quote with missing fields and verify useful errors.
4. Submit a valid quote and verify HubSpot deal creation.
5. Accept a quote and verify Stripe payment intent creation.
6. Send duplicate Stripe webhook event and verify one state transition.
7. Update shipment as admin and verify customer sees the latest event.
8. Verify mobile at 390px, tablet at 768px, desktop at 1440px.
