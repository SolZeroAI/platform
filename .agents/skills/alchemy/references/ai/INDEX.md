# ai index

36 pages. Model agentic processes in code with @alchemy.run/ai. A process is prose that mentions the tools, models, other processes and business domain it works on, and runs on any agent harness.

| Page | File | Covers |
| --- | --- | --- |
| AI | `_overview.md` | Model agentic processes in code with @alchemy.run/ai. A process is prose that mentions the tools, models, other processes and business domain it works on, and runs on any agent harness. |
| Archil | `archil.md` | Run a harness's sandboxes on Archil with AIArchil.Sandboxes, each started from an Archil image, named by its key and paused with its memory and files kept. |
| Boat | `boat.md` | Run a harness's sandboxes on Boat with AIBoat.Sandboxes, each started from a Boat snapshot, found by a key label and stopped with its disk kept. |
| Cloudflare Containers | `cloudflare-containers.md` | Run a harness's sandboxes on Cloudflare Containers with AICloudflare.Sandboxes, each a container of its own Durable Object, saved in a snapshot when idle and optionally kept in Durable Object storage. |
| Cloudflare | `cloudflare.md` | Host a process on Cloudflare Durable Objects. Each session is one Durable Object of the Worker that provides the Layer, with its own storage and alarm. |
| Code mode | `code-mode.md` | List tools inside AI.CodeMode and the model reaches them from a program it writes, against typed declarations of each tool, on any harness. |
| Coding tools | `coding-tools.md` | AI.Bash, AI.Read, AI.Edit, AI.Write, AI.Grep and AI.Glob are names every harness implements its own way. Use a harness's own tools, or replace any of them with yours. |
| Build your own | `custom-sandboxes.md` | Write an AI.Sandboxes Layer for a sandbox platform of your own, or one that finds, creates and suspends sandboxes differently from the Layers @alchemy.run/ai ships. |
| Daytona | `daytona.md` | Run a harness's sandboxes on Daytona with AIDaytona.Sandboxes, each started from a Daytona snapshot, named by its key and stopped with its disk kept. |
| Delegation | `delegation.md` | A user delegates work to a session, which then calls tools, models and commands as them, checked by your own Effect RPC middleware. Set it up step by step, then apply it to scoping data, revoking access, metering and Domain commands. |
| Processes and Domain models | `domain.md` | Mention a Domain model's commands and views in a process's prose, say who each session acts as, and let a policy hand it work. A process belongs to no model, can work with several, and reports by sending their commands. |
| E2B | `e2b.md` | Run a harness's sandboxes on E2B with AIE2B.Sandboxes, each started from an E2B template, found by its key metadata and paused with its memory and files kept. |
| Effect Cluster | `effect-cluster.md` | Host a process on Effect Cluster entities. Each session is an entity id, with its state in the cluster's Postgres, on runners in the pool you give it. |
| Connect a front end | `front-end.md` | A front end sends commands and reads the board through your Domain model's Api, and reads an agent's status, transcript and answer as it is written from its session, polled or pushed over a socket. |
| Choose a harness | `harnesses.md` | A process names no coding agent. Provide Pi.HarnessLive or OpenCode.HarnessLive where its Layers are provided, and set the model sessions run on with AI.DefaultModel. |
| Where sessions run | `hosting.md` | Give a process's Layer to a host and each of its sessions runs in an object of its own. Policies, sagas and Workers hold a session by its key, send it work, and read where it stands and its transcript. |
| In memory | `in-memory.md` | Host a process in one program's memory with AI.MemorySessions, and play it with AI.scripted in place of a model, for tests and single-process apps. |
| MCP servers | `mcp-servers.md` | Name an MCP server once with AI.McpServer, reach it with an Effect AI McpClient Layer, and give its tools to any harness. |
| Modal | `modal.md` | Run a harness's sandboxes on Modal with AIModal.Sandboxes, each started from a Modal image and named by its key. Modal has no pause, so an idle sandbox ends. |
| Models | `models.md` | Name a model once with AI.Model and back it with any Effect AI LanguageModel Layer, so a harness changes LLM by changing one Layer. |
| OpenCode | `opencode.md` | Run sessions on OpenCode inside a Cloudflare Durable Object. Your models answer its requests and your tools run beside it, and a sandbox is only where tools find files and a shell. |
| Pi | `pi.md` | Run sessions on Pi Durable, the engine of the Pi coding agent. Conversations in a Durable Object's SQLite, tools and models as Layers, coding tools in a sandbox, extensions, and runs that resume after a crash. |
| Processes that use processes | `process-graphs.md` | A process that mentions another may follow it, reading its prose into its own conversation, or start it as a session of its own. Models are mentioned the same way. |
| Processes | `processes.md` | Declare a process with AI.Process: prose that says how to do a piece of work with the tools, models and other processes it mentions. Reach sessions of it by key and talk to them. |
| Project layout | `project-layout.md` | How to lay out an Alchemy AI project. One file per tool and per process, named after what it declares and its kind, with the contract and its Layer together. |
| Rivet | `rivet.md` | Host a process on Rivet Durable Objects. Each session is an actor with its own SQLite, on nodes in the pool you give it. |
| Sandbox gateways | `sandbox-gateway.md` | A sandbox runs code you don't trust. A gateway runs the sandbox's bindings outside it, so the program calls GitHub, S3 or any other binding without holding a credential. |
| Sandboxes | `sandboxes.md` | AI.Sandboxes maps each conversation to a sandbox on Boat, E2B, Daytona, Modal, Archil or Cloudflare Containers, and AI.Sandbox gives a tool that conversation's files and shell. |
| Tools | `tools.md` | Declare a tool with AI.Tool — its parameters, what it returns and how it fails — and implement it as a Layer or on the class, on any harness. |
| What is Alchemy AI? | `what-is-alchemy-ai.md` | The concepts of Alchemy AI, from the top down. Processes describe agentic work in prose, mention the tools, models and business domain they work on, and deploy with their infrastructure as one type-checked program. |

## tutorial/

| Page | File | Covers |
| --- | --- | --- |
| Part 1: A process | `tutorial/part-1.md` | Start an issue board run by AI processes. Declare a model, describe the work as a process, host each of its sessions in a Durable Object, and ask a session from a Worker. |
| Part 2: A board to report to | `tutorial/part-2.md` | Declare a board of issues with an aggregate, two commands and a view, and mention the command and the view a Triage session may use, so it reports by sending a command. |
| Part 3: Events start the work | `tutorial/part-3.md` | Let the board decide when a session starts. A Domain policy hands each reported issue to its Triage session and passes replies on, and GitHub's events become commands. |
| Part 4: The repository, and another harness | `tutorial/part-4.md` | Give each session a sandbox with the repository, coding tools to read it, tools of your own to search and answer, and a process to follow. Then run the same sessions on OpenCode. |
| Part 5: Prove what a session can't break | `tutorial/part-5.md` | State the board's rules on its aggregate and verify them with Domain's prover, so no command a session sends can break them, whatever the model decides to do. |
| Part 6: Act for a maintainer | `tutorial/part-6.md` | Delegate to sessions. Guard labeling with Effect RPC middleware, run the triage sessions as the board's bot, let a signed-in maintainer ask a session that acts as them, and refuse anyone who is no longer a maintainer, on every call. |
