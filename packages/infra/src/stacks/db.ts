import { resolve } from "node:path"
import * as Alchemy from "alchemy"
import * as Output from "alchemy/Output"
import * as Planetscale from "@alchemy.run/planetscale"
import * as PlanetscaleLogicalDb from "alchemy-planetscale-logical-db"
import * as Effect from "effect/Effect"
import {
  DEFAULT_PLANETSCALE_CONFIG,
  stageIsEphemeralPreview,
  type S0PlanetscaleConfig,
} from "@solzero/shared"
import { INFRA_DIR } from "./runtime"

export interface CreatePlanetscaleAppDatabaseInput {
  readonly appName: string
  readonly stageName: string
  readonly config?: S0PlanetscaleConfig
}

export function createPlanetscaleAppDatabase(input: CreatePlanetscaleAppDatabaseInput) {
  return Effect.gen(function* () {
    const { logicalDatabaseName, region, deletionProtection, ...provisioning } =
      input.config ?? DEFAULT_PLANETSCALE_CONFIG

    const protect = deletionProtection === true && !stageIsEphemeralPreview(input.stageName)

    const databaseResource = Planetscale.PostgresDatabase("postgres", {
      ...provisioning,
      deletionProtection: deletionProtection === true ? protect : deletionProtection,
      region: region ? { slug: region } : undefined,
      name: `${input.appName}-postgres-${input.stageName}`,
    })

    const database = yield* protect
      ? databaseResource.pipe(Alchemy.RemovalPolicy.protect())
      : databaseResource

    const adminRole = yield* Planetscale.PostgresRole("postgres-admin", {
      branch: "main",
      database,
      inheritedRoles: ["postgres"],
      successor: "postgres",
    })

    const appRole = yield* Planetscale.PostgresRole("postgres-app", {
      branch: "main",
      database,
      inheritedRoles: [],
      successor: "postgres",
    })

    const logicalDatabase = yield* PlanetscaleLogicalDb.PostgresLogicalDatabase("app-database", {
      adminOrigin: adminRole.origin,
      appRoleName: Output.map(appRole.username, PlanetscaleLogicalDb.postgresRoleNameFromUsername),
      appRolePrivilegesVersion: 1,
      migrationsDir: resolve(INFRA_DIR, "migrations/pg"),
      name: logicalDatabaseName,
    })

    return { database, adminRole, appRole, logicalDatabase }
  })
}
