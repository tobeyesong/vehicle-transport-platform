# Vehicle Transportation Platform Product Plan

## Product

Atlas Auto Logistics is a vehicle transportation platform for athletes, agents, managers, dealerships, and retail customers. Phase 1 ships the trust loop: authenticated users can request quotes, manage vehicle profiles, track shipments, receive notifications, and let staff operate an admin queue.

## Primary users

| User | Job | What they need first |
| --- | --- | --- |
| Athlete | Move a high-value vehicle around training, trades, homes, and events | Confidence that pickup and delivery windows will be met |
| Agent or manager | Coordinate logistics for several clients | Multi-customer visibility, exceptions, and clean communication |
| Dealership | Move inventory between stores or buyers | Fast quote turnaround and condition evidence |
| Retail customer | Ship a car during a move or purchase | Price clarity, status updates, and fewer calls |
| Internal ops | Price lanes, assign carriers, resolve exceptions | A queue that exposes blockers before customers chase |

## Phase 1 scope

1. Authentication with Supabase Auth and organization memberships.
2. Customer dashboard with active shipments, quotes, vehicles, and notifications.
3. Shipment management with statuses, timeline events, carrier assignment, and delivery windows.
4. Quote request flow with validation and HubSpot deal sync.
5. Vehicle profiles with VIN last 6, condition, enclosed requirement, and photos.
6. Notifications for quote readiness, carrier assignment, ETA changes, and exceptions.
7. Admin dashboard for quote SLA, escalations, CRM gaps, and manual ops queue.
8. Stripe payment intent scaffold for shipment deposits or full payment.

## Not in Phase 1

| Item | Why deferred |
| --- | --- |
| Carrier matching engine | Needs carrier supply, historical lane data, insurance rules, and dispatch workflows |
| AI dispatch assistant | Needs real dispatch transcripts and safety rules before automation |
| CRM automation beyond deal creation | Phase 1 should prove the quote and shipment workflow first |
| Native mobile app | Responsive portal is enough until usage proves a mobile-only workflow |
| Carrier portal | Internal admin can manage carriers manually during early demand validation |

## Success metrics

| Metric | Phase 1 target |
| --- | --- |
| Quote request completion | 80%+ of started quote forms submitted |
| Manual quote SLA | Median under 4 business hours |
| Customer support deflection | 50% fewer "where is my car" calls for tracked shipments |
| Shipment status freshness | 95% of active shipments updated within 24 hours |
| Payment collection | 90%+ successful payment intent completion for accepted quotes |

## Timeline

| Phase | Duration | Deliverables |
| --- | --- | --- |
| Discovery and UX lock | 1 week | User flows, permissions matrix, data model, quote/shipment states |
| Foundation | 1-2 weeks | Next.js app, Supabase schema, auth, org memberships, base layouts |
| Customer portal | 2 weeks | Dashboard, quote flow, vehicle profiles, shipment timeline, notifications |
| Admin ops | 1-2 weeks | Work queue, quote management, shipment edits, exception handling |
| Integrations | 1 week | Stripe payment intents, HubSpot deal sync, webhook handlers |
| QA and launch | 1 week | Test pass, seed data, deployment checklist, docs |

Expected MVP: 7-9 weeks for a production-quality Phase 1. The posted $5,000-15,000 range fits a strong prototype or narrow MVP, not a fully hardened marketplace with all integrations and ops edge cases.
