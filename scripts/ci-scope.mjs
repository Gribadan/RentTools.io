import { execFileSync } from "node:child_process";
import { appendFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const article = /^content\/blog\/[a-z0-9]+(?:-[a-z0-9]+)*(?:\.[a-z]{2})?\.md$/;
const cover = /^public\/blog-covers\/[a-z0-9]+(?:-[a-z0-9]+)*\.webp$/;

export function ciScope(event, base, head, cwd = process.cwd()) {
  if (!["pull_request", "push"].includes(event) || !base || !head || /^0+$/.test(base)) return "full";
  const range = event === "pull_request" ? `${base}...${head}` : `${base}..${head}`;
  // Keep both sides of renames. NUL delimiters preserve unusual filenames
  // and the raw modes distinguish regular content from links or submodules.
  const diff = execFileSync("git", ["diff", "--raw", "--no-renames", "-z", range, "--"], {
    cwd, encoding: "utf8", maxBuffer: 16 * 1024 * 1024,
  });
  if (!diff) return "full";
  const fields = diff.split("\0");
  for (let i = 0; i < fields.length - 1; i += 2) {
    const mode = fields[i];
    const file = fields[i + 1];
    if (!/^:(000000|100644) (000000|100644) /.test(mode)) return "full";
    if (!article.test(file) && !cover.test(file)) return "full";
  }
  return "blog";
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const scope = ciScope(process.env.GITHUB_EVENT_NAME, process.env.BASE_SHA, process.env.HEAD_SHA);
  console.log(`CI scope: ${scope}`);
  appendFileSync(process.env.GITHUB_OUTPUT, `scope=${scope}\n`);
}
