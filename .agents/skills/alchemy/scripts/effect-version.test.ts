/**
 * The alchemy and effect skills must document the same Effect release:
 * alchemy's corpus is generated from an upstream that pins one exact Effect
 * version, and effect is the skill a model reaches for when writing the
 * Effect code that alchemy runs. This fails when either side is bumped alone.
 *
 * The alchemy side is `references/manifest.json`, written by
 * `build-skill.ts` from upstream `pnpm-workspace.yaml` `overrides.effect`.
 * Everything else must match it: every Effect version string in the
 * effect skill and the documented `.claude/references/effect` release.
 */
import { describe, expect, test } from "vitest";
import { readdir, readFile } from "node:fs/promises";
import { join, sep } from "node:path";

const ALCHEMY = new URL("..", import.meta.url).pathname;
const REPO = join(ALCHEMY, "..", "..");
const EFFECT_SKILL = join(REPO, "skills", "effect");

const manifest = JSON.parse(
  await readFile(join(ALCHEMY, "references", "manifest.json"), "utf8"),
) as { source: { effectVersion: string } };
const pin = manifest.source.effectVersion;

/** Releases for the Alchemy-pinned major, stable or prerelease. */
const EFFECT_VERSION = new RegExp(
  `\\b${pin.split(".")[0]}\\.\\d+\\.\\d+(?:-(?:alpha|beta|rc)\\.\\d+)?\\b`,
  "g",
);

/**
 * Hidden paths are local-only (the gitignored `.source/` upstream checkout)
 * and carry every historical Effect version, so they are not part of the skill.
 */
const isHidden = (rel: string) => rel.split(sep).some((segment) => segment.startsWith("."));

async function effectSkillVersions(): Promise<Array<string>> {
  const files = (await readdir(EFFECT_SKILL, { recursive: true }))
    .filter((p) => p.endsWith(".md") && !isHidden(p))
    .toSorted();
  const found = new Set<string>();
  for (const rel of files) {
    const text = await readFile(join(EFFECT_SKILL, rel), "utf8");
    for (const m of text.matchAll(EFFECT_VERSION)) found.add(m[0]);
  }
  return [...found];
}

describe("Effect release shared by the alchemy and effect skills", () => {
  test("alchemy's corpus records an exact Effect version", () => {
    expect(pin).toMatch(/^\d+\.\d+\.\d+(-[\w.]+)?$/);
  });

  test("the effect skill documents exactly that version", async () => {
    expect(await effectSkillVersions()).toEqual([pin]);
  });

  test("the effect frontmatter names that version", async () => {
    const skill = await readFile(join(EFFECT_SKILL, "SKILL.md"), "utf8");
    const description = /^description: (.*)$/m.exec(skill)?.[1] ?? "";
    expect(description.match(EFFECT_VERSION)).toEqual([pin]);
  });

  test("the Effect reference is documented at the same release", async () => {
    const gitmodules = await readFile(join(REPO, ".gitmodules"), "utf8");
    const guidance = await readFile(join(REPO, "CLAUDE.md"), "utf8");
    expect(gitmodules).toContain("path = .claude/references/effect\n");
    expect(guidance).toContain(`\`effect@${pin}\`   | \`.claude/references/effect\``);
  });
});
