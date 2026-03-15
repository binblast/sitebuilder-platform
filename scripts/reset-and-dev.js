#!/usr/bin/env node
/**
 * Frees ports 3000 and 3001, clears .next, then starts the dev server on 3000.
 * Run: npm run dev:reset
 */
const { execSync, spawn } = require("child_process");
const path = require("path");
const fs = require("fs");

const projectRoot = path.resolve(__dirname, "..");

function killPort(port) {
  try {
    execSync(`lsof -ti:${port} | xargs kill -9 2>/dev/null || true`, {
      stdio: "inherit",
      cwd: projectRoot,
    });
  } catch {
    // ignore
  }
}

// Free ports
console.log("Freeing ports 3000 and 3001...");
killPort(3000);
killPort(3001);

// Clear .next
const nextDir = path.join(projectRoot, ".next");
if (fs.existsSync(nextDir)) {
  console.log("Clearing .next cache...");
  fs.rmSync(nextDir, { recursive: true });
}

console.log("Starting dev server at http://localhost:3002 ...\n");
const child = spawn("npx", ["next", "dev", "-p", "3002"], {
  cwd: projectRoot,
  stdio: "inherit",
  shell: true,
});
child.on("exit", (code) => process.exit(code ?? 0));
