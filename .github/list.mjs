// The list of worlds, worlds.json: openworld.observer/worlds shows it, and the table in README.md
// is made from it.
//   node .github/list.mjs           writes the table
//   node .github/list.mjs --check   only checks that the list is right and the table made from it
// Run it from the repository's root.
import fs from "node:fs";

const problems = [];
const worlds = JSON.parse(fs.readFileSync("worlds.json", "utf8"));
const folders = fs.readdirSync(".", { withFileTypes: true }).filter((d) => d.isDirectory() && !d.name.startsWith(".")).map((d) => d.name);

const seen = new Set();
for (const w of worlds) {
  if (seen.has(w.id)) problems.push(`"${w.id}" is in worlds.json twice`);
  seen.add(w.id);
  if (!/^[a-z0-9-]+$/.test(w.id ?? "") || !folders.includes(w.id)) problems.push(`"${w.id}" in worlds.json is not the name of a folder here`);
  for (const key of ["name", "description", "licence"]) {
    if (typeof w[key] !== "string" || !w[key].trim() || /[\n|]/.test(w[key])) problems.push(`"${w.id}" in worlds.json needs a ${key}, on one line and without "|"`);
  }
  if (w.start !== undefined && !/^[a-z0-9-]+$/.test(w.start)) problems.push(`"start" of "${w.id}" in worlds.json has to be the id of a place`);
}
for (const f of folders) if (!seen.has(f)) problems.push(`the world "${f}" is not in worlds.json`);

const open = (w) => `https://openworld.observer/world?from=https://github.com/openworld-format/worlds/blob/main/${w.id}/${w.id}.owf${w.start ? `#${w.start}` : ""}`;
const table = ["| World | What it is | Licence |", "|---|---|---|",
  ...worlds.map((w) => `| [${w.name}](${w.id}) · [open it](${open(w)}) | ${w.description} | ${w.licence} |`)].join("\n");
const readme = fs.readFileSync("README.md", "utf8");
const [START, END] = ["<!-- worlds: made from worlds.json by .github/list.mjs -->", "<!-- end of worlds -->"];
const a = readme.indexOf(START), b = readme.indexOf(END);
if (a < 0 || b < a) problems.push("README.md has lost the marks around its table of worlds");
else {
  const next = `${readme.slice(0, a)}${START}\n${table}\n${readme.slice(b)}`;
  if (next !== readme) {
    if (process.argv.includes("--check")) problems.push("the table in README.md is not the one made from worlds.json: node .github/list.mjs");
    else if (!problems.length) fs.writeFileSync("README.md", next);
  }
}
for (const p of problems) console.log(`FAILED   ${p}`);
if (!problems.length) console.log(`worlds.json: ${worlds.length} worlds`);
process.exitCode = problems.length ? 1 : 0;
