import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { ciScope } from "./ci-scope.mjs";

test("only a complete regular-file blog diff qualifies for lighter checks", t => {
  const cwd = mkdtempSync(join(tmpdir(), "ci-scope-"));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  const git = (...args) => execFileSync("git", args, { cwd, encoding: "utf8" }).trim();
  function commit(files) {
    for (const file of files) {
      mkdirSync(dirname(join(cwd, file)), { recursive: true });
      writeFileSync(join(cwd, file), "fixture");
    }
    git("add", ".");
    git("-c", "user.name=Test", "-c", "user.email=test@example.invalid", "commit", "-qm", "fixture");
    return git("rev-parse", "HEAD");
  }
  git("init", "-q");
  const base = commit(["src/app.ts"]);
  const blog = commit(["content/blog/example.fr.md", "public/blog-covers/example.webp"]);
  assert.equal(ciScope("pull_request", base, blog, cwd), "blog");
  assert.equal(ciScope("push", base, blog, cwd), "blog");
  assert.equal(ciScope("workflow_dispatch", base, blog, cwd), "full");
  assert.equal(ciScope("pull_request", base, base, cwd), "full");
  assert.equal(ciScope("push", "0".repeat(40), blog, cwd), "full");

  const lock = commit(["package-lock.json"]);
  assert.equal(ciScope("pull_request", blog, lock, cwd), "full");
  assert.equal(ciScope("pull_request", base, lock, cwd), "full");
  for (const file of [".github/workflows/ci.yml", "content/blog/code.ts", "public/blog-covers/file.svg"]) {
    const head = commit([file]);
    assert.equal(ciScope("pull_request", head + "^", head, cwd), "full", file);
  }
  git("mv", "src/app.ts", "content/blog/renamed.md");
  const rename = commit([]);
  assert.equal(ciScope("pull_request", rename + "^", rename, cwd), "full");
  git("update-index", "--chmod=+x", "content/blog/renamed.md");
  git("-c", "user.name=Test", "-c", "user.email=test@example.invalid", "commit", "-qm", "change mode");
  assert.equal(ciScope("pull_request", rename, "HEAD", cwd), "full");
});
