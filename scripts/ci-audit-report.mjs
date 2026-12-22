import { execFileSync, spawnSync } from "node:child_process";
import { appendFileSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { summarizeAudit } from "../src/lib/ci-audit-report.mjs";

function auditLockfile(cwd) {
  const npm = process.platform === "win32" ? "cmd.exe" : "npm";
  const args = process.platform === "win32" ? ["/d", "/c", "npm.cmd"] : [];
  const audit = spawnSync(npm, [...args, "audit", "--package-lock-only", "--audit-level=high", "--json"], {
    cwd,
    encoding: "utf8",
    maxBuffer: 16 * 1024 * 1024,
    stdio: ["ignore", "pipe", "inherit"],
  });
  return summarizeAudit(audit.stdout ?? "", audit.status ?? 1);
}

function auditRevision(sha) {
  if (!/^[a-f0-9]{40}$/.test(sha)) throw new Error("Expected the approved full release SHA");
  const dir = mkdtempSync(join(tmpdir(), "renttools-release-audit-"));
  try {
    for (const file of ["package.json", "package-lock.json"]) {
      const contents = execFileSync("git", ["show", `${sha}:${file}`], { maxBuffer: 16 * 1024 * 1024 });
      writeFileSync(join(dir, file), contents);
    }
    return auditLockfile(dir);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

function run(args) {
  if (args.length === 0) return auditLockfile(process.cwd());
  if (args[0] === "--release") return auditRevision(args[1]);
  let text = "";
  try {
    text = readFileSync(args[0], "utf8");
  } catch {
    // Missing reports fail closed, just like an unavailable registry.
  }
  return summarizeAudit(text, Number(args[1]));
}

const result = run(process.argv.slice(2));
console.log(result.markdown);
for (const message of result.annotations) console.log(message);
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, result.markdown);
process.exitCode = result.exitCode;
