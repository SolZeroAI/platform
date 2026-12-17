import { describe, expect, test } from "e2e"
import { lt } from "drizzle-orm"
import { drizzle } from "drizzle-orm/postgres-js"
import postgres from "postgres"
import { verification } from "../packages/api/src/server/effect/db/schema.pg"
import { withPostgresFixture } from "./support/postgres"

describe("Postgres authentication contracts", { platforms: ["tools"] }, () => {
  test("Better Auth clears expired OAuth state from Postgres text columns", async () => {
    await withPostgresFixture(async (url) => {
      const client = postgres(url, { max: 1, prepare: false, fetch_types: false })
      const db = drizzle({ client })
      const createdAt = new Date("2026-01-01T00:00:00.000Z")
      const expired = new Date("2026-01-01T00:05:00.000Z")
      const cutoff = new Date("2026-01-01T00:10:00.000Z")
      const current = new Date("2026-01-01T00:15:00.000Z")

      try {
        await db.insert(verification).values(
          [expired, current].map((expiresAt) => ({
            id: expiresAt.toISOString(),
            identifier: expiresAt.toISOString(),
            value: "fixture",
            createdAt,
            updatedAt: createdAt,
            expiresAt,
          })),
        )

        const removed = await db
          .delete(verification)
          .where(lt(verification.expiresAt, cutoff))
          .returning({ expiresAt: verification.expiresAt })

        const remaining = await db.select({ expiresAt: verification.expiresAt }).from(verification)

        expect(removed).toEqual([{ expiresAt: expired.toISOString() }])
        expect(remaining).toEqual([{ expiresAt: current.toISOString() }])
      } finally {
        await client.end({ timeout: 1 })
      }
    })
  })
})
