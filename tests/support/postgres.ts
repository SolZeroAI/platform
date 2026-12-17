import { resolve } from "node:path"
import { spawn } from "node:child_process"
import { once } from "node:events"
import { stopFixture } from "./fixture-process"

export async function withPostgresFixture<T>(run: (url: string) => Promise<T>): Promise<T> {
  const child = spawn(
    "nub",
    ["--silent", "exec", "tsx", resolve("tests/support/postgres-fixture.ts")],
    {
      stdio: ["ignore", "ignore", "ignore", "ipc"],
    },
  )

  const closed = once(child, "exit")

  const ready = new Promise<string>((accept, reject) => {
    const timeout = setTimeout(
      () => reject(new Error("Local Postgres fixture did not become ready")),
      30_000,
    )

    child.once("message", (message) => {
      clearTimeout(timeout)

      if (
        typeof message !== "object" ||
        message === null ||
        !("url" in message) ||
        typeof message.url !== "string"
      )
        return reject(new Error("Invalid Postgres fixture readiness message"))
      accept(message.url)
    })
    child.once("error", (error) => {
      clearTimeout(timeout)
      reject(error)
    })
    child.once("exit", () => {
      clearTimeout(timeout)
      reject(new Error("Postgres fixture exited before readiness"))
    })
  })

  try {
    return await run(await ready)
  } finally {
    await stopFixture(child, closed)
  }
}
