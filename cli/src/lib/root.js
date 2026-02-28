import path from "node:path";
import fs from "node:fs/promises";

async function exists(filePath) {
  try {
    await fs.access(filePath);
    return true;
  } catch {
    return false;
  }
}

export async function findProjectRoot(startDir) {
  let current = path.resolve(startDir);

  while (true) {
    const configPath = path.join(current, ".vibe-config.yaml");
    if (await exists(configPath)) return current;

    const parent = path.dirname(current);
    if (parent === current) return null;
    current = parent;
  }
}

