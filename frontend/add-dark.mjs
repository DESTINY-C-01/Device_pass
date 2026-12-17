import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

if (existsSync(".dark-applied")) { console.log("Already applied. Nothing to do."); process.exit(0); }

const walk = (d) => readdirSync(d).flatMap((n) => { const p = join(d, n); return statSync(p).isDirectory() ? walk(p) : p.endsWith(".tsx") ? [p] : []; });
const B = String.raw`(?<![\w:/\[\-])`;
const E = String.raw`(?![\w/\[\]\-])`;
const rule = (pattern, add) => [new RegExp(pattern, "g"), add];

const rules = [
  rule(B + "bg-white" + E, (m) => `${m} dark:bg-night-card`),
  rule(B + String.raw`bg-surface(\/\d+)?(?![\w\-])`, (m, a) => `${m} dark:bg-night${a ?? ""}`),
  rule(B + "text-navy" + E, (m) => `${m} dark:text-slate-100`),
  rule(B + String.raw`text-navy\/(\d+)`, (m, n) => `${m} ${Number(n) >= 70 ? "dark:text-slate-300" : "dark:text-slate-400"}`),
  rule(B + String.raw`border-navy\/(5|10|20)(?!\d)`, (m, n) => `${m} ${n === "20" ? "dark:border-white/20" : "dark:border-white/10"}`),
  rule(B + String.raw`divide-navy\/(5|10)(?!\d)`, (m) => `${m} dark:divide-white/10`),
  rule(B + String.raw`bg-navy\/5(?!\d)`, (m) => `${m} dark:bg-white/10`),
  rule(B + String.raw`bg-navy\/20(?!\d)`, (m) => `${m} dark:bg-white/20`),
  rule(B + "bg-brand-soft" + E, (m) => `${m} dark:bg-brand/20`),
  rule(B + String.raw`bg-brand-soft\/\d+`, (m) => `${m} dark:bg-brand/10`),
  rule(String.raw`(?<![\w:/\[\-])hover:bg-brand-soft\/\d+`, (m) => `${m} dark:hover:bg-brand/20`),
  rule(B + "text-brand" + E, (m) => `${m} dark:text-brand-light`),
  rule(B + "ring-white" + E, (m) => `${m} dark:ring-night-card`),
];

let changed = 0;
for (const f of [...walk("app"), ...walk("components")]) {
  const before = readFileSync(f, "utf8");
  let s = before;
  for (const [re, fn] of rules) s = s.replace(re, fn);
  if (s !== before) { writeFileSync(f, s); changed++; }
}
writeFileSync(".dark-applied", "done");
console.log(`Updated ${changed} files.`);