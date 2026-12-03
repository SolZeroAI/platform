import { spawn, spawnSync } from "node:child_process"
import { randomUUID } from "node:crypto"
import { appendFile, mkdir } from "node:fs/promises"
import { rmSync, writeFileSync } from "node:fs"
import { resolve } from "node:path"
import { bundleAgentContainer } from "../agent-container-build"
import { AGENT_CONTAINER_ENTRYPOINTS } from "../../packages/agent-container/src/images"
import { appEnvironment, testDeploymentConfig } from "./environment"

const repo = resolve(import.meta.dirname, "../..")
const runId = randomUUID()
const runDirectory = resolve(repo, ".e2e/runs", runId)
const stack = resolve(runDirectory, "stack")
const label = `dev.solzero.e2e.run=${runId}`

function docker(args: string[]) {
  const result = spawnSync("docker", args, { encoding: "utf8", timeout: 30_000 })

  if (result.status !== 0) throw new Error("Docker cleanup failed.")

  return result.stdout.trim().split("\n").filter(Boolean)
}

// Containers inherit the run label from their source image. Alchemy names each proxy after its container.
function removeContainers() {
  for (const container of docker(["ps", "-aq", "--filter", `label=${label}`])) {
    const [name] = docker(["inspect", "--format", "{{.Name}}", container])
    const proxies = docker(["ps", "-aq", "--filter", `name=^${name}-proxy$`])
    docker(["rm", "-f", container, ...proxies])
  }

  for (const image of new Set(docker(["image", "ls", "-q", "--filter", `label=${label}`])))
    docker(["image", "rm", "-f", image])
}

interface ProcessRow {
  pid: number
  ppid: number
  pgid: number
}

function processRows(): ProcessRow[] {
  const result = spawnSync("ps", ["-ax", "-o", "pid=,ppid=,pgid="], { encoding: "utf8" })

  if (result.status !== 0) return []

  return result.stdout.split("\n").flatMap((line) => {
    const [pid, ppid, pgid] = line.trim().split(/\s+/).map(Number)

    if (!pid || Number.isNaN(ppid) || !pgid) return []

    return [{ pid, ppid, pgid }]
  })
}

// Nub and Alchemy place the dev server, its sidecar, and workerd in separate
// process groups. One signal has to reach every group in that tree.
function devTree(root: number) {
  const rows = processRows()
  const byPid = new Map(rows.map((row) => [row.pid, row]))
  const children = new Map<number, number[]>()

  for (const row of rows) {
    const list = children.get(row.ppid)

    if (list) list.push(row.pid)
    else children.set(row.ppid, [row.pid])
  }

  const ownGroup = byPid.get(process.pid)?.pgid
  const groups = new Set<number>()
  const seen = new Set<number>()
  const pending = [root]

  while (pending.length > 0) {
    const pid = pending.pop()

    if (pid === undefined || seen.has(pid)) continue

    seen.add(pid)
    const group = byPid.get(pid)?.pgid

    if (group && group > 1 && group !== ownGroup) groups.add(group)

    const kids = children.get(pid)

    if (kids) pending.push(...kids)
  }

  let alive = false

  for (const pid of seen) {
    try {
      process.kill(pid, 0)
      alive = true
      break
    } catch (error) {
      // SAFETY: process.kill rejects with a Node ErrnoException, and ESRCH means that pid is gone.
      if ((error as NodeJS.ErrnoException).code !== "ESRCH") throw error
    }
  }

  return { groups: groups.size > 0 ? [...groups] : [root], alive }
}

await mkdir(stack, { recursive: true, mode: 0o700 })

writeFileSync(
  resolve(stack, ".dev.vars"),
  "# Isolated e2e credentials are inherited through the environment.\n",
  { mode: 0o600, flag: "wx" },
)

const containers = process.env.E2E_CONTAINER_RUNTIME === "1"

try {
  if (containers) {
    if (spawnSync("docker", ["info"], { stdio: "ignore" }).status !== 0) {
      throw new Error(
        "Local container image builds require a running Docker daemon. Start Docker before running e2e.",
      )
    }

    const contexts = resolve(stack, "containers")

    for (const runtime of Object.keys(AGENT_CONTAINER_ENTRYPOINTS).filter(
      (key): key is keyof typeof AGENT_CONTAINER_ENTRYPOINTS =>
        Object.hasOwn(AGENT_CONTAINER_ENTRYPOINTS, key),
    )) {
      const context = resolve(contexts, runtime)
      await mkdir(context, { recursive: true })
      await bundleAgentContainer(runtime, context)
      await appendFile(resolve(context, "Dockerfile"), `\nLABEL ${label}\n`)
    }

    appEnvironment.S0_LOCAL_CONTAINER_CONTEXTS = contexts
  }

  // The e2e profile answers model calls inside the Worker, so local alchemy dev needs no deploy token.
  // Alchemy starts Bun when npm_execpath's basename starts with "bun". Drop it so Nub cannot hand Alchemy to Bun.
  const { CLOUDFLARE_API_TOKEN: deployToken, npm_execpath: _execPath, ...env } = appEnvironment

  // Live AI Search is explicitly enabled by an isolated profile. Its native remote binding
  // needs the deployment credential; ordinary core runs continue to receive none.
  if (testDeploymentConfig.deployment.aiSearchEnabledInDev) {
    if (!deployToken) throw new Error("Live AI Search requires CLOUDFLARE_API_TOKEN.")

    env.CLOUDFLARE_API_TOKEN = deployToken
  }

  // Run Alchemy through `nub exec tsx`. `--stage dev` stays explicit, and Alchemy reads this run's isolated vars file.
  const child = spawn(
    "nub",
    [
      "exec",
      "tsx",
      resolve(repo, "packages/infra/node_modules/alchemy/bin/cli.js"),
      "dev",
      resolve(repo, "packages/infra/alchemy.run.ts"),
      "--stage",
      "dev",
      "--env-file",
      resolve(stack, ".dev.vars"),
    ],
    { cwd: stack, env, stdio: "inherit", detached: true },
  )

  const signalTree = (signal: NodeJS.Signals | 0) => {
    if (!child.pid) return false

    const tree = devTree(child.pid)

    if (signal === 0) return tree.alive

    let signaled = false

    for (const group of tree.groups) {
      try {
        process.kill(-group, signal)
        signaled = true
      } catch (error) {
        // SAFETY: process.kill rejects with a Node ErrnoException, and ESRCH means the group already exited.
        if ((error as NodeJS.ErrnoException).code !== "ESRCH") throw error
      }
    }

    return signaled
  }

  let stopping = false

  for (const signal of ["SIGINT", "SIGTERM"] as const)
    process.on(signal, () => {
      stopping = true
      signalTree(signal)
    })

  const exitCode = await new Promise<number | null>((accept, reject) => {
    child.on("exit", accept)
    child.on("error", reject)
  })

  process.exitCode = stopping ? 0 : (exitCode ?? 1)

  // Stop workerd and watch children that outlived the CLI.
  if (child.pid && signalTree("SIGTERM")) {
    for (let attempt = 0; attempt < 50 && signalTree(0); attempt++)
      await new Promise((done) => setTimeout(done, 100))
    signalTree("SIGKILL")
  }
} finally {
  if (containers) removeContainers()
  rmSync(runDirectory, { recursive: true, force: true })
}
