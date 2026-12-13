// Offline: links resolve, anchors exist, addresses are the ones on the addresses page, and the curve figures in the
// docs follow from the curve's formula.
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { test } from "node:test";

const root = join(import.meta.dirname, "..");
const files = (dir) => readdirSync(dir).flatMap((f) => (f === "node_modules" || f.startsWith(".") ? [] : statSync(join(dir, f)).isDirectory() ? files(join(dir, f)) : f.endsWith(".md") ? [join(dir, f)] : []));
const docs = files(root);
const read = (f) => readFileSync(f, "utf8");
// GitHub's heading anchors: lower case, punctuation dropped, spaces to hyphens.
const anchors = (f) => new Set([...read(f).matchAll(/^#{1,6} (.+)$/gm)].map(([, h]) => h.trim().toLowerCase().replace(/[^\p{L}\p{N} _-]/gu, "").replace(/ /g, "-")));

test("every relative link points to an existing file and heading", () => {
  let n = 0;
  for (const f of docs)
    for (const [, target] of read(f).matchAll(/\]\(([^)\s]+)\)/g)) {
      if (/^(https?:|mailto:)/.test(target)) continue;
      const [path, hash] = target.split("#");
      const dest = path ? join(dirname(f), path) : f;
      assert.ok(existsSync(dest), `${relative(root, f)}: broken link ${target}`);
      if (hash) assert.ok(anchors(dest).has(hash), `${relative(root, f)}: no heading #${hash} in ${path || "this file"}`);
      n++;
    }
  assert.ok(n > 30);
});

test("every address in the docs is listed on the addresses page or is a known test launch", () => {
  const known = new Set([...read(join(root, "docs/developers/addresses.md")).matchAll(/0x[0-9a-fA-F]{40}/g)].map(([a]) => a));
  known.add("0x896F6351482b63c566e252bddae846A49DAbC03C"); // TIDE, test launch
  known.add("0x9e4a395653EA274B83A8b438Cc0aa222B0aC55F7"); // QAD, test launch
  for (const f of docs) for (const [a] of read(f).matchAll(/0x[0-9a-fA-F]{40}(?![0-9a-fA-F])/g)) assert.ok(known.has(a), `${relative(root, f)}: ${a} (wrong case or unknown)`);
});

test("graduation figures follow from the curve: 16.67x, 80.32% sold, 19.68% to the pool", () => {
  // From the curve: t0 = S·m/(m−1) and tGrad = t0/√m, so the share of supply sold is (t0 − tGrad)/S.
  const m = 50_000 / 3_000;
  const sold = (m / (m - 1)) * (1 - 1 / Math.sqrt(m));
  assert.equal(m.toFixed(2), "16.67");
  assert.equal((sold * 100).toFixed(2), "80.32");
  assert.equal(((1 - sold) * 100).toFixed(2), "19.68");
  const all = docs.map(read).join("\n");
  for (const s of ["16.67×", "80.32%", "19.68%"]) assert.ok(all.includes(s), s);
});

test("the pool cost table is 1 − (1 − tier)(1 − 1%)", () => {
  const fees = read(join(root, "docs/concepts/fees.md"));
  for (const tier of [1, 2, 3, 5]) {
    const total = (1 - (1 - tier / 100) * 0.99) * 100;
    assert.match(fees, new RegExp(`\\| ${tier}% \\| ${tier}% \\| ${total.toFixed(2).replace(/0$/, "")}% \\|`));
  }
});

test("MOPSY pairs (V3) are documented as not deployed, with no V3 address anywhere", () => {
  const page = read(join(root, "docs/concepts/mopsy-pairs.md"));
  assert.match(page, /\*\*Not deployed yet\.\*\*/);
  assert.doesNotMatch(page, /0x[0-9a-fA-F]{4,}/);
  const v3 = read(join(root, "docs/developers/addresses.md")).split("## MOPSY V3")[1].split("\n## ")[0];
  assert.match(v3, /^\s*Not deployed\./);
  assert.doesNotMatch(v3, /0x[0-9a-fA-F]{4,}/);
});

test("V3 bonding figures follow from the curve: 10M MOPSY start, ~166.7M graduation, ~32.8M raised", () => {
  // Quote raised = q0·(√m − 1) with q0 = start·t0/S = start·m/(m−1).
  const m = 50_000 / 3_000, start = 10e6;
  const raised = ((start * m) / (m - 1)) * (Math.sqrt(m) - 1);
  assert.equal((raised / 1e6).toFixed(1), "32.8");
  assert.equal(((start * m) / 1e6).toFixed(1), "166.7");
  const page = read(join(root, "docs/concepts/mopsy-pairs.md"));
  for (const s of ["10M MOPSY", "166.7M MOPSY", "32.8M MOPSY"]) assert.ok(page.includes(s), s);
});

test("no leftovers", () => {
  for (const f of docs) assert.doesNotMatch(read(f), /\b(TODO|TBD|lorem ipsum)\b/i, relative(root, f));
});
