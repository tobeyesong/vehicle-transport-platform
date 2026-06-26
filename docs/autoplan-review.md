# /autoplan Review Report

## Plan summary

Build a public Next.js, TypeScript, Supabase, Stripe, and HubSpot repo for a vehicle transportation platform. Phase 1 covers auth, customer dashboard, shipment management, quote requests, vehicle profiles, notifications, and admin operations.

UI scope: yes. Customer portal and admin dashboard are core surfaces.
DX scope: yes. The repo has API routes, setup docs, env template, migration, and tests.

## Phase 1: CEO Review

### Premises evaluated

| Premise | Assessment | Decision |
| --- | --- | --- |
| Athletes and agents need higher-touch vehicle transport than generic retail shippers | Reasonable. Timing, trust, and white-glove communication are sharper pains than raw price | Accept |
| Dealership and retail customers can share the same platform | Reasonable for Phase 1 if org roles and quote context are modeled cleanly | Accept |
| Carrier matching should wait | Correct. Without carrier supply, insurance rules, and lane history, matching automation is fake precision | Accept |
| Stripe and HubSpot are Phase 1 | Correct if quote acceptance and sales workflow matter from day one | Accept |

### Existing code leverage map

| Sub-problem | Existing repo support |
| --- | --- |
| Next.js app | Created with `create-next-app` and App Router |
| Auth and database | Supabase client wrappers and SQL migration |
| Payments | Stripe payment intent and webhook wrapper |
| CRM | HubSpot client and webhook wrapper |
| Portal UX | Dashboard, quote, shipment, vehicle, and admin pages |

### Dream state

```text
CURRENT
  Static brief and no repo
THIS PLAN
  Public repo with executable portal, API, schema, docs, tests
12-MONTH IDEAL
  Carrier network, automated pricing, dispatch assistant, CRM lifecycle automation,
  compliance workflows, realtime tracking, and white-label agency/dealer portals
```

### Implementation alternatives

| Approach | Effort | Risk | Decision |
| --- | --- | --- | --- |
| Docs-only repo | Low | Looks thin and proves little | Rejected |
| Full scaffold with mock-backed UI and real integration seams | Medium | Some production work still remains | Accepted |
| Full production app with live Supabase project and deployed Stripe/HubSpot | High | Needs credentials and product decisions | Deferred |

### Not in scope

Carrier matching, AI dispatch, carrier portal, SMS/email provider, live deployment, and real credentials are deferred. They need business rules or secrets the repo should not invent.

## Phase 2: Design Review

| Dimension | Score | Finding | Decision |
| --- | --- | --- | --- |
| Information hierarchy | 8/10 | Dashboard starts with operational metrics and active shipments | Keep |
| Workflow clarity | 8/10 | Quote, shipment, vehicle, and admin paths are separate | Keep |
| Empty/error/loading states | 5/10 | API errors exist, UI empty/loading states need expansion | Add before launch |
| Responsive behavior | 8/10 | Layout has mobile nav, responsive grids, and browser-verified breakpoints | Keep testing new surfaces |
| Accessibility | 7/10 | Semantic labels and focusable controls exist | Add full keyboard/browser pass |
| Visual system | 8/10 | Restrained ops palette, no decorative landing page | Keep |
| Specificity | 9/10 | Screens map to concrete transportation workflows | Keep |

## Phase 3: Engineering Review

### Architecture graph

```text
src/app
  |-- pages -> components -> mock-data
  |-- api routes -> validators -> repository
  |                       |-- Supabase admin client
  |                       |-- HubSpot wrapper
  |                       |-- Stripe wrapper
supabase/migrations
  |-- schema, indexes, RLS policies
docs
  |-- architecture, API, QA, timeline
```

### Test diagram

| Flow | Code path | Coverage now | Gap |
| --- | --- | --- | --- |
| Quote validation | `quoteRequestSchema` | Unit tests in repo | Route handler tests still needed |
| Shipment list | `/api/shipments` | Build coverage | Add API tests |
| Shipment update | `/api/shipments/[id]` | Build coverage | Add status transition rules |
| Stripe webhook | `/api/webhooks/stripe` | Build coverage | Add signed webhook tests |
| HubSpot webhook | `/api/webhooks/hubspot` | Build coverage | Add replay/signature tests |
| Portal rendering | `src/app/page.tsx` | Build coverage | Add Playwright visual QA |

### Failure modes registry

| Failure | Severity | Current mitigation | Next fix |
| --- | --- | --- | --- |
| User sees another customer's shipment | Critical | RLS policy model | Test Supabase local roles |
| Duplicate webhook updates payment twice | High | Signature verification | Add webhook idempotency table |
| Admin changes shipment without audit | High | Admin route isolated | Add audit log table |
| Quote creates but CRM sync fails | Medium | Dry-run wrapper | Add retryable `crm_sync_jobs` worker |
| Customer misses pickup ETA change | Medium | Notifications table | Add email/SMS provider |

## Phase 3.5: DX Review

| Dimension | Score | Notes |
| --- | --- | --- |
| Time to hello world | 8/10 | `bun install && bun dev` opens mock-backed app |
| Env setup | 8/10 | `.env.example` documents required secrets |
| API clarity | 7/10 | Docs include request/response shape |
| Database setup | 8/10 | One Supabase migration |
| Error messages | 7/10 | Zod errors returned from APIs |
| Tests | 6/10 | Initial unit tests, more route/webhook tests needed |
| Deployment | 6/10 | Vercel-ready but no deploy config yet |
| Contribution clarity | 8/10 | README and docs present |

TTHW target: under 5 minutes for local mock mode.

## Decision Audit Trail

| # | Phase | Decision | Classification | Principle | Rationale | Rejected |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | CEO | Build repo scaffold instead of docs-only | Mechanical | Choose completeness | Public repo should prove execution | Docs-only |
| 2 | CEO | Defer carrier matching | Mechanical | Pragmatic | Needs supply data and carrier rules | Fake matching |
| 3 | Design | Make dashboard the first screen | Mechanical | Explicit over clever | Users need operations, not marketing | Landing page |
| 4 | Eng | Use Supabase RLS from first migration | Mechanical | Choose completeness | Auth bugs are expensive later | App-only permissions |
| 5 | Eng | Keep mock fallback for local demo | Taste | Bias toward action | Repo runs before credentials exist | Hard-fail without env |
| 6 | DX | Add docs and env template now | Mechanical | Boil lakes | Onboarding cost is near-zero here | README-only setup |

## Final gate

Recommended approval: approve as-is for repo foundation. The main taste decision is mock fallback. It is useful for public demo quality, but production code must replace it with authenticated Supabase queries before launch.
