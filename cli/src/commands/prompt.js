import path from "node:path";
import { loadConfig } from "../lib/config.js";
import { pathExists } from "../lib/fs.js";

function fail(message) {
  process.stderr.write(`${message}\n`);
  process.exitCode = 1;
}

export async function cmdPrompt({ subcommand }) {
  if (subcommand !== "list") {
    fail("Usage: vibe prompt list");
    return;
  }

  let loaded;
  try {
    loaded = await loadConfig();
  } catch (e) {
    fail(e.message);
    return;
  }

  const { root, config } = loaded;
  const activeVersion = config?.prompts?.active_version ?? "v1";
  const roles = config?.prompts?.roles ?? {};

  process.stdout.write(`Active version: ${activeVersion}\n`);

  const entries = Object.entries(roles);
  if (!entries.length) {
    process.stdout.write("No prompt roles configured\n");
    return;
  }

  for (const [role, relPath] of entries) {
    const abs = path.join(root, relPath);
    const ok = await pathExists(abs);
    process.stdout.write(`${role}: ${relPath}${ok ? "" : " (missing)"}\n`);
  }
}

