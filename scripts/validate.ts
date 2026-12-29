// Checks what no single harness checks: that every manifest describes the same plugin, and that every skill
// is one all of them accept. Run with `mise run validate`.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { YAML } from "bun";

const problems: string[] = [];
const fail = (where: string, what: string) => problems.push(`${where}: ${what}`);
const json = (path: string) => JSON.parse(readFileSync(path, "utf8"));

// The root manifest is the reference. The Claude manifests carry no version on purpose (see AGENTS.md).
const root = json("plugin.json");
const claudeMarket = json(".claude-plugin/marketplace.json");
const codexMarket = json(".agents/plugins/marketplace.json");
const manifests: [string, Record<string, unknown>, boolean][] = [
  [".claude-plugin/plugin.json", json(".claude-plugin/plugin.json"), false],
  [".claude-plugin/marketplace.json", claudeMarket.plugins[0], false],
  [".codex-plugin/plugin.json", json(".codex-plugin/plugin.json"), true],
  ["gemini-extension.json", json("gemini-extension.json"), true],
];
for (const [path, manifest, versioned] of manifests) {
  for (const key of ["name", "description"]) {
    if (manifest[key] !== root[key]) fail(path, `${key} differs from plugin.json`);
  }
  if (versioned && manifest.version !== root.version) fail(path, "version differs from plugin.json");
  if (!versioned && "version" in manifest) fail(path, "must not set a version");
}
if (codexMarket.plugins[0].name !== root.name) fail(".agents/plugins/marketplace.json", "name differs from plugin.json");

const released = json(".github/release-please-manifest.json")["."];
if (released !== root.version) fail("plugin.json", `version ${root.version} is not the released ${released}`);

const skills = readdirSync("skills").filter((name) => statSync(join("skills", name)).isDirectory());
if (skills.length === 0) fail("skills", "no skill found");

const readme = readFileSync("README.md", "utf8");
for (const name of skills) {
  const file = join("skills", name, "SKILL.md");
  if (!existsSync(file)) {
    fail(file, "missing");
    continue;
  }
  const text = readFileSync(file, "utf8");
  const block = /^---\n([\s\S]*?)\n---\n/.exec(text)?.[1];
  if (!block) {
    fail(file, "no frontmatter");
    continue;
  }
  const meta = YAML.parse(block) as Record<string, unknown>;
  const description = String(meta.description ?? "");
  if (meta.name !== name) fail(file, `name is ${meta.name}, the folder is ${name}`);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name) || name.length > 64) fail(file, "name must be kebab-case, 64 characters at most");
  if (description.length === 0 || description.length > 1024) fail(file, `description is ${description.length} characters (1 to 1024)`);
  if (!readme.includes(`skills/${name}/SKILL.md`)) fail("README.md", `does not list ${name}`);
  // Links outside code fences must resolve, or the skill breaks once it is installed alone.
  for (const [, target] of text.replace(/```[\s\S]*?```/g, "").matchAll(/\]\(([^)#\s]+)[^)]*\)/g)) {
    if (/^[a-z]+:/.test(target)) continue;
    if (target.startsWith("..") || !existsSync(join(dirname(file), target))) fail(file, `broken link ${target}`);
  }
}

if (problems.length > 0) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(`ok: ${skills.length} skills, ${manifests.length + 2} manifests, version ${root.version}`);
