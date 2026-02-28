import path from "node:path";
import fs from "node:fs/promises";
import YAML from "yaml";
import { findProjectRoot } from "./root.js";

export async function loadConfig({ cwd = process.cwd() } = {}) {
  const root = await findProjectRoot(cwd);
  if (!root) {
    const error = new Error("Not a Vibe project (missing .vibe-config.yaml)");
    error.code = "VIBE_NO_PROJECT_ROOT";
    throw error;
  }

  const configPath = path.join(root, ".vibe-config.yaml");
  const raw = await fs.readFile(configPath, "utf8");
  const config = YAML.parse(raw) ?? {};

  return { root, config, configPath };
}

