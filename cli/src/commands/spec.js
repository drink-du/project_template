import path from "node:path";
import { loadConfig } from "../lib/config.js";
import { writeFileSafe } from "../lib/fs.js";
import { renderSpecTemplate } from "../lib/templates.js";

function fail(message) {
  process.stderr.write(`${message}\n`);
  process.exitCode = 1;
}

function validateFeatureId(featureId) {
  return /^[A-Z][A-Z0-9_]*$/.test(featureId);
}

export async function cmdSpec({ subcommand, args }) {
  if (subcommand !== "new") {
    fail("Usage: vibe spec new <FEATURE_ID>");
    return;
  }

  const featureId = args[0];
  if (!featureId) {
    fail("Missing FEATURE_ID");
    return;
  }
  if (!validateFeatureId(featureId)) {
    fail("Invalid FEATURE_ID. Use UPPER_SNAKE_CASE, e.g. USER_LOGIN");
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
  const specsDir = config?.paths?.specs_dir ?? "specs";
  const fileName = `${featureId}.spec.md`;
  const target = path.join(root, specsDir, fileName);

  const result = await writeFileSafe(target, renderSpecTemplate(featureId), { force: false });
  if (!result.written) {
    fail(`Spec already exists: ${path.relative(root, target)}`);
    return;
  }

  process.stdout.write(`Created ${path.relative(root, target)}\n`);
}

