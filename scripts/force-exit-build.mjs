#!/usr/bin/env node
// Works around a known @react-router/dev bug (remix-run/react-router#13053,
// #14476): after a successful SPA-mode build, its internal config-loading
// dev server leaves FSWatcher/worker handles open, so `vite build` writes
// all output correctly but the process never exits. Once the final build
// artifact is written and its mtime stops changing, the build is done —
// force-exit instead of waiting forever.
import { spawn } from "node:child_process";
import { existsSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const viteBin = path.join(root, "node_modules", ".bin", "vite");
const marker = path.join(root, "build", "client", "index.html");

const child = spawn(viteBin, ["build"], { stdio: "inherit", cwd: root });

let settled = false;
let pollTimer;

function finish(code) {
  if (settled) return;
  settled = true;
  clearInterval(pollTimer);
  process.exit(code);
}

child.on("exit", (code) => finish(code ?? 0));
child.on("error", (err) => {
  console.error(err);
  finish(1);
});
for (const sig of ["SIGINT", "SIGTERM"]) {
  process.on(sig, () => {
    child.kill(sig);
    finish(1);
  });
}

let lastMtime = 0;
let stableTicks = 0;

pollTimer = setInterval(() => {
  if (!existsSync(marker)) return;
  const mtime = statSync(marker).mtimeMs;
  if (mtime === lastMtime) {
    stableTicks++;
  } else {
    lastMtime = mtime;
    stableTicks = 0;
  }
  if (stableTicks >= 3) {
    child.kill("SIGTERM");
    finish(0);
  }
}, 500);
