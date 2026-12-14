# cloudflare index

92 pages. Build on Cloudflare with Alchemy. Declare Workers, Durable Objects, R2, D1, KV and Queues in TypeScript, and bind each one into the Worker that uses it with a typed client.

| Page | File | Covers |
| --- | --- | --- |
| Cloudflare | `_overview.md` | Build on Cloudflare with Alchemy. Declare Workers, Durable Objects, R2, D1, KV and Queues in TypeScript, and bind each one into the Worker that uses it with a typed client. |
| Accounts and API tokens | `accounts-and-tokens.md` | How a Cloudflare account holds your Workers, storage and zones, how Alchemy signs in to it with OAuth or an API token, and how your Stack mints scoped tokens for CI and runtimes. |
| Local development | `local-development.md` | alchemy dev runs Workers in workerd with local simulators for KV, R2, D1, Queues, Hyperdrive, Workflows, Containers, and the Worker binding surface — browser rendering, images, email, cron, Stream, and more. |
| Migrating from Wrangler | `migrating-from-wrangler.md` | Move a Worker deployed by Wrangler, with its Durable Objects and R2 Buckets, to Alchemy without recreating it. |
| Setup | `setup.md` | Install Alchemy, create a Cloudflare account, and connect the two — OAuth or API token, saved to a local profile. No environment variables required. |
| What is Cloudflare? | `what-is-cloudflare.md` | The concepts behind Cloudflare — accounts, zones, the global network, Workers, bindings, Durable Objects, storage, queues, workflows, containers and API tokens — and how @alchemy.run/cloudflare models each of them. |

## ai/

| Page | File | Covers |
| --- | --- | --- |
| Add an AI Gateway | `ai/ai-gateway.md` | Wire an AI Gateway into your Worker, turn it into a typed Effect LanguageModel, and run generations and streams through Workers AI with caching, rate limiting, and logs. |
| Add AI Search (AutoRAG) | `ai/ai-search.md` | Stand up a Cloudflare AI Search (AutoRAG) pipeline over an R2 bucket with one Search call, bind it into your Worker as a typed Effect client, and answer questions over your own documents. |
| Effect AI | `ai/effect-ai.md` | Wire Effect's LanguageModel and Chat services into a Cloudflare Worker — read API keys with effect/Config, provide the model layer to your handler, plug in persistence. |
| Vector search with Vectorize | `ai/vectorize.md` | Create a Vectorize index, bind it to a Worker with SearchIndex, and run filtered nearest-neighbor queries over vector embeddings. |
| Run Workers AI models | `ai/workers-ai.md` | Bind Workers AI into your Worker with Cloudflare.Workers.AI — run inference and list models directly, or turn the binding into a typed Effect LanguageModel, no gateway required. |

## apis/

| Page | File | Covers |
| --- | --- | --- |
| Effect HTTP API | `apis/effect-http-api.md` | Build a schema-validated HTTP API with Effect's HttpApi module and deploy it as a Cloudflare Worker. |
| Effect RPC | `apis/effect-rpc.md` | Build a typed RPC API with Effect's Rpc module and deploy it as a Cloudflare Worker. |
| Schemaless RPC | `apis/schemaless-rpc.md` | Typed RPC between Workers, Durable Objects, and Containers with no schema — bind the class, get the client. |

## compute/

| Page | File | Covers |
| --- | --- | --- |
| Add a Workflow | `compute/add-a-workflow.md` | Orchestrate durable, multi-step work with Cloudflare Workflows — automatic retries, replayable steps, and at-least-once delivery. |
| Browser rendering | `compute/browser-rendering.md` | Attach Cloudflare Browser Rendering to a Worker — run quick actions like markdown and scrape, stream screenshots and PDFs, or drive the raw binding with puppeteer. |
| Workers Cache | `compute/cache.md` | Serve responses from Cloudflare's edge cache before your Worker even runs — enable it with one yield, control it with standard headers, purge it by tag from inside a handler. |
| Code updates | `compute/code-updates.md` | What happens to running Workers and Durable Objects when you deploy, how to choose when Durable Objects pick up new code, and how to write tests that see the code you just deployed. |
| Container lifecycle | `compute/container-lifecycle.md` | Start, stop, wait for, and restore a Cloudflare Container from its Durable Object — and save its filesystem as a snapshot to restore later. |
| Containers | `compute/containers.md` | Cloudflare Containers run long-lived processes beside a Durable Object — declare a typed container class, implement its runtime in a separate file, and alchemy builds the image, pushes it, and wires the DO pairing. |
| Bind to another Worker's Durable Object | `compute/cross-worker-durable-object.md` | Share a Durable Object across multiple Workers — one Worker hosts the runtime, others bind to it by scriptName for a typed RPC stub — and move the host later with the data intact. |
| Durable Objects | `compute/durable-objects.md` | Durable Objects are globally-unique stateful instances with transactional storage — define one as an Effect, persist state per key, expose typed RPC methods, and stream values back to the caller. |
| Effect workflows | `compute/effect-workflows.md` | Run Effect workflows on Cloudflare, on Durable Objects or Cloudflare Workflows. Declare a workflow with effect/workflow, implement it with Workflows.layer, start runs with Workflows.RunWorkflow, and let them sleep, wait for signals and undo steps durably. |
| Worker entrypoints | `compute/entrypoints.md` | Declare named WorkerEntrypoint classes as class tags, add them to a Worker beside its default export, and bind them from other Workers, from the Worker's own code, or as the route for a Container's outbound requests. |
| Gradual deployments | `compute/gradual-deployments.md` | Roll out Worker deploys incrementally — upload preview versions, canary a percentage of live traffic, ramp to 100%, pin users to a version during the rollout, and verify which version served each request. |
| Accept WebSockets | `compute/hibernatable-websockets.md` | Accept WebSocket connections in a Durable Object, broadcast between peers, and survive Cloudflare's hibernation. |
| Worker Previews | `compute/previews.md` | Deploy a branch or pull request as a first-class Preview of another Worker — its own URL, bindings, and isolated Durable Object state, without touching production traffic. |
| Python Workers | `compute/python-workers.md` | Deploy Cloudflare Python Workers by pointing main at a .py file — alchemy uploads the modules, vendors pyproject.toml dependencies with uv, and serves them locally through workerd's built-in Pyodide. |
| Rate limiting | `compute/rate-limiting.md` | Throttle requests inside a Worker with Cloudflare's Rate Limiting binding — declare the limit on the binding, count arbitrary keys at runtime, handle failures as typed errors. |
| Run a Container | `compute/run-a-container.md` | Run a long-lived container alongside a Durable Object, expose RPC methods, and proxy HTTP requests to ports inside the container. |
| Accept TCP connections | `compute/tcp.md` | Serve raw TCP from a Worker's connect handler, expose it on a public port with Spectrum, and open TCP connections to it from other Workers. |
| Worker Loader | `compute/worker-loader.md` | Load and run ephemeral Workers at runtime from inline source — each in its own sandboxed isolate, with optional outbound-network control and typed RPC entrypoints. |
| A Worker per tenant | `compute/workers-for-platforms-multi-tenant.md` | Build a multi-tenant platform on Workers for Platforms — a template Worker, a Worker per tenant put at runtime with WriteScripts, an outbound Worker for egress, limits, and the namespace's protection. |
| Workers for Platforms | `compute/workers-for-platforms.md` | Run your customers' Workers in your own account — create a dispatch namespace, upload user Workers into it, and route requests from a platform Worker with the Get binding. |
| Workers | `compute/workers.md` | Cloudflare Workers are the compute Runtime of every Alchemy app — declare the Worker and its handler in one file, bind resources with full type safety, and call other Workers over schemaless RPC. |
| Workflows | `compute/workflows.md` | Cloudflare Workflows run durable multi-step jobs — define a typed workflow class, checkpoint steps with task and sleep, trigger instances from a Worker, and poll status until completion. |

## data/

| Page | File | Covers |
| --- | --- | --- |
| Store Git Repos with Artifacts | `data/artifacts.md` | Use Cloudflare Artifacts to create Git repos at runtime and hand out clone tokens, all from a tiny Worker. |
| Branch from a shared database | `data/branch-from-shared-database.md` | Have ephemeral PR-preview stages reference a long-lived Neon or PlanetScale database from a staging stage instead of provisioning their own — fast previews, cheap branches, no extra clusters. |
| Drizzle on D1 | `data/d1-drizzle.md` | Deploy committed SQLite migrations to D1 and query the database from a Worker with Drizzle. |
| D1 | `data/d1.md` | How D1 runs a SQLite database for your app, where its primary and read replicas live, how migrations are applied on deploy, and how Workers query it through a binding or Effect SQL. |
| Add Drizzle ORM | `data/drizzle.md` | Deploy a Cloudflare Worker with Drizzle queries, Hyperdrive connections, and reviewed, committed migrations on Neon or PlanetScale. |
| Private database (Workers VPC) | `data/hyperdrive-private-database.md` | Connect Hyperdrive to a database inside a private network — such as Aurora in an AWS VPC — through a Cloudflare Tunnel and a Workers VPC Service, with no public endpoint. |
| Hyperdrive | `data/hyperdrive.md` | Cloudflare Hyperdrive pools connections to your external Postgres or MySQL database at the edge — provision a database (Neon or PlanetScale), front it with Hyperdrive, and bind the connection into your Worker. |
| Iceberg tables | `data/iceberg-tables.md` | Turn an R2 bucket into an Apache Iceberg warehouse with Cloudflare's catalog, manage tables with schema evolution and maintenance, and query them from Spark, DuckDB, or PyIceberg. |
| KV | `data/kv.md` | How Workers KV replicates values to every city for fast reads, what eventual consistency means for writes, and how Workers read, write, list and expire keys through access-scoped bindings. |
| Pipelines | `data/pipelines.md` | Ingest events into R2 with Cloudflare Pipelines — a typed stream, a SQL pipeline, and a sink that writes JSON or Parquet files, or Apache Iceberg tables. |
| Prisma ORM with Postgres | `data/prisma.md` | Deploy Prisma ORM v8 on Cloudflare Workers with Neon Postgres, Hyperdrive, controlled migrations, and Effect-native queries. |
| R2 presigned URLs | `data/r2-presigned-urls.md` | Mint presigned R2 URLs so browsers upload and download objects directly, with the same code in alchemy dev and in production, from Effect-native or async Workers. |
| R2 | `data/r2.md` | How R2 Buckets store objects under keys with no egress fees, how Workers read and write them through access-scoped bindings, and how to share, serve, expire and delete what you store. |
| Shared database across stages | `data/shared-database.md` | Have ephemeral PR-preview stages reference a long-lived Neon or PlanetScale database from a staging stage instead of provisioning their own — fast previews, copy-on-write branches, no extra clusters. |

## email/

| Page | File | Covers |
| --- | --- | --- |
| Email | `email/_overview.md` | Cloudflare Email Routing turns a zone into a mail endpoint — enable routing, verify destinations, forward with rules and a catch-all, hand mail to a Worker, and send from Workers with the send_email binding. |
| Receive email in a Worker | `email/email-worker.md` | Receive inbound mail in a Cloudflare Worker with Cloudflare.email({ zone }).subscribe(...) — auto-creates routing and forwarding rules. |
| Send & receive email | `email/send-and-receive.md` | Enable Email Routing on a zone, verify destination addresses, forward inbound mail with rules and a catch-all, and send email from a Worker with the send_email binding. |

## frontend/

| Page | File | Covers |
| --- | --- | --- |
| Astro | `frontend/astro.md` | Deploy an Astro site to Cloudflare Workers with Cloudflare.Website.Astro — SSR in the Worker, prerendered pages as static assets, sessions backed by an auto-provisioned KV namespace, and route caching on Workers Cache. |
| Effect UI | `frontend/effect-ui.md` | Deploy Effect UI SPA, SSR, SSG, and hybrid applications to Cloudflare Workers. |
| Foldkit | `frontend/foldkit.md` | Deploy Foldkit SPA, SSR, SSG, and hybrid applications to Cloudflare Workers. |
| Frontend frameworks | `frontend/frontends.md` | Deploy Vite, Foldkit, Effect UI, Astro, Next.js, vinext, Nuxt, SvelteKit, Waku, or any static build to Cloudflare Workers with first-class Website resources. |
| Full-stack TanStack Start + RPC + Drizzle | `frontend/full-stack-tanstack-rpc-drizzle.md` | Build a reactive full-stack app on Cloudflare — a TanStack Start UI that drives an Effect RPC backend over Drizzle and Neon Postgres, with browser state wired through Effect 4's native atom RPC. |
| Next.js | `frontend/nextjs.md` | Deploy a Next.js app to Cloudflare Workers with Cloudflare.Website.Nextjs — the OpenNext pipeline, writable ISR, and wrangler-free local dev. |
| Nuxt | `frontend/nuxt.md` | Deploy a Nuxt app to Cloudflare Workers with Cloudflare.Website.Nuxt — nitro's cloudflare_module preset, native nuxt.config.ts loading, and wrangler-free local dev. |
| Octane | `frontend/octane.md` | Deploy an OctaneJS fullstack app to Cloudflare Workers with Cloudflare.Website.Octane — native Octane and Vite configuration, no hosting adapter or Wrangler file required. |
| React Router | `frontend/react-router.md` | Deploy React Router v8 — including React Server Components — to Cloudflare with Cloudflare.Website.Vite and viteEnvironments. |
| SolidStart | `frontend/solidstart.md` | Deploy SolidStart to Cloudflare with Cloudflare.Website.Vite — plus the hand-rolled SolidJS SSR variant for full control over the server entry. |
| Static sites | `frontend/static-site.md` | Deploy any build command's output directory as Cloudflare Worker static assets with Cloudflare.Website.StaticSite — custom edge Workers, framework-native local dev, and memoized rebuilds. |
| SvelteKit | `frontend/sveltekit.md` | Deploy a SvelteKit app to Cloudflare Workers with Cloudflare.Website.SvelteKit — a wrangler-free in-memory adapter, real bindings on platform.env, and full-HMR local dev. |
| TanStack Start | `frontend/tanstack-start.md` | Deploy TanStack Start (React or Solid) to Cloudflare with Cloudflare.Website.Vite — SSR, typed Worker bindings, and HMR dev with real cloud resources. |
| Vinext | `frontend/vinext.md` | Deploy vinext to Cloudflare Workers with the shared Website API, native local development, and KV-backed caching. |
| Add a React SPA | `frontend/vite-spa.md` | Ship a React single-page app from the same Stack as your Worker — built with Vite and deployed to Cloudflare in one command. |
| Vite | `frontend/vite.md` | Deploy any pure-Vite app to Cloudflare Workers with a single resource. |
| Vue | `frontend/vue.md` | Deploy a Vue single-page app to Cloudflare with the Vite resource — one declaration, no Wrangler config. |
| Waku | `frontend/waku.md` | Deploy a Waku app to Cloudflare Workers with Cloudflare.Website.Waku — RSC server in the Worker, SSG pages as static assets, and a custom-entry seam for Durable Objects. |

## messaging/

| Page | File | Covers |
| --- | --- | --- |
| Scheduled jobs with Cron Triggers | `messaging/cron.md` | Run Worker code on a schedule — declare a cron expression with an Effect handler, deploy it, and prove the trigger fires with a bounded polling test. |
| React to GitHub events from a Worker | `messaging/github-events.md` | Subscribe a Cloudflare Worker to GitHub repository webhooks with typed payloads — alchemy provisions the webhook and verifies delivery signatures. |
| K2 streams | `messaging/k2.md` | Cloudflare K2 is a durable, replayable log. Produce records from Workers with the WriteStream binding, then consume them from a long-running host with consumeStreamRecords. |
| Queues | `messaging/queues.md` | How Cloudflare Queues carry messages from producer Workers to a consumer in batches, with retries and dead-letter queues, and how platform events like Workflow completions arrive on a Queue. |

## networking/

| Page | File | Covers |
| --- | --- | --- |
| Custom domains & routes | `networking/custom-domains.md` | Serve Workers from your own domain — create or adopt a Zone, attach custom domains, route hostname patterns, manage DNS records, and control the workers.dev subdomain. |
| Domains & DNS | `networking/domains.md` | Manage Cloudflare zones, DNS records, DNSSEC, and zone settings as resources — and safely adopt the domains you already have. |
| Federated APIs | `networking/federated-apis.md` | Serve one API at one URL from many Workers — each path handled by its own least-privilege Worker, routed by Cloudflare's zone routes with no gateway Worker, and emulated locally by alchemy dev. |
| Expose private origins with Tunnel | `networking/tunnel.md` | Connect a private origin to Cloudflare's edge with a Tunnel, declare its ingress rules as a Configuration resource, and point DNS at it with a proxied CNAME. |

## observability/

| Page | File | Covers |
| --- | --- | --- |
| Analytics Engine | `observability/analytics-engine.md` | Write time-series data points from a Worker with Workers Analytics Engine — declare a dataset, bind it with WriteDataset, and query it later over Cloudflare's SQL API. |
| Ship Worker telemetry to Axiom | `observability/axiom-observability.md` | Declare Axiom datasets, a least-privilege ingest token, and monitors in the same Stack as the Worker that emits the telemetry — or let Cloudflare push Workers Logs to Axiom natively. |
| Native Workers tracing | `observability/workers-tracing.md` | Mirror Effect spans into Cloudflare Workers Observability with Cloudflare.Telemetry() — the same Layer shape as Axiom.Telemetry, with Cloudflare owning sampling and export. |

## security/

| Page | File | Covers |
| --- | --- | --- |
| Protect a Worker with Access | `security/access.md` | Put Cloudflare Access in front of a Worker with the access prop — per-Worker policies, shared applications, ctx.access identity at runtime, and a local dev simulation. |
| Secrets & env | `security/secrets-env.md` | Bind env vars and secrets to Workers with effect/Config, generate stable tokens with Alchemy.Random, and graduate to Secrets Store when secrets are shared across Workers. |
| Secrets Store & auth tokens | `security/secrets-store.md` | Store secrets in Cloudflare's account-level Secrets Store, generate stable tokens with Alchemy.Random, and read them in a Worker through the ReadSecret binding. |
| Turnstile CAPTCHA | `security/turnstile.md` | Manage Cloudflare Turnstile widgets as resources — deploy a widget, embed its sitekey in HTML, and verify tokens server-side with the redacted secret. |

## tutorial/

| Page | File | Covers |
| --- | --- | --- |
| Part 1: Your First Stack | `tutorial/part-1.md` | Install Alchemy, create a Stack with a Cloudflare R2 Bucket, and deploy it. |
| Part 2: Add a Worker | `tutorial/part-2.md` | Create a Cloudflare Worker, bind the R2 Bucket, and implement GET/PUT routes. |
| Part 3: Testing | `tutorial/part-3.md` | Write integration tests that deploy your stack and make HTTP requests against your live Worker. |
| Part 4: Local Dev | `tutorial/part-4.md` | Run your stack locally with alchemy dev for hot reloading and instant feedback. |
| Part 5: CI/CD | `tutorial/part-5.md` | Set up GitHub Actions for automated deployments, PR previews, and remote state — with Cloudflare credentials managed as code. |
| Part 6: Observability | `tutorial/part-6.md` | Ship your Worker traces and logs to Axiom — datasets, an ingest token, and the Axiom.Telemetry binding layer declared in the same Stack as the Worker they observe. |
