/** Test helpers for running a CLI's run Effect in-process with captured output and a fake env. */
import { format } from "node:util";
import { ConfigProvider, Console, Effect } from "effect";
import { type CliExit, isCliExit } from "./cli.ts";

/** What a command printed and the exit code it ended with. */
export type CliResult = { exitCode: number; stdout: string; stderr: string };

/**
 * Runs a command with a captured Console and a ConfigProvider built from `env` only.
 *
 * @param program - The command's run Effect.
 * @param env - The environment the command sees.
 * @returns The exit code (0 unless a CliExit ended the command) and the text written to stdout and stderr.
 */
export const runCli = <E, R>(
  program: Effect.Effect<void, CliExit | E, R>,
  env: Record<string, string> = {},
): Effect.Effect<CliResult, Exclude<E, CliExit>, R> =>
  Effect.gen(function* () {
    let stdout = "";
    let stderr = "";
    const out = (...args: ReadonlyArray<unknown>) => {
      stdout += `${format(...args)}\n`;
    };
    const err = (...args: ReadonlyArray<unknown>) => {
      stderr += `${format(...args)}\n`;
    };
    const captured: Console.Console = Object.assign(Object.create(globalThis.console), {
      log: out,
      info: out,
      error: err,
      warn: err,
    });
    const exitCode = yield* program.pipe(
      Effect.as(0),
      Effect.catchIf(isCliExit, (exit) => Effect.succeed(exit.code)),
      Effect.provideService(Console.Console, captured),
      Effect.provideService(ConfigProvider.ConfigProvider, ConfigProvider.fromEnv({ env })),
    ) as Effect.Effect<number, Exclude<E, CliExit>, R>;
    return { exitCode, stdout, stderr };
  });
