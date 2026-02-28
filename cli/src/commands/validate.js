import path from "node:path";
import { loadConfig } from "../lib/config.js";
import { pathExists } from "../lib/fs.js";

function fail(message) {
  process.stderr.write(`${message}\n`);
  process.exitCode = 1;
}

export async function cmdValidate() {
  let loaded;
  try {
    loaded = await loadConfig();
  } catch (e) {
    fail(e.message);
    return;
  }

  const { root, config } = loaded;

  const requiredDirs = [
    config?.paths?.vision_dir ?? "vision",
    config?.paths?.prd_dir ?? "prd",
    config?.paths?.architecture_dir ?? "architecture",
    config?.paths?.specs_dir ?? "specs",
    config?.paths?.prompts_dir ?? "prompts",
    config?.paths?.workflows_dir ?? "workflows",
  ];

  const codeDirs = [];
  const backendDir = config?.code?.apps?.backend;
  const frontendDir = config?.code?.apps?.frontend;
  const sharedDir = config?.code?.packages?.shared;
  const testsDir = config?.code?.tests_dir;

  if (typeof backendDir === "string") codeDirs.push(backendDir);
  if (typeof frontendDir === "string") codeDirs.push(frontendDir);
  if (typeof sharedDir === "string") codeDirs.push(sharedDir);
  if (typeof testsDir === "string") codeDirs.push(testsDir);

  for (const dir of codeDirs) requiredDirs.push(dir);

  const missingDirs = [];
  for (const dir of requiredDirs) {
    const abs = path.join(root, dir);
    if (!(await pathExists(abs))) missingDirs.push(dir);
  }

  const promptFiles = Object.values(config?.prompts?.roles ?? {});
  const missingPrompts = [];
  for (const rel of promptFiles) {
    const abs = path.join(root, rel);
    if (!(await pathExists(abs))) missingPrompts.push(rel);
  }

  const workflowDefault = config?.workflow?.default;
  const missingWorkflow = workflowDefault
    ? !(await pathExists(path.join(root, workflowDefault)))
    : false;

  if (missingDirs.length) {
    fail(`Missing required directories: ${missingDirs.join(", ")}`);
  }
  if (missingPrompts.length) {
    fail(`Missing prompt files: ${missingPrompts.join(", ")}`);
  }
  if (missingWorkflow) {
    fail(`Missing default workflow file: ${workflowDefault}`);
  }

  if (!process.exitCode) {
    process.stdout.write("OK\n");
  }
}
