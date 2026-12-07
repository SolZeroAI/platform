# convex index

25 pages. Build on Convex with Alchemy. Declare projects and deployments in TypeScript, write queries, mutations and actions with Effect, and call them typed from your Workers and Lambdas.

| Page | File | Covers |
| --- | --- | --- |
| Convex | `_overview.md` | Build on Convex with Alchemy. Declare projects and deployments in TypeScript, write queries, mutations and actions with Effect, and call them typed from your Workers and Lambdas. |
| Setup | `setup.md` | Install @alchemy.run/convex, create a Convex team access token, and connect it with a profile or CI environment variables. |
| Teams and tokens | `teams-and-tokens.md` | How a Convex team holds your projects and deployments, how Alchemy signs in to it with a team access token, and the narrower keys your Stack creates for pushes, CI and runtimes. |
| What is Convex? | `what-is-convex.md` | The concepts behind Convex — teams, projects, deployments, tables, queries, mutations and actions, and self-hosting — and how @alchemy.run/convex models each of them. |

## deployments/

| Page | File | Covers |
| --- | --- | --- |
| Canonical URLs | `deployments/canonical-urls.md` | Set the URL a Convex deployment reports as its own. |
| Custom domains | `deployments/custom-domains.md` | Serve a Convex deployment from your own domain. |
| Deploy keys | `deployments/deploy-keys.md` | Create deploy keys for CI, and preview keys that create previews. |
| Deployments | `deployments/deployments.md` | Create prod, dev and preview deployments, move them between projects, and pause them. |
| Projects | `deployments/projects.md` | Create a Convex project, name it, tag it, and decide what happens on destroy. |
| Usage limits | `deployments/usage-limits.md` | Get warned, or pause a deployment, when it uses too much. |

## functions/

| Page | File | Covers |
| --- | --- | --- |
| Calling functions | `functions/calling-functions.md` | Call Convex queries, mutations and actions from a Worker or Lambda, typed by their declarations, and read usage, audit logs and data. |
| Connect | `functions/connect.md` | Give a Worker or Lambda your deployment's URLs for the convex client. |
| Environment variables | `functions/environment-variables.md` | Set a deployment's variables from your Stack, take over ones set by hand, set project defaults, and read secrets from a secrets manager. |
| Push functions | `functions/functions.md` | Push your Convex functions and schema on every deploy, with a key that only lives for the push. |
| Queries, mutations and actions | `functions/queries-mutations-actions.md` | Declare Convex queries, mutations and actions with Effect Schema, implement them as Layers, schedule work after a mutation commits, and bind other clouds from an action. |
| Tables | `functions/tables.md` | Declare Convex tables with Effect Schema, index them with Convex's own builder, and read and write documents from your functions. |

## observability/

| Page | File | Covers |
| --- | --- | --- |
| Log streams | `observability/log-streams.md` | Send a Convex deployment's logs to a webhook or another service. |

## self-hosted/

| Page | File | Covers |
| --- | --- | --- |
| Backend | `self-hosted/backend.md` | Run one self-hosted Convex backend on AWS, with its own network, buckets and TLS. |
| Platform | `self-hosted/platform.md` | Share one network, load balancer, database server and buckets between stages. |
| Two AWS accounts | `self-hosted/two-accounts.md` | Keep production in its own account and give every other stage a preview in a shared development account. |

## tutorial/

| Page | File | Covers |
| --- | --- | --- |
| Part 1: Your First Stack | `tutorial/part-1.md` | Declare a Convex table, a query and a mutation with Effect, create a project and a deployment, and push your functions. |
| Part 2: Add a Worker | `tutorial/part-2.md` | Call your Convex functions from a Cloudflare Worker with the RunQuery and RunMutation bindings. |
| Part 3: Testing | `tutorial/part-3.md` | Deploy your Stack in a test, send it a request, and tear it down. |
| Part 4: Stages | `tutorial/part-4.md` | Give every developer and pull request their own Convex deployment. |
| Part 5: CI/CD | `tutorial/part-5.md` | Deploy from GitHub Actions with a Convex access token. |
