#!/usr/bin/env node
import { spawn } from "node:child_process";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const usage = () => {
  console.error(
    "usage: run-joker-runtime-test.mjs --graph <graph.json> --target-nodeuuid <leafspelldef-uuid> (--entry-refnode <node-uuid> | --entry-spellname <spellname>) [--input <input.json>] [--runtime-options <runtime-options.json>] [--runtime-config <runtime-config.json>] [run-leafspelldef-test options]",
  );
};

const args = process.argv.slice(2);
if (args.includes("--help") || args.includes("-h")) {
  usage();
  process.exit(0);
}

if (!args.includes("--variant")) {
  args.push("--variant", "menu-test");
}

const quiet = args.includes("--quiet");
const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const delegateScript = resolve(scriptDirectory, "run-leafspelldef-test.mjs");

const child = spawn(process.execPath, [delegateScript, ...args], {
  env: process.env,
  stdio: ["ignore", "pipe", "pipe"],
});

let stdout = "";
let stderr = "";
child.stdout.setEncoding("utf8");
child.stderr.setEncoding("utf8");
child.stdout.on("data", (chunk) => {
  stdout += chunk;
});
child.stderr.on("data", (chunk) => {
  stderr += chunk;
});
child.on("close", (status) => {
  if (stderr) {
    process.stderr.write(stderr);
  }
  if ((status ?? 1) !== 0) {
    if (stdout) {
      process.stdout.write(stdout);
    }
    process.exit(status ?? 1);
    return;
  }

  let parsed;
  try {
    parsed = JSON.parse(stdout);
  } catch (_error) {
    console.error("error: run-leafspelldef-test returned non-JSON output");
    process.exit(1);
    return;
  }

  const wrapped = {
    mode: "joker-runtime-test-harness",
    delegateMode: parsed.mode,
    invocation: {
      ...(parsed.invocation ?? {}),
      harnessScript: "run-joker-runtime-test.mjs",
    },
    run: parsed.run,
  };
  console.log(JSON.stringify(wrapped, null, quiet ? 0 : 2));
});
