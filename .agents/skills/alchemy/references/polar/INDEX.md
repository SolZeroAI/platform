# polar index

26 pages. Declare Polar products, prices, meters and benefits next to the code that sells them, and bill for usage from your Worker or Lambda.

| Page | File | Covers |
| --- | --- | --- |
| Polar | `_overview.md` | Declare Polar products, prices, meters and benefits next to the code that sells them, and bill for usage from your Worker or Lambda. |
| Metrics | `metrics.md` | Read Polar's revenue, subscription, churn, cost and margin metrics from a Worker or Lambda, and how cost data from usage events feeds them. |
| Organizations and tokens | `organizations-and-tokens.md` | How a Polar organization holds your catalog, how sandbox and production stay apart, and which token your deploys and runtimes use. |
| Setup | `setup.md` | Connect Alchemy to a Polar organization with an organization access token, in production or the sandbox. |
| Webhooks | `webhooks.md` | Receive Polar events — orders paid, subscriptions canceled, benefits granted — in a Worker, verified with Standard Webhooks signatures. |
| What is Polar? | `what-is-polar.md` | The concepts behind Polar — organizations, products and prices, meters and usage events, benefits, customers, checkout and webhooks — and how @alchemy.run/polar models each of them. |

## billing/

| Page | File | Covers |
| --- | --- | --- |
| Money flow | `billing/money-flow.md` | How a payment through Polar becomes your payout — Polar as merchant of record, sales tax and VAT, Polar's fees, and your balance. |
| Orders, refunds and disputes | `billing/orders-refunds-disputes.md` | Polar orders and why they're created, invoices and receipts, full and partial refunds, disputes and chargebacks, and charging a saved card off-session. |
| Subscriptions | `billing/subscriptions.md` | How Polar subscriptions move through trialing, active, past due, paused and canceled — renewals, failed payments, plan changes and proration, trials, and cancelling — and how to drive them from a Worker. |

## catalog/

| Page | File | Covers |
| --- | --- | --- |
| Benefits | `catalog/benefits.md` | Feature flags, meter credits, license keys, downloads and integrations that a Polar purchase grants and revokes. |
| Discounts | `catalog/discounts.md` | Polar discounts — percentage or fixed amounts off, for one payment, every payment, or some months — with codes, redemption limits and product scopes. |
| License keys | `catalog/license-keys.md` | Issue license keys with a Polar benefit, then activate, validate and deactivate them from your app or server — expiry, activation limits, usage limits and rotation. |
| Pricing as Code and Alchemy | `catalog/pricing-as-code.md` | How Polar's own Pricing as Code (polar.config.ts and catalog versions) relates to declaring your catalog with Alchemy, and why one organization uses one or the other. |
| Products and pricing | `catalog/products.md` | Declare Polar products — one-time purchases and subscriptions — with fixed, pay-what-you-want, per-seat, per-unit and metered prices, trials, currencies and tax behaviour. |

## customers/

| Page | File | Covers |
| --- | --- | --- |
| Checkout | `customers/checkout.md` | Sell with Polar's hosted checkout, through permanent checkout links or a checkout per visitor, with discounts, custom fields and embedding. |
| Customer portal | `customers/customer-portal.md` | Send customers to Polar's hosted customer portal with a customer session — what they can do there, how long a session lasts, and the settings that change what's allowed. |
| Customers and entitlements | `customers/customers.md` | Create Polar customers keyed by your user ids, check what they're entitled to, and send them to the customer portal, from a Worker or Lambda. |
| Seats and teams | `customers/seats.md` | Sell per-seat plans with Polar — team customers, assigning and revoking seats, invitations, and how benefits reach members. |

## tutorial/

| Page | File | Covers |
| --- | --- | --- |
| Part 1: Track usage | `tutorial/part-1.md` | Create a Worker that reports AI token usage to Polar, and a meter that adds it up. |
| Part 2: Set up the catalog | `tutorial/part-2.md` | Sell a Pro plan with a monthly fee, 100,000 included tokens, and a price per token after that. |
| Part 3: Checkout and customers | `tutorial/part-3.md` | Create a Polar customer per user, start a checkout for the Pro plan, and open the customer portal. |
| Part 4: Sync customer state | `tutorial/part-4.md` | Gate usage on a customer's token balance, and keep each user's plan up to date with Polar's customer.state_changed webhook. |
| Part 5: Go live | `tutorial/part-5.md` | Deploy the same Stack to a production Polar organization and pass Polar's account review. |

## usage/

| Page | File | Covers |
| --- | --- | --- |
| Credits | `usage/credits.md` | Include usage in a Polar plan with meter credits — when credits are granted, rollover, balances, overage, and crediting customers by hand. |
| Events | `usage/events.md` | Send usage events to Polar from a Worker or Lambda — the event's shape, idempotency, LLM token and cost fields, and the rules that decide which bill an event lands on. |
| Meters | `usage/meters.md` | Turn Polar usage events into billable quantities with meters — filters, aggregations, units, and archiving. |
