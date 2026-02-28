import { cmdInit } from "./commands/init.js";
import { cmdPrompt } from "./commands/prompt.js";
import { cmdSpec } from "./commands/spec.js";
import { cmdValidate } from "./commands/validate.js";

function printHelp() {
  process.stdout.write(
    [
      "vibe - Spec-driven workflow CLI",
      "",
      "Usage:",
      "  vibe init [--force]",
      "  vibe validate",
      "  vibe spec new <FEATURE_ID>",
      "  vibe prompt list",
      "  vibe --help",
      "",
    ].join("\n"),
  );
}

export async function run(argv) {
  const [command, subcommand, ...rest] = argv;

  if (!command || command === "--help" || command === "-h") {
    printHelp();
    return;
  }

  if (command === "init") {
    await cmdInit({ args: [subcommand, ...rest].filter(Boolean) });
    return;
  }

  if (command === "validate") {
    await cmdValidate();
    return;
  }

  if (command === "spec") {
    await cmdSpec({ subcommand, args: rest });
    return;
  }

  if (command === "prompt") {
    await cmdPrompt({ subcommand, args: rest });
    return;
  }

  process.stderr.write(`Unknown command: ${command}\n`);
  printHelp();
  process.exitCode = 1;
}

