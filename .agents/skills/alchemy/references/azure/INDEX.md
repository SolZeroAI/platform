# azure index

71 pages. Build on Microsoft Azure with Alchemy. Declare Functions, Container Apps, storage, databases and queues in TypeScript, and let bindings assign each runtime's managed identity the roles its code needs.

| Page | File | Covers |
| --- | --- | --- |
| Azure | `_overview.md` | Build on Microsoft Azure with Alchemy. Declare Functions, Container Apps, storage, databases and queues in TypeScript, and let bindings assign each runtime's managed identity the roles its code needs. |
| Local development | `local-development.md` | Run Azure Functions and Azure Storage on your machine with alchemy dev — a local Node.js process, Azurite in Docker, restarts on save, and no Azure credentials. |
| Setup | `setup.md` | Connect Alchemy to Azure — a subscription, a service principal, a profile, and the default location and resource group. |
| Subscriptions and resource groups | `subscriptions-and-resource-groups.md` | How Azure tenants, subscriptions and resource groups hold your resources, how a profile signs in with a service principal, and how stages and profiles choose where each Alchemy deploy goes. |
| What is Azure? | `what-is-azure.md` | The concepts behind Microsoft Azure — tenants, subscriptions, resource groups, Microsoft Entra ID and role assignments, regions, runtimes, storage, messaging and networking — and how @alchemy.run/azure models each of them. |

## ai/

| Page | File | Covers |
| --- | --- | --- |
| Agents | `ai/agents.md` | Run agents on the Azure AI Foundry Agent Service — a Foundry account and project, a model deployment, then create agents, start threads and runs, poll them, and answer tool calls from a Function. |
| Content Safety | `ai/content-safety.md` | Screen user input and model output with Azure AI Content Safety — score text and images for harm, catch prompt injection, match blocklists — and set content filters on your Azure OpenAI deployments. |
| Document Intelligence | `ai/document-intelligence.md` | Extract text, tables and fields from PDFs and images with Azure AI Document Intelligence — start an analysis from a Function with a prebuilt model, then read the result, with Entra roles on the account. |
| Language, speech & vision | `ai/language-speech-vision.md` | Call Azure AI Language, Translator, Speech and Vision from a Function — sentiment, entities and PII, translation, transcription and image analysis — each with one Entra role on your Azure AI services account. |
| Machine Learning | `ai/machine-learning.md` | Declare an Azure Machine Learning workspace, training compute that scales to zero, managed online endpoints with blue-green deployments, and pay-per-token serverless endpoints for catalog models. |
| Azure OpenAI | `ai/openai.md` | Deploy gpt-4.1-mini and an embeddings model on an Azure AI services account, and call them from a Function with its managed identity, with no API key. |
| AI Search | `ai/search.md` | Run Azure AI Search — a search service, an index schema with suggesters, scoring and vector fields — and load and query documents from a Function with Entra ID roles on the index. |

## analytics/

| Page | File | Covers |
| --- | --- | --- |
| Data Explorer | `analytics/data-explorer.md` | Run Azure Data Explorer — a Kusto cluster and database with retention and caching, tables and mappings from a KQL script, continuous ingestion from Event Hubs, and database roles. |
| Stream Analytics | `analytics/stream-analytics.md` | Query events as they arrive with Azure Stream Analytics — a streaming job, Event Hubs and Blob inputs, a SQL query with time windows, outputs to Storage and Event Hubs — and start it from a Function. |
| Synapse & Data Factory | `analytics/synapse.md` | Build a data platform on Azure — a Data Lake, a Synapse workspace with serverless SQL, a dedicated SQL pool and a Spark pool, and Data Factory pipelines on a schedule or started from a Function. |

## apis/

| Page | File | Covers |
| --- | --- | --- |
| API Management | `apis/api-management.md` | Put Azure API Management in front of your APIs — a gateway service, APIs imported from OpenAPI or defined by operation, policies, backends, products and subscription keys. |
| Web PubSub & SignalR | `apis/web-pubsub.md` | Push messages to browsers over WebSockets with Azure Web PubSub — a service and hubs, client tokens from a Function, groups, and sending from your code — and when to use Azure SignalR Service instead. |

## compute/

| Page | File | Covers |
| --- | --- | --- |
| AKS | `compute/aks.md` | Run Effect programs as Kubernetes Deployments on an Azure Kubernetes Service cluster, with images built without Docker and bindings granted through Microsoft Entra Workload ID. |
| App Service | `compute/app-service.md` | Run an Effect or plain fetch handler as an App Service Web App on a plan you size, keep it always on, scale its instances, stage releases in a slot, and bind Storage, Key Vault and Service Bus. |
| Batch | `compute/batch.md` | Run large parallel workloads on Azure Batch — declare an account and a pool of VMs that scales on pending tasks, then submit jobs and tasks and track them from a Function. |
| Choosing a runtime | `compute/choosing-a-runtime.md` | How Azure Functions, App Service, Container Apps, Container Instances, AKS and virtual machines differ in how they run your code, scale and cost, and how to choose one for each part of an app. |
| Container Apps | `compute/container-apps.md` | Run an Effect program as an Azure Container App or Container Apps job — no Docker, scale to zero, KEDA event sources, schedules, and bindings that grant roles to its managed identity. |
| Container Instances | `compute/container-instances.md` | Run your program or any image as an Azure Container Instances container group, billed per second, with sidecars, run-to-completion jobs, Spot capacity, a private subnet and bindings. |
| Container Registry | `compute/container-registry.md` | Keep container images in Azure Container Registry — create a registry, give CI a repository-scoped token, cache upstream images, build on a schedule with ACR Tasks, and read tags from a runtime. |
| Effect workflows | `compute/effect-workflows.md` | Host Effect workflows in an Azure.Functions.WorkflowFunction, start and read runs from another runtime, and let them sleep and wait for signals durably. |
| Azure Functions | `compute/functions.md` | Run an Effect HTTP handler on Azure Functions (Flex Consumption) with Azure.Functions.Function — bindings that grant roles to its managed identity, timers, event triggers, and scaling. |
| Virtual machines | `compute/vms.md` | Run an Effect program on an Azure Linux virtual machine as a systemd service, with its network, SSH key, background loops, and bindings that grant roles to the VM's managed identity. |

## data/

| Page | File | Covers |
| --- | --- | --- |
| Cosmos DB | `data/cosmos-db.md` | Create a serverless Cosmos DB for NoSQL account, read and write documents from an Azure Function with Read, Write, and ReadWrite container bindings, and react to the change feed. |
| MySQL | `data/mysql.md` | Run Azure Database for MySQL flexible server — a server, databases, firewall rules and migrations at deploy time — and connect to it from a Function. |
| PostgreSQL | `data/postgres.md` | Run Azure Database for PostgreSQL flexible server, apply Drizzle migrations at deploy time, and query it from an Azure Function. |
| Azure Managed Redis | `data/redis.md` | Create an Azure Managed Redis cluster, grant an Azure Function access with an access policy, and run Redis commands with a Microsoft Entra token. |
| Azure SQL | `data/sql.md` | Create an Azure SQL server and database, query it from an Azure Function with @effect/sql-mssql, and apply migrations on the first request. |
| Blob and Table storage | `data/storage.md` | Create an Azure Storage account, read and write blobs from an Azure Function with Read, Write, and ReadWrite bindings, and keep key/value entities in Table storage. |

## email/

| Page | File | Covers |
| --- | --- | --- |
| Sending email | `email/email.md` | Send email with Azure Communication Services — an email service, an Azure-managed or custom sender domain, sender addresses, and SendEmail from a Function with an Entra role, no keys. |
| SMS | `email/sms.md` | Send text messages with Azure Communication Services — get a phone number, send from a Function with an Entra role, read delivery reports, and keep track of opt-outs. |

## frontend/

| Page | File | Covers |
| --- | --- | --- |
| Astro | `frontend/astro.md` | Deploy an Astro app to Azure with Azure.Website.Astro — on-demand pages on a Flex Consumption Function, assets and prerendered pages on Blob Storage, both behind Azure Front Door. |
| Foldkit | `frontend/foldkit.md` | Deploy a Foldkit app to Azure with Azure.Website.Foldkit — a browser-only SPA or prerendered pages on Blob Storage, SSR on a Flex Consumption Function, all behind Azure Front Door. |
| Next.js | `frontend/nextjs.md` | Deploy a Next.js app to Azure with Azure.Website.Nextjs — Next's standalone server on a Flex Consumption Function, hashed assets and public/ files on Blob Storage, both behind Azure Front Door. |
| Nuxt | `frontend/nuxt.md` | Deploy a Nuxt app to Azure with Azure.Website.Nuxt — nitro's server on a Flex Consumption Function, assets and prerendered routes on Blob Storage, both behind Azure Front Door. |
| Octane | `frontend/octane.md` | Deploy an OctaneJS app to Azure with Azure.Website.Octane — SSR on a Flex Consumption Function, assets on Blob Storage, both behind Azure Front Door. |
| React Router | `frontend/react-router.md` | Deploy a React Router v7 app in framework mode to Azure with Azure.Website.ReactRouter — loaders on a Flex Consumption Function, assets on Blob Storage, both behind Azure Front Door. |
| SolidStart | `frontend/solidstart.md` | Deploy a SolidStart app to Azure with Azure.Website.SolidStart — the nitro server on a Flex Consumption Function, .output/public on Blob Storage, both behind Azure Front Door. |
| Static sites | `frontend/static-site.md` | Deploy any build command's output to Blob Storage behind Azure Front Door with Azure.Website.StaticSite — no server, no Docker, and a purge of changed paths on every deploy. |
| SvelteKit | `frontend/sveltekit.md` | Deploy a SvelteKit app to Azure with Azure.Website.SvelteKit — kit's server on a Flex Consumption Function, client assets and prerendered pages on Blob Storage, both behind Azure Front Door. |
| TanStack Start | `frontend/tanstack-start.md` | Deploy a TanStack Start app to Azure with Azure.Website.TanStackStart — server rendering and server functions on a Flex Consumption Function, assets on Blob Storage, both behind Azure Front Door. |
| Vinext | `frontend/vinext.md` | Deploy a vinext App Router app to Azure with Azure.Website.Vinext — rendering and route handlers on a Flex Consumption Function, assets on Blob Storage, both behind Azure Front Door. |
| Vite | `frontend/vite.md` | Deploy a Vite SPA to Blob Storage behind Azure Front Door with Azure.Website.Vite — no Docker, no server, and Vite's own dev server under alchemy dev. |
| Vocs | `frontend/vocs.md` | Deploy a Vocs documentation site to Azure with Azure.Website.Vocs — pages on a Flex Consumption Function, assets on Blob Storage, both behind Azure Front Door. |
| Waku | `frontend/waku.md` | Deploy a Waku app to Azure with Azure.Website.Waku — React Server Components on a Flex Consumption Function, assets and prerendered pages on Blob Storage, both behind Azure Front Door. |
| Websites | `frontend/websites.md` | Deploy Vite, Astro, Next.js, Nuxt, SvelteKit, TanStack Start, React Router, SolidStart, Waku, vinext, Octane, Foldkit, Vocs, or any static build to Azure with Azure.Website — assets on Blob Storage, server rendering on Azure Functions, both behind Azure Front Door. |

## messaging/

| Page | File | Covers |
| --- | --- | --- |
| Event Grid | `messaging/event-grid.md` | Publish events to an Event Grid topic from an Azure Function, handle events from topics and Azure resources in a Function, route them to queues, and pull them from namespace topics. |
| Event Hubs | `messaging/event-hubs.md` | Send events to an Azure event hub from an Azure Function, route them with partition keys, and consume them in batches with a native Event Hubs trigger. |
| IoT Hub | `messaging/iot-hub.md` | Connect devices to Azure IoT Hub — create a hub, give each reading service its own consumer group on the built-in Event Hubs endpoint, tune cloud-to-device messaging, and export the device registry from a runtime. |
| Service Bus | `messaging/service-bus.md` | Send to Service Bus queues and topics from an Azure Function, consume them with native triggers or peek-lock receives, filter subscriptions, and dead-letter failures. |
| Storage queues | `messaging/storage-queues.md` | Create an Azure Storage queue, send messages from one Azure Function, and consume them in another with a queue trigger or your own receive loop. |

## networking/

| Page | File | Covers |
| --- | --- | --- |
| Virtual networks | `networking/_overview.md` | Create a virtual network and subnets, filter traffic, put VMs and Container Apps in it, give outbound traffic a fixed IP, and peer two networks. |
| DNS & custom domains | `networking/dns.md` | Serve a domain from an Azure DNS zone, point names at Azure resources with alias records, delegate a subdomain, and put a custom domain with TLS on a Web App. |
| Front Door & CDN | `networking/front-door.md` | Put Azure Front Door in front of a Web App, a Container App, or a static site — endpoints, origin groups, routes, edge caching, rules, a custom domain, a WAF policy — and fail over between regions with Traffic Manager. |
| Private access | `networking/private-access.md` | Close Storage and Key Vault to the internet and reach them over private endpoints, route a Web App's traffic through your network, and name your own hosts with private DNS. |

## observability/

| Page | File | Covers |
| --- | --- | --- |
| Alerts | `observability/alerts.md` | Alert when a KQL query over your logs crosses a threshold, notify people with an action group, mute alerts on a schedule, and watch Application Insights with smart detectors. |
| Application Insights | `observability/application-insights.md` | Trace your app with Application Insights — a component that stores telemetry in a Log Analytics workspace, a Function that sends it requests and traces, KQL over the App tables, and a smart detector that alerts on failure anomalies. |
| Logs & queries | `observability/monitor.md` | Declare a Log Analytics workspace and custom tables in the same Stack as your app, send Container Apps and resource logs to it, then query logs, send rows, and read metrics from a Function. |
| Prometheus & Grafana | `observability/prometheus-grafana.md` | Store Prometheus metrics in an Azure Monitor workspace, precompute series and alert with managed rule groups, and chart them in Azure Managed Grafana. |

## security/

| Page | File | Covers |
| --- | --- | --- |
| App Configuration | `security/app-configuration.md` | Keep settings and feature flags in an Azure App Configuration store — declare key-values per label, reference Key Vault secrets, snapshot a release, and read or change settings from a runtime with Entra ID. |
| Managed identity & bindings | `security/identity.md` | See which identity an Azure binding assigns its role to, which role it assigns on which resource, how hosts on AWS, Google Cloud and Cloudflare sign in, and how removing a binding revokes the role. |
| Key Vault | `security/key-vault.md` | Keep secrets and keys in Azure Key Vault, read a secret on every request, rotate it from code, and encrypt and sign without ever holding key material. |

## tutorial/

| Page | File | Covers |
| --- | --- | --- |
| Part 1: Your First Stack | `tutorial/part-1.md` | Install Alchemy, create a Stack with an Azure storage account and a blob container, and deploy it to your subscription. |
| Part 2: Add an Azure Function | `tutorial/part-2.md` | Put an HTTP API on Azure Functions, bind the blob container, and implement GET/PUT routes. |
| Part 3: Testing | `tutorial/part-3.md` | Write integration tests that deploy your stack and make HTTP requests against the live Azure Function. |
| Part 4: Stages | `tutorial/part-4.md` | Deploy isolated dev, staging, and prod copies of your stack with --stage, each in its own resource group, and tune the Function per stage. |
| Part 5: CI/CD | `tutorial/part-5.md` | Deploy from GitHub Actions — production on main, a preview stage per pull request — with a deployer service principal and its secret created as code. |
