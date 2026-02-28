import fs from "node:fs/promises";
import path from "node:path";

export async function pathExists(targetPath) {
  try {
    await fs.access(targetPath);
    return true;
  } catch {
    return false;
  }
}

export async function ensureDir(dirPath) {
  await fs.mkdir(dirPath, { recursive: true });
}

export async function writeFileSafe(filePath, content, { force = false } = {}) {
  const dir = path.dirname(filePath);
  await ensureDir(dir);

  if (!force && (await pathExists(filePath))) return { written: false, filePath };

  await fs.writeFile(filePath, content, "utf8");
  return { written: true, filePath };
}

