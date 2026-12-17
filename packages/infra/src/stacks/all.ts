import * as Alchemy from "alchemy"
import { s0ConfigStageForStage } from "@solzero/shared"
import { adopt } from "alchemy/AdoptPolicy"
import * as Effect from "effect/Effect"
import { createS0 } from "../s0"
import { planetscaleStackFlags } from "../stack-flags"
import { stackOptions, type StackOptionsInput } from "../stack"
import { s0StackRuntime } from "./runtime"

export type S0StackOutput = Effect.Success<ReturnType<typeof createS0>>

type S0StackServices = Effect.Services<typeof S0Program>

export const S0Program = Effect.gen(function* () {
  const runtime = yield* s0StackRuntime()

  const { name: stackName } = yield* Alchemy.Stack

  if ((runtime.alchemy?.stackName ?? "S0") !== stackName) {
    return yield* Effect.die(
      new Error("Set S0_ALCHEMY_STACK_NAME to match deployment.alchemy.stackName"),
    )
  }

  if (
    runtime.alchemy?.requireRemotePlanetscale &&
    (runtime.databaseEngine !== "planetscale" || runtime.appDbMode !== "remote")
  ) {
    return yield* Effect.die(
      new Error("This stage requires DATABASE=planetscale and APP_DB_MODE=remote"),
    )
  }

  const resources = createS0(runtime).pipe(adopt(runtime.alchemy?.adoptExistingResources ?? true))
  const stage = yield* Alchemy.Stage
  const protect = runtime.alchemy?.protectResources && stage === s0ConfigStageForStage(stage)

  return yield* protect ? resources.pipe(Alchemy.RemovalPolicy.protect()) : resources
})

export function makeS0Stack(input: StackOptionsInput = {}) {
  // oxlint-disable-next-line effect/avoid-process-env -- Alchemy needs the stack name when importing the entry point, before stage configuration is available.
  const stackName = process.env.S0_ALCHEMY_STACK_NAME?.trim() || "S0"

  if (!/^[A-Za-z0-9][A-Za-z0-9_-]*$/.test(stackName)) {
    throw new Error(
      "S0_ALCHEMY_STACK_NAME must start with a letter or number and contain only letters, numbers, underscores, or hyphens",
    )
  }

  class ConfiguredS0 extends Alchemy.Stack<ConfiguredS0, S0StackOutput>()(stackName) {}

  return ConfiguredS0.make(
    stackOptions<S0StackServices>({ ...planetscaleStackFlags(), ...input }),
    S0Program,
  )
}

export default makeS0Stack()
