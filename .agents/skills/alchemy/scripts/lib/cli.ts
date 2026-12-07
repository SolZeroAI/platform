/** The CLI seam: commands fail with a typed CliExit, and only the entry point maps it to the process exit code. */
import { Data, Effect } from "effect";

/** Ends a command with a non-zero exit code after its output is written. */
export class CliExit extends Data.TaggedError("CliExit")<{ readonly code: number }> {}

/** Whether a failure is a CliExit. */
export const isCliExit = (error: unknown): error is CliExit => error instanceof CliExit;

/**
 * Runs a command's Effect at the entry point, setting the process exit code from a CliExit.
 * Any other failure rejects, as an unhandled error, the same as before the seam existed.
 *
 * @param program - The command's run Effect.
 */
export const runMain = <E>(program: Effect.Effect<void, CliExit | E>): Promise<void> =>
  Effect.runPromise(
    program.pipe(
      Effect.catchIf(isCliExit, (exit) =>
        Effect.sync(() => {
          process.exitCode = exit.code;
        }),
      ),
    ),
  );
