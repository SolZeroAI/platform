import * as Data from "effect/Data"
import * as Effect from "effect/Effect"
import * as Match from "effect/Match"
import * as Option from "effect/Option"
import * as Result from "effect/Result"
import * as Schema from "effect/Schema"
import type { S0ApplicationConfig, S0DeploymentConfig } from "./s0-config"

const DEFAULT_SANDBOX_INACTIVITY_TIMEOUT_MS = 600_000

/** Local HTTP listen port for the Alchemy API Worker (`nub run dev`). */
export const LOCAL_API_PORT = 3100
const INTERNAL_MCP_LOCAL_ORIGIN = `http://host.docker.internal:${LOCAL_API_PORT}`
const INTERNAL_MCP_INTERNAL_ORIGIN = "http://s0-ai-search.internal"
const INTERNAL_MCP_INTERNAL_HOST = new URL(INTERNAL_MCP_INTERNAL_ORIGIN).hostname

export interface StageMetadataEnv {
  readonly STAGE: string
  readonly S0_STAGE_METADATA?: unknown
}

export type StageMetadataInput = string | StageMetadataEnv

export type AlchemyStateStoreKind = "local" | "cloudflare"

export interface StageInfraConfig {
  readonly zone: Option.Option<string>
  readonly webFqdn: Option.Option<string>
  readonly apiObservabilityLogsDestinations: Option.Option<readonly string[]>
  readonly apiObservabilityTracesDestinations: Option.Option<readonly string[]>
  readonly apiObservabilityLogsHeadSamplingRate: Option.Option<number>
  readonly apiObservabilityTracesHeadSamplingRate: Option.Option<number>
  readonly aiSearchEnabledInDev: Option.Option<boolean>
  readonly useApiShield: Option.Option<boolean>
  readonly alchemyStateStore: Option.Option<AlchemyStateStoreKind>
}

const EMPTY_STAGE_INFRA_CONFIG: StageInfraConfig = {
  zone: Option.none(),
  webFqdn: Option.none(),
  apiObservabilityLogsDestinations: Option.none(),
  apiObservabilityTracesDestinations: Option.none(),
  apiObservabilityLogsHeadSamplingRate: Option.none(),
  apiObservabilityTracesHeadSamplingRate: Option.none(),
  aiSearchEnabledInDev: Option.none(),
  useApiShield: Option.none(),
  alchemyStateStore: Option.none(),
}

function nonEmptyStringOption(value: string | undefined): Option.Option<string> {
  return Option.fromNullishOr(value).pipe(
    Option.map((text) => text.trim()),
    Option.filter((text) => text.length > 0),
  )
}

function stageInfraConfigFromDeployment(config: S0DeploymentConfig): StageInfraConfig {
  return {
    zone: nonEmptyStringOption(config.zone),
    webFqdn: nonEmptyStringOption(config.webFqdn),
    apiObservabilityLogsDestinations: Option.some(config.observability.logsDestinations),
    apiObservabilityTracesDestinations: Option.some(config.observability.tracesDestinations),
    apiObservabilityLogsHeadSamplingRate: Option.some(config.observability.logsHeadSamplingRate),
    apiObservabilityTracesHeadSamplingRate: Option.some(
      config.observability.tracesHeadSamplingRate,
    ),
    aiSearchEnabledInDev: Option.fromUndefinedOr(config.aiSearchEnabledInDev),
    useApiShield: Option.some(config.useApiShield),
    alchemyStateStore: Option.none(),
  }
}

export interface InfraStageProps {
  readonly zone: string
  /** Public API base URL: the web origin's `/api` path. */
  readonly serverUrl: string
  /** Public web-origin path routes bound directly to the API Worker. */
  readonly apiRoutes: readonly string[]
  /**
   * Public origin Better Auth should use when generating OAuth callbacks and
   * other browser-facing auth URLs. In local dev this is the web app origin,
   * which proxies `/api/auth/*` to the worker.
   */
  readonly authBaseUrl: string
  /**
   * Origins allowed to initiate Better Auth requests for this stage.
   * In local dev, the web app runs on port 3000 and proxies auth traffic to
   * the worker on LOCAL_API_PORT (3100).
   */
  readonly authTrustedOrigins: readonly string[]
  /** Custom domains to bind to the web worker for this stage. */
  readonly webDomains: readonly string[]
  readonly aiSearchNamespaceEnabled: boolean
  readonly useApiShield: boolean
  /**
   * Origin (scheme + host + optional port) the sandbox container uses to reach
   * the internal MCP handler. In production, outbound Workers intercept
   * the non-resolvable hostname. In dev, the container reaches the local
   * workerd dev server directly via Docker host networking.
   */
  readonly internalMcpOrigin: string
  /**
   * Hostname the sandbox container should route through the internal MCP
   * outbound handler. Dev uses direct Docker host networking, so there is no
   * host-specific outbound interception to install locally.
   */
  readonly internalMcpOutboundHost: string | null
  /**
   * Whether the API worker should serve the internal MCP route directly. This
   * is only needed for local dev, where the container reaches the worker via
   * host.docker.internal instead of a container outbound handler.
   */
  readonly internalMcpWorkerRouteEnabled: boolean
  /** Cloudflare Workers Logs head sampling rate for the API worker. */
  readonly apiObservabilityLogsHeadSamplingRate: number
  /** Cloudflare Workers Traces head sampling rate for the API worker. */
  readonly apiObservabilityTracesHeadSamplingRate: number
  /** Human-readable API request logs in local dev, machine-readable JSON elsewhere. */
  readonly apiObservabilityLogFormat: "pretty" | "json"
  /** Whether API request logs should be written to the console. */
  readonly apiObservabilityConsoleOutputEnabled: boolean
  /**
   * Local dev waits for request telemetry before the response returns, so the
   * workerd console shows the log on the same request. Other stages record it
   * with waitUntil and do not block the response.
   */
  readonly apiObservabilityAwaitTelemetryFlush: boolean
  /** Cloudflare Workers Observability destinations for exported API logs. */
  readonly apiObservabilityLogsDestinations: readonly string[]
  /** Cloudflare Workers Observability destinations for exported API traces. */
  readonly apiObservabilityTracesDestinations: readonly string[]
  /**
   * Where Alchemy persists the resource graph for this stage.
   * Local stages use disk `.alchemy/` state. Deployed stages use Cloudflare.state().
   */
  readonly alchemyStateStore: AlchemyStateStoreKind
}

export interface AppStageProps {
  readonly logLevel: "trace" | "debug"
  readonly sendSlackNotifications: boolean
  readonly slackChannel: string
  readonly sandboxInactivityTimeoutMs: number
  readonly showTestErrorButton: boolean
  readonly betterAuthSessionTransferEnabled: boolean
}

export interface AppStageMetadata {
  readonly name: string
  readonly app: AppStageProps
}

export interface StageProps {
  readonly name: string
  readonly app: AppStageProps
  readonly infra: InfraStageProps
}

const InfraStagePropsSchema = Schema.Struct({
  zone: Schema.String,
  apiRoutes: Schema.Array(Schema.String),
  serverUrl: Schema.String,
  authBaseUrl: Schema.String,
  authTrustedOrigins: Schema.Array(Schema.String),
  webDomains: Schema.Array(Schema.String),
  aiSearchNamespaceEnabled: Schema.Boolean,
  useApiShield: Schema.Boolean,
  internalMcpOrigin: Schema.String,
  internalMcpOutboundHost: Schema.NullOr(Schema.String),
  internalMcpWorkerRouteEnabled: Schema.Boolean,
  apiObservabilityLogsHeadSamplingRate: Schema.Number,
  apiObservabilityTracesHeadSamplingRate: Schema.Number,
  apiObservabilityLogFormat: Schema.Literals(["pretty", "json"]),
  apiObservabilityConsoleOutputEnabled: Schema.Boolean,
  apiObservabilityAwaitTelemetryFlush: Schema.Boolean,
  apiObservabilityLogsDestinations: Schema.Array(Schema.String),
  apiObservabilityTracesDestinations: Schema.Array(Schema.String),
  alchemyStateStore: Schema.Literals(["local", "cloudflare"]),
})

const AppStagePropsSchema = Schema.Struct({
  logLevel: Schema.Literals(["trace", "debug"]),
  sendSlackNotifications: Schema.Boolean,
  slackChannel: Schema.String,
  sandboxInactivityTimeoutMs: Schema.Number,
  showTestErrorButton: Schema.Boolean,
  betterAuthSessionTransferEnabled: Schema.Boolean,
})

const StageMetadataBindingFields = {
  name: Schema.String,
  app: AppStagePropsSchema,
  infra: InfraStagePropsSchema,
}

const StageMetadataBindingSchema = Schema.Union([
  Schema.Struct({ _tag: Schema.Literal("dev"), ...StageMetadataBindingFields }),
  Schema.Struct({ _tag: Schema.Literal("test"), ...StageMetadataBindingFields }),
  Schema.Struct({ _tag: Schema.Literal("pre"), ...StageMetadataBindingFields }),
  Schema.Struct({ _tag: Schema.Literal("prod"), ...StageMetadataBindingFields }),
])

const decodeStageMetadataBinding = Schema.decodeUnknownSync(StageMetadataBindingSchema)

type StageMetadataBinding = typeof StageMetadataBindingSchema.Type

function configuredAppStageProps(config: S0ApplicationConfig): AppStageProps {
  return {
    ...config,
    sendSlackNotifications: config.sendSlackNotifications && config.slackChannel.trim().length > 0,
    slackChannel: config.slackChannel.trim(),
  }
}

export type StageMetadata = Dev | Test | Pre | Prod

export class InvalidStageError extends Schema.TaggedError<InvalidStageError>()(
  "InvalidStageError",
  {
    stage: Schema.String,
    message: Schema.String,
  },
) {}

function invalidStageError(stageStr: string): InvalidStageError {
  return new InvalidStageError({
    stage: stageStr,
    message: `Invalid stage: "${stageStr}". Expected "dev", "test", "prod", "pre", or "pre-*"`,
  })
}

function localInfraStageProps(
  config: StageInfraConfig,
  options: {
    readonly consoleOutputEnabled: boolean
    readonly awaitTelemetryFlush: boolean
  },
): InfraStageProps {
  const zone = "localhost"
  const authBaseUrl = "http://localhost:3000"

  return {
    zone,
    apiRoutes: [],
    serverUrl: `${authBaseUrl}/api`,
    authBaseUrl,
    authTrustedOrigins: [
      `http://${zone}:${LOCAL_API_PORT}`,
      authBaseUrl,
      "http://127.0.0.1:3000",
      "http://[::1]:3000",
    ],
    webDomains: [],
    aiSearchNamespaceEnabled: Option.getOrElse(config.aiSearchEnabledInDev, () => false),
    useApiShield: Option.getOrElse(config.useApiShield, () => false),
    internalMcpOrigin: INTERNAL_MCP_LOCAL_ORIGIN,
    internalMcpOutboundHost: null,
    internalMcpWorkerRouteEnabled: true,
    apiObservabilityLogsHeadSamplingRate: Option.getOrElse(
      config.apiObservabilityLogsHeadSamplingRate,
      () => 1,
    ),
    apiObservabilityTracesHeadSamplingRate: Option.getOrElse(
      config.apiObservabilityTracesHeadSamplingRate,
      () => 1,
    ),
    apiObservabilityLogFormat: "pretty",
    apiObservabilityConsoleOutputEnabled: options.consoleOutputEnabled,
    apiObservabilityAwaitTelemetryFlush: options.awaitTelemetryFlush,
    apiObservabilityLogsDestinations: Option.getOrElse(
      config.apiObservabilityLogsDestinations,
      () => [],
    ),
    apiObservabilityTracesDestinations: Option.getOrElse(
      config.apiObservabilityTracesDestinations,
      () => [],
    ),
    alchemyStateStore: Option.getOrElse(config.alchemyStateStore, () => "local"),
  }
}

function defaultDeployedWebFqdn(input: {
  readonly stageName: string
  readonly zone: string
  readonly prod: boolean
}): string {
  return Match.value(input.prod).pipe(
    Match.when(true, () => `ai.${input.zone}`),
    Match.orElse(() => `ai-${input.stageName}.${input.zone}`),
  )
}

function requireDeployedInfraZone(config: StageInfraConfig): string {
  return Option.getOrThrowWith(
    config.zone,
    () => new Error("deployment.zone is required for deployed stage metadata."),
  )
}

function deployedInfraStageProps(input: {
  readonly stageName: string
  readonly prod: boolean
  readonly config: StageInfraConfig
  readonly defaultLogsHeadSamplingRate: number
  readonly defaultTracesHeadSamplingRate: number
}): InfraStageProps {
  const { config } = input
  const zone = requireDeployedInfraZone(config)

  const defaultWebFqdn = defaultDeployedWebFqdn({
    stageName: input.stageName,
    zone,
    prod: input.prod,
  })

  const webFqdn = Option.getOrElse(config.webFqdn, () => defaultWebFqdn)
  const authBaseUrl = `https://${webFqdn}`

  return {
    zone,
    apiRoutes: [`${webFqdn}/api`, `${webFqdn}/api/*`],
    serverUrl: `${authBaseUrl}/api`,
    authBaseUrl,
    authTrustedOrigins: [authBaseUrl],
    webDomains: [webFqdn],
    aiSearchNamespaceEnabled: true,
    useApiShield: Option.getOrElse(config.useApiShield, () => false),
    internalMcpOrigin: INTERNAL_MCP_INTERNAL_ORIGIN,
    internalMcpOutboundHost: INTERNAL_MCP_INTERNAL_HOST,
    internalMcpWorkerRouteEnabled: false,
    apiObservabilityLogsHeadSamplingRate: Option.getOrElse(
      config.apiObservabilityLogsHeadSamplingRate,
      () => input.defaultLogsHeadSamplingRate,
    ),
    apiObservabilityTracesHeadSamplingRate: Option.getOrElse(
      config.apiObservabilityTracesHeadSamplingRate,
      () => input.defaultTracesHeadSamplingRate,
    ),
    apiObservabilityLogFormat: "json",
    apiObservabilityConsoleOutputEnabled: true,
    apiObservabilityAwaitTelemetryFlush: false,
    apiObservabilityLogsDestinations: Option.getOrElse(
      config.apiObservabilityLogsDestinations,
      () => [],
    ),
    apiObservabilityTracesDestinations: Option.getOrElse(
      config.apiObservabilityTracesDestinations,
      () => [],
    ),
    alchemyStateStore: Option.getOrElse(config.alchemyStateStore, () => "cloudflare"),
  }
}

export class Dev extends Data.TaggedClass("dev")<StageProps> {
  static readonly app = {
    logLevel: "trace",
    sendSlackNotifications: false,
    slackChannel: "",
    sandboxInactivityTimeoutMs: DEFAULT_SANDBOX_INACTIVITY_TIMEOUT_MS,
    showTestErrorButton: true,
    betterAuthSessionTransferEnabled: true,
  } satisfies AppStageProps

  static make(
    config: StageInfraConfig = EMPTY_STAGE_INFRA_CONFIG,
    app: AppStageProps = Dev.app,
  ): Dev {
    return new Dev({
      name: "dev",
      app,
      infra: localInfraStageProps(config, {
        consoleOutputEnabled: true,
        awaitTelemetryFlush: true,
      }),
    })
  }
}

export class Test extends Data.TaggedClass("test")<StageProps> {
  static readonly app = {
    logLevel: "trace",
    sendSlackNotifications: false,
    slackChannel: "",
    sandboxInactivityTimeoutMs: DEFAULT_SANDBOX_INACTIVITY_TIMEOUT_MS,
    showTestErrorButton: true,
    betterAuthSessionTransferEnabled: true,
  } satisfies AppStageProps

  static make(
    config: StageInfraConfig = EMPTY_STAGE_INFRA_CONFIG,
    app: AppStageProps = Test.app,
  ): Test {
    return new Test({
      name: "test",
      app,
      infra: localInfraStageProps(config, {
        consoleOutputEnabled: false,
        awaitTelemetryFlush: false,
      }),
    })
  }
}

export class Pre extends Data.TaggedClass("pre")<StageProps> {
  static readonly app = {
    logLevel: "debug",
    sendSlackNotifications: false,
    slackChannel: "",
    sandboxInactivityTimeoutMs: DEFAULT_SANDBOX_INACTIVITY_TIMEOUT_MS,
    showTestErrorButton: false,
    betterAuthSessionTransferEnabled: true,
  } satisfies AppStageProps

  static make(
    stageName: string,
    config: StageInfraConfig = EMPTY_STAGE_INFRA_CONFIG,
    app: AppStageProps = Pre.app,
  ): Pre {
    return new Pre({
      name: stageName,
      app,
      infra: deployedInfraStageProps({
        stageName,
        prod: false,
        config,
        defaultLogsHeadSamplingRate: 1,
        defaultTracesHeadSamplingRate: 1,
      }),
    })
  }
}

export class Prod extends Data.TaggedClass("prod")<StageProps> {
  static readonly app = {
    logLevel: "debug",
    sendSlackNotifications: false,
    slackChannel: "",
    sandboxInactivityTimeoutMs: DEFAULT_SANDBOX_INACTIVITY_TIMEOUT_MS,
    showTestErrorButton: false,
    betterAuthSessionTransferEnabled: true,
  } satisfies AppStageProps

  static make(
    config: StageInfraConfig = EMPTY_STAGE_INFRA_CONFIG,
    app: AppStageProps = Prod.app,
  ): Prod {
    return new Prod({
      name: "prod",
      app,
      infra: deployedInfraStageProps({
        stageName: "prod",
        prod: true,
        config,
        defaultLogsHeadSamplingRate: 0.25,
        defaultTracesHeadSamplingRate: 0.1,
      }),
    })
  }
}

export type StageMetadataTag = "dev" | "test" | "pre" | "prod"

/** The stage class for a stage name. `pre` and `pre-*` are both preview. */
export function stageMetadataTagForName(
  stage: string,
): Result.Result<StageMetadataTag, InvalidStageError> {
  const lowerCaseStage = stage.toLowerCase()

  return Match.value(lowerCaseStage).pipe(
    Match.when("dev", () => Result.succeed("dev" as const)),
    Match.when("test", () => Result.succeed("test" as const)),
    Match.when("prod", () => Result.succeed("prod" as const)),
    Match.when(
      (value) => value === "pre" || value.startsWith("pre-"),
      () => Result.succeed("pre" as const),
    ),
    Match.orElse(() => Result.fail(invalidStageError(stage))),
  )
}

/** Dev and test use a local application database unless the operator selects remote. */
export function stageDefaultsToLocalAppDatabase(stage: string): boolean {
  return Result.match(stageMetadataTagForName(stage), {
    onFailure: () => false,
    onSuccess: (tag) => tag === "dev" || tag === "test",
  })
}

/** Alchemy's local dev process is the default only for the dev stage. */
export function stageDefaultsToAlchemyDev(stage: string): boolean {
  return Result.match(stageMetadataTagForName(stage), {
    onFailure: () => false,
    onSuccess: (tag) => tag === "dev",
  })
}

/** Ephemeral PR preview stages use the `pre-` prefix. Standing `pre` is not included. */
export function stageIsEphemeralPreview(stage: string): boolean {
  return stage.startsWith("pre-")
}

export function getStageMetadataFromStr(
  stageStr: string,
  config: StageInfraConfig = EMPTY_STAGE_INFRA_CONFIG,
  application?: S0ApplicationConfig,
): Result.Result<StageMetadata, InvalidStageError> {
  const lowerCaseStage = stageStr.toLowerCase()

  const app = Option.getOrUndefined(
    Option.map(Option.fromUndefinedOr(application), configuredAppStageProps),
  )

  return Result.map(stageMetadataTagForName(stageStr), (tag) =>
    Match.value(tag).pipe(
      Match.when("dev", () => Dev.make(config, app)),
      Match.when("test", () => Test.make(config, app)),
      Match.when("prod", () => Prod.make(config, app)),
      Match.when("pre", () => Pre.make(lowerCaseStage, config, app)),
      Match.exhaustive,
    ),
  )
}

function stageMetadataFromBinding(binding: StageMetadataBinding): StageMetadata {
  const props = { name: binding.name, app: binding.app, infra: binding.infra }

  return Match.value(binding._tag).pipe(
    Match.when("dev", () => new Dev(props)),
    Match.when("test", () => new Test(props)),
    Match.when("pre", () => new Pre(props)),
    Match.when("prod", () => new Prod(props)),
    Match.exhaustive,
  )
}

export function getStageMetadata(
  env: StageMetadataEnv,
): Result.Result<StageMetadata, InvalidStageError> {
  return Option.match(Option.fromUndefinedOr(env.S0_STAGE_METADATA), {
    onNone: () => getStageMetadataFromStr(env.STAGE),
    onSome: (binding) =>
      Result.succeed(stageMetadataFromBinding(decodeStageMetadataBinding(binding))),
  })
}

export function deployedApiWorkerName(appName: string, stageName: string): string {
  return `${appName}-api-${stageName}`
}

export function deployedWebWorkerName(appName: string, stageName: string): string {
  return `${appName}-web-${stageName}`
}

/**
 * A deployed stage whose zone is `localhost` has no custom domain. Serve the
 * web worker on the account workers.dev subdomain; the API stays at its `/api` path.
 */
export class InvalidWorkersDevSubdomainError extends Schema.TaggedError<InvalidWorkersDevSubdomainError>()(
  "InvalidWorkersDevSubdomainError",
  {
    subdomain: Schema.String,
    message: Schema.String,
  },
) {}

const WORKERS_DEV_SUBDOMAIN_PATTERN = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/

function workersDevStageMetadata(
  metadata: StageMetadata,
  input: { readonly appName: string; readonly subdomain: string },
): StageMetadata {
  const subdomain = Result.liftPredicate(
    input.subdomain.trim().toLowerCase(),
    (candidate) => WORKERS_DEV_SUBDOMAIN_PATTERN.test(candidate),
    () =>
      new InvalidWorkersDevSubdomainError({
        subdomain: input.subdomain,
        message: `Invalid workers.dev subdomain "${input.subdomain}". Set CLOUDFLARE_WORKERS_SUBDOMAIN to the account label.`,
      }),
    // oxlint-disable-next-line effect/avoid-option-getorthrow -- Synchronous boundary for non-Effect callers: invalid input throws the typed error by contract.
  ).pipe(Result.getOrThrow)

  const authBaseUrl = `https://${deployedWebWorkerName(input.appName, metadata.name)}.${subdomain}.workers.dev`

  return stageMetadataFromBinding({
    _tag: metadata._tag,
    name: metadata.name,
    app: metadata.app,
    infra: {
      ...metadata.infra,
      serverUrl: `${authBaseUrl}/api`,
      authBaseUrl,
      authTrustedOrigins: [authBaseUrl],
      apiRoutes: [],
      webDomains: [],
    },
  })
}

/**
 * A deployed stage whose zone is `localhost` has no custom domain. Serve the
 * web worker on the account workers.dev subdomain; the API stays at its `/api` path.
 */
export function withWorkersDevOrigins(
  metadata: StageMetadata,
  input: { readonly appName: string; readonly subdomain: string },
): StageMetadata {
  return Match.value(metadata.infra).pipe(
    Match.when({ alchemyStateStore: "cloudflare", zone: "localhost" }, () =>
      workersDevStageMetadata(metadata, input),
    ),
    Match.orElse(() => metadata),
  )
}

function stageMetadataFromConfig(
  stage: string,
  deployment: S0DeploymentConfig,
  application: S0ApplicationConfig,
) {
  return getStageMetadataFromStr(stage, stageInfraConfigFromDeployment(deployment), application)
}

export function getStageMetadataFromConfig(
  stage: string,
  deployment: S0DeploymentConfig,
  application: S0ApplicationConfig,
) {
  return Effect.fromResult(stageMetadataFromConfig(stage, deployment, application))
}

/** Stage metadata is a deterministic compile of the config, so infrastructure and tests read it synchronously. */
export function getStageMetadataFromConfigSync(
  stage: string,
  deployment: S0DeploymentConfig,
  application: S0ApplicationConfig,
): StageMetadata {
  // oxlint-disable-next-line effect/avoid-option-getorthrow -- Synchronous boundary for non-Effect callers: invalid input throws the typed error by contract.
  return Result.getOrThrow(stageMetadataFromConfig(stage, deployment, application))
}

/** Synchronous for the non-Effect callers: the apps/api entry, web runtime config, and infra stacks. */
export function getStageMetadataSync(input: StageMetadataInput): StageMetadata {
  return Match.value(input).pipe(
    Match.when(Match.string, (stage) => getStageMetadataFromStr(stage)),
    Match.orElse(getStageMetadata),
    // oxlint-disable-next-line effect/avoid-option-getorthrow -- Synchronous boundary for non-Effect callers: invalid input throws the typed error by contract.
    Result.getOrThrow,
  )
}

/** Public origin for this stage (API / control plane), from compiled stage metadata. */
export function getInfraServerUrl(input: StageMetadataInput): string {
  return getStageMetadataSync(input).infra.serverUrl
}

/** Public origin for the web frontend for this stage. In dev this differs from the API origin. */
export function getWebUrl(input: StageMetadataInput): string {
  return getStageMetadataSync(input).infra.authBaseUrl
}

export function getInternalMcpOrigin(input: StageMetadataInput): string {
  return getStageMetadataSync(input).infra.internalMcpOrigin
}
