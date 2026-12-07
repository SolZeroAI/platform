import { afterEach, describe, expect, it, vi } from "@effect/vitest";
import { Effect, Result } from "effect";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { BuildError, Git, readText, run, SkillRoot } from "./build-skill.ts";
import { runCli } from "./lib/cli-testing.ts";

const BUILD = join(import.meta.dirname, "build-skill.ts");

const roots: string[] = [];
afterEach(() => {
  vi.restoreAllMocks();
  for (const root of roots.splice(0)) rmSync(root, { recursive: true, force: true });
});

const tempRoot = () => {
  const root = mkdtempSync(join(tmpdir(), "alchemy-effect-"));
  roots.push(root);
  return root;
};

const writeTree = (root: string, files: Record<string, string>) => {
  for (const [rel, text] of Object.entries(files)) {
    mkdirSync(dirname(join(root, rel)), { recursive: true });
    writeFileSync(join(root, rel), text);
  }
};

describe("alchemy build boundaries", () => {
  it.effect("reads lazily and repeats without retaining file contents", () =>
    Effect.gen(function* () {
      const path = join(tempRoot(), "source.md");
      const program = readText(path);
      writeFileSync(path, "first");
      expect(yield* program).toBe("first");
      writeFileSync(path, "second");
      expect(yield* program).toBe("second");
    }),
  );

  it.effect("reports missing source files through a typed failure", () =>
    Effect.gen(function* () {
      const path = join(tempRoot(), "missing.md");
      const result = yield* Effect.result(readText(path));
      expect(Result.isFailure(result)).toBe(true);
      if (!Result.isFailure(result)) throw new Error("Expected missing-file failure");
      expect(result.failure instanceof BuildError).toBe(true);
      expect(result.failure.operation).toBe(`read ${path}`);
      expect((result.failure.cause as NodeJS.ErrnoException).code).toBe("ENOENT");
    }),
  );
});

/** A minimal upstream checkout with no .git, so the build never runs git. */
const upstream = () => {
  const src = tempRoot();
  writeTree(src, {
    "pnpm-workspace.yaml": "overrides:\n  effect: 4.2.0\n",
    "website/src/content/docs/index.mdx":
      "---\ntitle: Alchemy\ndescription: What it is.\n---\n\nHello.\n",
    "website/src/content/docs/environments/stages.md":
      "---\ntitle: Stages\ndescription: Per-stage config.\n---\n\nStages.\n",
  });
  return src;
};

// A --src tree without .git needs no git at all.
const noGit = (args: string[]) =>
  Effect.fail(new BuildError({ operation: `git ${args[0]}`, cause: "unexpected git call" }));

describe("build-skill CLI", () => {
  it.effect("builds the corpus from --src, then --check reports it current and later stale", () =>
    Effect.gen(function* () {
      const skill = tempRoot();
      const src = upstream();
      const inSkill = <A, E, R>(program: Effect.Effect<A, E, R>) =>
        program.pipe(Effect.provideService(SkillRoot, skill), Effect.provideService(Git, noGit));

      const built = yield* runCli(inSkill(run(["--src", src])));
      expect(built).toEqual({
        exitCode: 0,
        stdout: [
          "",
          "2 reference files (0 KB) from alchemy unknown @ unknown (unknown)",
          "",
          "  (root)                         1",
          "  environments                   1",
          "",
          "  SKILL.md not found; generated regions not written.",
          "",
          "",
        ].join("\n"),
        stderr: "",
      });
      const manifest = JSON.parse(readFileSync(join(skill, "references/manifest.json"), "utf8"));
      expect(manifest.source.effectVersion).toBe("4.2.0");
      expect(manifest.pages.map((page: { path: string }) => page.path)).toEqual([
        "references/environments/stages.md",
        "references/_overview.md",
      ]);

      expect(yield* runCli(inSkill(run(["--src", src, "--check"])))).toEqual({
        exitCode: 0,
        stdout: "up to date: 2 reference files\n",
        stderr: "",
      });

      writeFileSync(join(skill, "references/environments/stages.md"), "edited\n");
      expect(yield* runCli(inSkill(run(["--src", src, "--check"])))).toEqual({
        exitCode: 1,
        stdout: "",
        stderr: "stale (1):\n  references/environments/stages.md\n",
      });
    }),
  );

  it.effect("reports a failed clone and exits 1", () =>
    Effect.gen(function* () {
      const skill = tempRoot();
      const calls: string[][] = [];
      const git = (args: string[]) =>
        Effect.sync(() => calls.push(args)).pipe(
          Effect.andThen(
            Effect.fail(new BuildError({ operation: `git ${args[0]}`, cause: "fatal: offline" })),
          ),
        );
      const result = yield* runCli(
        run(["--ref", "v2"]).pipe(
          Effect.provideService(SkillRoot, skill),
          Effect.provideService(Git, git),
        ),
      );
      expect(result).toEqual({
        exitCode: 1,
        stdout: "",
        stderr: "\n  ERROR  git clone: fatal: offline\n\n",
      });
      expect(calls).toEqual([
        [
          "clone",
          "--filter=blob:none",
          "--no-checkout",
          "--depth",
          "1",
          "https://github.com/alchemy-run/alchemy.git",
          join(skill, ".cache", "upstream"),
        ],
      ]);
    }),
  );

  it("the entry point reports a missing --src checkout and exits 1", () => {
    const src = join(tempRoot(), "nope");
    const child = Bun.spawnSync(["bun", BUILD, "--src", src], {
      env: process.env,
      stdout: "pipe",
      stderr: "pipe",
    });
    expect(child.exitCode).toBe(1);
    expect(child.stdout.toString()).toBe("");
    expect(child.stderr.toString()).toBe(
      `\n  ERROR  no docs at ${join(src, "website/src/content/docs")}\n\n`,
    );
  });
});
