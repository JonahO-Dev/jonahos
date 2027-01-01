// Run with the trusted Memory checkout. Both OAuth clients and storage stay local.
import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";
import {
  mkdtempSync,
  readFileSync,
  writeFileSync,
  rmSync,
  readdirSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { resolve, join } from "node:path";
import { pathToFileURL } from "node:url";

assert(process.argv[2], "Pass the Memory repository path");
const root = resolve(process.argv[2]);
process.chdir(root);
const { start } = await import(pathToFileURL(join(root, "tests/runtime.mjs")));
const { clients } = await import(pathToFileURL(join(root, "tests/client.mjs")));
const secret = randomBytes(32).toString("hex");
const worker = await start(secret);
const folder = mkdtempSync(join(tmpdir(), "jos-handoff-"));
try {
  const { authorize, call, ok } = clients(worker, secret);
  const a = await authorize("chatgpt", true);
  const b = await authorize("claude", true);
  const history = async (who, key) =>
    (await ok(call(who, "memory_history", { key }))).items;
  const source = "Fictional hackathon";
  const key = "hackathon";
  const fileKey = "budget-sheet";
  const decision = "Free admission. Sponsors give $250 each.";
  // Model a separately authorized storage connector with one temporary CSV.
  const link = "https://example.org/shared/Hackathon.csv";
  const storage = new Map([[link, join(folder, "Hackathon.csv")]]);
  const meta = {
    key: fileKey,
    title: "Hackathon.csv",
    purpose: "Event costs",
    workstream: key,
    source,
  };
  assert.equal((await history(a, key)).length, 0);
  assert.equal((await history(a, fileKey)).length, 0);
  writeFileSync(
    storage.get(link),
    "Item,USD\nVenue,1200\nFood,1800\nPrizes,1500\nSupplies,500\n",
  );
  await ok(
    call(a, "save_checkpoint", {
      key,
      expected_version: 0,
      title: "Hackathon budget",
      objective: "Fund a student hackathon",
      current_state: "Base budget is $5,000.",
      next_action: "Add a 10% buffer and calculate the sponsor count.",
      add_decisions: [decision],
      source,
    }),
  );
  await ok(
    call(a, "save_file", {
      ...meta,
      expected_version: 0,
      file_version: "v1",
      url: link,
    }),
  );
  assert.match((await history(a, key))[0].body, /Hackathon\.csv \(v1\)/);
  assert.equal((await history(a, fileKey))[0].version, 1);

  const matches = (
    await ok(call(b, "find_work", { words: "hackathon budget" }))
  ).notes;
  assert.equal(matches[0].key, key);
  const [prior] = await history(b, matches[0].key);
  assert.ok(prior.body.includes(decision));
  const url = prior.body.match(/https:\/\/example\.org\/\S+/)[0];
  const [reference] = await history(b, fileKey);
  assert.ok(reference.body.includes(url));
  const path = storage.get(url);
  const csv = readFileSync(path, "utf8");
  const base = csv
    .trim()
    .split("\n")
    .slice(1)
    .reduce((n, row) => n + Number(row.split(",")[1]), 0);
  const buffer = (base * Number(prior.body.match(/Add a (\d+)%/)[1])) / 100;
  const each = Number(prior.body.match(/Sponsors give \$(\d+)/)[1]);
  const sponsors = Math.ceil((base + buffer) / each);
  assert.deepEqual([base, buffer, sponsors], [5000, 500, 22]);
  writeFileSync(path, csv + `Buffer,${buffer}\n`);
  await ok(
    call(b, "save_file", {
      ...meta,
      url,
      file_version: "v2",
      expected_version: reference.version,
    }),
  );
  await ok(
    call(b, "save_checkpoint", {
      key,
      expected_version: prior.version,
      source,
      current_state: `Total $${base + buffer}. Need ${sponsors} sponsors.`,
      next_action: "Prepare sponsor list.",
    }),
  );
  const [after] = await history(a, key);
  const versions = await history(a, fileKey);
  assert.equal(after.version, 2);
  assert.equal(after.client, "claude");
  assert.ok(
    after.body.includes(decision) && after.body.includes("22 sponsors"),
  );
  assert.match(after.body, /Hackathon\.csv \(v2\)/);
  assert.deepEqual(
    versions.map((r) => r.version),
    [2, 1],
  );
  assert.ok(versions.every((r) => r.body.includes(link)));
  assert.deepEqual(readdirSync(folder), ["Hackathon.csv"]);
  assert.equal(readFileSync(storage.get(link), "utf8"), csv + "Buffer,500\n");
  console.log(
    "PASS  One decision, one file link, two revisions, $5,500 and 22 sponsors.",
  );
  console.log(
    "Local Memory Worker and OAuth callback profiles only. Storage simulated. No native assistants.",
  );
} finally {
  rmSync(folder, { recursive: true, force: true });
  await worker.dispose();
}
