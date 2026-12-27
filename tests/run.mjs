import { createRequire } from "node:module";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
// Use the same bundler dependency as the Vite build.
const require = createRequire(import.meta.url);
const { build } = require("esbuild");
const directory = await mkdtemp(join(tmpdir(), "adventure-test-"));
try {
  const outfile = join(directory, "story.test.mjs");
  await build({ entryPoints: ["tests/story.test.ts"], bundle: true, platform: "node", format: "esm", outfile });
  const result = spawnSync(process.execPath, ["--test", outfile], { stdio: "inherit" });
  process.exitCode = result.status ?? 1;
} finally {
  await rm(directory, { recursive: true, force: true });
}
