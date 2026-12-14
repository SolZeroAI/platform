# domain index

57 pages. A domain-driven design framework for Effect. Model your business as commands, aggregates, decisions, events, views, projections and policies, test it in memory, and run it on Durable Objects on Cloudflare, Rivet or Effect Cluster.

| Page | File | Covers |
| --- | --- | --- |
| Domain | `_overview.md` | A domain-driven design framework for Effect. Model your business as commands, aggregates, decisions, events, views, projections and policies, test it in memory, and run it on Durable Objects on Cloudflare, Rivet or Effect Cluster. |
| Aggregate | `aggregate.md` | How an aggregate holds state, decides commands, applies events, and keeps its rules consistent. |
| Annotations | `annotations.md` | Describe every declaration in an @alchemy.run/domain model, show the descriptions in MCP tools, CLI help and OpenAPI, and add keys of your own for tooling built on the model. |
| Api | `api.md` | How an Api publishes a model to one kind of client, how it's served, and how a typed client calls it. |
| History at scale | `backfill.md` | How a deploy backfills new views and projections on Cloudflare, how long it takes, and how to run a large Domain within Cloudflare's limits. |
| Sign in with better-auth | `better-auth.md` | Sign users in to a Domain Api with GitHub or Google through better-auth, and give every command and view the signed-in user. |
| CLI | `cli.md` | Run an Api's calls from a terminal, as a person or an agent, against the deployed Api. |
| Closing the books | `closing-the-books.md` | How to keep a long-lived record small by giving each period its own aggregate instance, and when to compact, archive or remove a period instead. |
| Cloudflare Durable Objects | `cloudflare.md` | Host a domain model on Durable Objects behind a Worker, with live reads over WebSockets. |
| Command | `command.md` | How a command names the instance it is for, carries its data, declares every outcome, and is handled exactly once. |
| Compaction | `compaction.md` | How a compaction replaces an aggregate instance's history with a roll-up of its state, where the replaced events go, and when an instance compacts. |
| Correcting mistakes | `correcting-mistakes.md` | Put right events that should never have been recorded by recording the facts that reverse them, so every view, projection, policy and saga follows, and know when a rewrite or a storage restore is the wrong tool. |
| Crypto-shredding | `crypto-shredding.md` | Seal personal data under a key kept per person, and erase it everywhere at once by deleting the key, including the copies a rewrite can't reach. |
| Deadlines | `deadlines.md` | Give a waiting process a time limit with a scheduled command, and let the aggregate decide whether the deadline or the action wins. |
| Decision | `decision.md` | How a decision implements one command across several aggregate instances, and commits what it records on all of them or on none. |
| Effect Cluster | `effect-cluster.md` | Host a domain model on Effect Cluster entities, with its state in Postgres and its runners on any cloud. |
| Effect UI | `effect-ui.md` | Derive Effect UI Command and Query services from an Api, read Views as stream query entries, and follow event feeds with Subscriptions. |
| Erasing personal data | `erasing-personal-data.md` | Remove a person's data from every aggregate that recorded it and everything built from those events, as one process that survives failures. |
| Event | `event.md` | What an event records, what to put in it, how it's stored, and how the rest of the model consumes it. |
| External System | `external-system.md` | Declare the outside systems your model calls in the model's own language, implement them with Layers, and turn their events into commands. |
| Integrate with Foldkit | `foldkit.md` | Derive Foldkit Commands from an Api, ask its queries, follow View snapshots, and seed the Model from Flags. |
| Frontends | `frontends.md` | Drive a Domain Api from a browser app. Effect UI is recommended; Foldkit and any other framework work through the same typed client. |
| Plain HTTP and OpenAPI | `http-api.md` | Publish an Api as a plain HTTP JSON API, with an OpenAPI document, from the same Api. |
| In memory | `in-memory.md` | Run a domain model in a single process, for tests and for apps that don't need Cloudflare. |
| Offline and local first | `local-first.md` | Choose how local an app is, and keep it working offline by recording intents and sending them when the connection returns. |
| MCP | `mcp.md` | Give an agent the commands and reads of an Api as tools, inside the app with Effect AI, or outside it over MCP. |
| Domain Model | `model.md` | What a domain model contains, how it processes every command, and how you declare, run and use one. |
| Observability | `observability.md` | Trace how commands, events and reactions flow through an @alchemy.run/domain model, across Durable Objects and over hours. Automatic spans, correlation ids and metrics, plus the attributes your handlers record. |
| Optimistic updates | `optimistic-updates.md` | Show pending intent, confirm it by commandId from a View feed, and retry an unknown outcome safely. |
| Policy | `policy.md` | How a policy reacts to events with commands and calls to outside systems, and how to make it safe to run more than once. |
| Project layout | `project-layout.md` | How to lay out an @alchemy.run/domain project. One file per building block, named after its noun and its kind; folders per subdomain; a pure domain package, a server package that hosts it, and an Effect UI web package, wired in one stack. |
| Projection | `projection.md` | How a projection consumes events into a store you own, in order per key, batched and replayable, and why it never sends commands. |
| Query | `query.md` | How a query serves a projection's store to clients across keys, typed, authorized by its handler, paged by cursor, and consistent with the caller's own writes. |
| Rewrite | `rewrite.md` | How a rewrite changes events an aggregate instance has already recorded, and how its state, views, projections and streams follow. |
| Rivet | `rivet.md` | Host a domain model on Rivet Durable Objects, on nodes in any cloud, and serve its Apis from any runtime. |
| Saga | `saga.md` | A process that spans several aggregates and takes time, run step by step as an Effect workflow, with steps that undo earlier ones when a later one fails. |
| Sealed Value | `sealed-value.md` | How a sealed value keeps a field encrypted under one subject's key, what the model sees of it, how a handler opens it, and what opening returns once the key is shredded. |
| Sessions and middleware | `sessions.md` | Authenticate every request, carry who is asking into the domain, and sign browsers in with a cookie. |
| Story | `story.md` | A specification you can run. Given some history, when a command is sent, then these events are recorded. |
| Stream | `stream.md` | How a stream keeps a keyed, append-only log that a projection writes and clients read through an Api, with its latest entry as the current value. |
| Testing an Api | `testing-apis.md` | Test what each client may do and see, in process, over HTTP, and against a real deployment. |
| Testing a model | `testing-models.md` | Test your model's rules, views, policies and deadlines with stories that run it in memory. |
| Unique values | `unique-values.md` | Keep a value unique across every customer by giving the value an aggregate of its own, and deciding the claim together with what it's for. |
| What can be verified | `verifiable-code.md` | The TypeScript, the Effect helpers and the schemas that Verify supports, and what happens to code outside that set. |
| Verifying a model | `verifying-models.md` | Write down what must always be true of your model, and have it proved, or searched for a sequence of commands that breaks it. |
| Views as security boundaries | `view-security.md` | Decide who may read each view, keep watches honest as data changes hands, and give each audience a view of its own. |
| View | `view.md` | How a view folds events into a read model per key, emits events of its own, combines other views, and serves reads. |
| What is Domain-Driven Design? | `what-is-ddd.md` | The concepts of Domain-Driven Design, event sourcing and CQRS, and how they fit together to model a business. |
| workerd | `workerd.md` | Host a domain model on the Durable Objects of a workerd pool you run yourself, and serve its Apis from the Worker that hosts it. |

## tutorial/

| Page | File | Covers |
| --- | --- | --- |
| Part 1: Model an account | `tutorial/part-1.md` | Declare events, commands and rejections, decide them in an aggregate, check it with stories, and prove a rule about it. |
| Part 2: Read it with a view | `tutorial/part-2.md` | Show each account's balance and a statement of every movement, kept up to date as events arrive. |
| Part 3: React with a policy | `tutorial/part-3.md` | Register customers, and open a main account for each one with a policy. |
| Part 4: Expose an Api | `tutorial/part-4.md` | Authenticate requests, let customers act only on their own accounts, expose the bank through a typed Api, and verify the whole bank. |
| Part 5: Deploy to Cloudflare | `tutorial/part-5.md` | Host the bank on Durable Objects behind a Worker, run it locally, deploy it, and watch a balance change live. |
| Part 6: Build the UI with Effect UI | `tutorial/part-6.md` | A browser app that signs in with a cookie, opens an account, deposits, and shows its balance live. |
| Part 7: Observe it | `tutorial/part-7.md` | Send the bank's traces and logs to Axiom, follow a deposit through every Durable Object it reaches, and trace clicks from the browser. |
| Part 8: Change a deployed model | `tutorial/part-8.md` | Change what a view computes after it has data, add a view over every account, and follow what each deploy does with the events already recorded. |
