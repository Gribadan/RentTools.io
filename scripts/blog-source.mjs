import { readFileSync } from "node:fs";
import vm from "node:vm";
import ts from "typescript";

const localeModule = ts.transpileModule(readFileSync("src/lib/i18n/alternates.ts", "utf8"), {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext },
}).outputText;
const { SUPPORTED_LOCALES } = await import("data:text/javascript;base64," + Buffer.from(localeModule).toString("base64"));
export const locales = SUPPORTED_LOCALES;

// Use the publisher's parser without loading Prisma or running the seeder.
const source = ts.createSourceFile("seed.ts", readFileSync("prisma/seed-blog-posts.ts", "utf8"), ts.ScriptTarget.Latest, true);
const names = new Set(["extractTldrSection", "extractFaqSection", "parseFrontmatter", "stripYamlQuotes"]);
const pure = source.statements
  .filter(node => ts.isFunctionDeclaration(node) && names.has(node.name?.text))
  .map(node => node.getText(source))
  .join("\n");
const parser = vm.createContext({});
vm.runInContext(ts.transpileModule(pure, { compilerOptions: { target: ts.ScriptTarget.ES2022 } }).outputText, parser);

export function parsePost(raw, filename) {
  return structuredClone(parser.parseFrontmatter(raw.replaceAll("\r\n", "\n"), filename));
}
