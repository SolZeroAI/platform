# workerd index

34 pages. Build on workerd with Alchemy. Declare Workers, Durable Objects, KV, R2, D1 and Queues in TypeScript, and run them on a workerd cluster you host on Docker, Kubernetes or AWS.

| Page | File | Covers |
| --- | --- | --- |
| workerd | `_overview.md` | Build on workerd with Alchemy. Declare Workers, Durable Objects, KV, R2, D1 and Queues in TypeScript, and run them on a workerd cluster you host on Docker, Kubernetes or AWS. |
| AWS | `aws.md` | Run a workerd pool on ECS Fargate — tasks behind a Network Load Balancer, the cluster's state in an S3 bucket the tasks reach as their role, and its secrets in Secrets Manager. |
| Buckets and keys | `buckets-and-keys.md` | What holds a workerd cluster together — the bucket its instances share and the key they prove membership with — who can do what with each, and how to give a pool a bucket of your own. |
| Calling a Worker | `calling.md` | How a Worker calls another Worker of its pool — typed RPC methods with bindWorker, plain HTTP with Fetch, and a Durable Object class another Worker hosts. |
| Cron | `cron.md` | Run a Worker on a schedule on a workerd pool — declare the cron beside the code that handles it, and what the pool's one scheduler does when a run fails or overlaps. |
| D1 | `d1.md` | A D1 database on a workerd pool is a SQLite database in one Durable Object — declare it, query it with prepared statements or Effect SQL, and create its schema. |
| Databases and analytics | `databases.md` | Reach a database outside the pool through a Hyperdrive binding, and forward Analytics Engine data points to a Worker. |
| Differences from Cloudflare | `differences-from-cloudflare.md` | What a Worker written for Cloudflare finds different on a workerd pool — the services that aren't there, the ones that behave differently, and the props that have no meaning off Cloudflare's network. |
| Docker | `docker.md` | Run a workerd pool on a Docker swarm — on your machine with a store of the pool's own, or on a remote swarm with a bucket you bring. |
| Durable Objects | `durable-objects.md` | A Durable Object on a workerd pool is one instance per name with its own SQLite database — define one as an Effect, persist state, expose typed RPC methods, and hold WebSockets. |
| Dynamic Workers | `dynamic-workers.md` | Load and run a Worker at runtime from code held as a string on a workerd pool — code a customer uploads or a model writes — and what isolation it does and doesn't give you. |
| Fly | `fly.md` | Run a workerd pool on Fly Machines — one App whose Machines cluster over its private IPv6 network, with each Worker's port published with TLS on the App's hostname. |
| GCP | `gcp.md` | Run a workerd pool on Google Cloud — Compute Engine VMs behind a passthrough load balancer, or a Cloud Run worker pool with a public front per Worker, with the cluster's state in a Cloud Storage bucket the nodes reach as their service account. |
| Hetzner | `hetzner.md` | Run a workerd pool on Hetzner Cloud — Servers running workerd in Docker that cluster over a private Network, with each Worker's port open on the Servers' public addresses. |
| Kubernetes | `kubernetes.md` | Run a workerd pool on Kubernetes — a Deployment of workerd pods and a Service with a port for each Worker, with the cluster's state in a bucket the pods' identity can write. |
| KV | `kv.md` | A KV namespace on a workerd pool is a key-value store kept in Durable Objects — declare it, bind it for reading or writing, and what that makes different from Cloudflare KV. |
| Leaders and durability | `leaders-and-durability.md` | The two promises a workerd cluster makes — one instance runs a Durable Object at a time, and no acknowledged write is lost — and what happens when an instance stops or fails. |
| Workflows | `native-workflows.md` | Run a native Workflow on a workerd pool — a class whose steps are recorded as they finish, with durable sleeps and events, on workerd's own Workflows engine. |
| Networks | `networks.md` | The two ports of a workerd instance — the one that serves a Worker and the one instances reach each other on — and how each platform's pool exposes the first and protects the second. |
| Pools | `pools.md` | A workerd pool is the group of instances that run your Workers — how to declare one, put Workers on it, scale it, split it, and choose the workerd release it runs. |
| Queues | `queues.md` | A queue on a workerd pool delivers messages from Workers that send them to the one Worker that consumes them — declare it, send to it, consume it, and retry what fails. |
| R2 | `r2.md` | An R2 bucket on a workerd pool stores each object in the pool's own bucket — declare it, bind it for reading or writing, and what the binding does and doesn't cover. |
| Railway | `railway.md` | Run a workerd pool on a Railway Service — replicas that cluster over the project's private IPv6 network, with each Worker on a generated domain of its own. |
| Rate limiting | `rate-limiting.md` | Limit how often a key may call a Worker on a workerd pool, and what counting on each instance means for the limit you set. |
| Rollouts | `rollouts.md` | What a deploy does to a running workerd pool — a new image rolled out instance by instance, objects handed over as each one stops, and what both versions must tolerate meanwhile. |
| Secret keys and caches | `secret-keys.md` | Sign and encrypt with a key a Worker's code can't read, and cache computed values in an instance's memory. |
| Secrets | `secrets.md` | How a secret reaches a Worker on a workerd pool — read with Config, kept out of the node image, and delivered through the platform's own secret store. |
| Setup | `setup.md` | Install the workerd provider and the provider for the platform you run it on, and get Docker ready to run a workerd cluster on your machine. |
| Tail Workers | `tail-workers.md` | Send a Worker's logs, exceptions and request outcomes to another Worker of the pool, and route its outbound requests through one. |
| What is workerd? | `what-is-workerd.md` | The concepts behind workerd — instances, clusters, the bucket, leaders, Workers, Durable Objects and the services built on them — and how @alchemy.run/workerd models each of them. |
| Workers | `workers.md` | A Worker on a workerd pool is the same two-phase program it is on Cloudflare — declare it with its handler in one file, bind resources with full type safety, and give it a pool to run on. |
| Effect Workflows | `workflows.md` | Run durable Effect workflows on a workerd pool — each run is a Durable Object that journals its steps, sleeps without compute, waits for signals, and survives its instance stopping. |

## tutorial/

| Page | File | Covers |
| --- | --- | --- |
| Part 1: Your First Cluster | `tutorial/part-1.md` | Run a three-instance workerd cluster on Docker, and deploy a Worker to it. |
| Part 2: A Room for Each Name | `tutorial/part-2.md` | Give each chat room a Durable Object with its own SQLite database, and call it from the Worker. |
