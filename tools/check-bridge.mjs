// Run only with trusted component source trees. All state is disposable.
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { resolve, join } from "node:path"
import { pathToFileURL } from "node:url"
import { createRequire } from "node:module"
import { randomBytes } from "node:crypto"
import vm from "node:vm"

const [memory, capital, dot] = process.argv.slice(2).map(x => resolve(x))
assert(memory && capital, "Pass the Memory and Capital roots, then optionally the Chief of Staff root")
const load = (base, name) => import(pathToFileURL(join(base, name)))
const read = (dir, name) => readFileSync(join(dir, name), "utf8")
const { build } = createRequire(join(memory, "package.json"))("esbuild")
const { clients } = await load(memory, "tests/client.mjs")
process.env.RELEASE = "1"
process.env.CLOUDFLARE_CF_FETCH_ENABLED = "false"
const { start } = await load(capital, "tests/runtime.mjs")
const { outputFiles } = await build({
  entryPoints: [join(memory, "src/index.js")], bundle: true, write: false,
  format: "esm", platform: "browser", conditions: ["workerd", "worker"],
  external: ["node:*", "cloudflare:*"], loader: { ".html": "text", ".png": "binary" }
})
const secret = () => randomBytes(32).toString("hex")
const owner = secret()
const adapter = {
  name: "memory", routes: ["memory.example/*"], compatibilityDate: "2026-12-01",
  compatibilityFlags: ["nodejs_compat", "global_fetch_strictly_public"],
  d1Databases: { DB: "notes" }, kvNamespaces: { OAUTH_KV: "oauth" },
  bindings: { OWNER_KEY: owner },
  serviceBindings: { CRM: { name: "jonah-crm", entrypoint: "CrmService" } },
  modules: [{ type: "ESModule", path: "index.js", contents: outputFiles[0].text }]
}
const { mf } = await start({ key: secret(), extra: [adapter], caller: false })
try {
  const db = await mf.getD1Database("DB", "memory")
  for (const sql of read(memory, "migrations/0001_memory.sql").split(";"))
    if (sql.trim()) await db.prepare(sql).run()
  const { authorize, rpc, call, ok } = clients(mf, owner)
  const task = { event: "task", text: "Check portfolio links", source: "Fictional integration test" }
  for (const [choice, count] of [["none", 0], ["read", 5], ["save", 7]]) {
    const grant = await authorize("chatgpt", false, "demo", "approve", choice)
    const names = (await rpc(grant.access_token, "tools/list")).tools.map(t => t.name)
    assert.equal(names.filter(x => x.startsWith("crm_")).length, count)
    assert(!names.includes("save_memory"))
    const change = await call(grant, "crm_log", task)
    if (choice === "save") {
      const result = await ok(change)
      assert.equal(result.saved, true)
      assert(result.summary.includes(task.text))
      assert.equal((await ok(call(grant, "crm_log", task))).already_saved, true)
    }
    else assert(change.isError)
    if (count) {
      const today = await ok(call(grant, "crm_today", {}))
      assert.equal(today.revision, choice === "save" ? 1 : 0)
    }
    assert.deepEqual((await ok(call(grant, "search_memory", {}))).items, [])
    console.log("PASS", choice, count, "CRM tools, independent memory scope")
  }
} finally { await mf.dispose() }

if (dot) {
  // Evaluate the two actual script files with fictional host services.
  const out = vm.createContext({})
  vm.runInContext(read(dot, "email-integration/OutlookBridge.gs") + "\n" +
    read(dot, "email-integration/MailText.gs") + "\nthis.headers = HEAD[0]", out)
  const row = ["Dec 30, 2026  3:00 PM", "Inbox", "Interview", "example.org", "", "test-123", "sync-123"]
  const day = "2026-12-30"
  const text = out.mailPart_(row, day, "<p>Review the portfolio.</p>")
  const data = {
    Sheets: { Spreadsheets: { Values: { get: () => ({ values: [out.headers, row, row] }) } } },
    Utilities: { parseDate: () => new Date(day+"T20:00:00Z"), formatDate: () => day },
    DriveApp: { getFolderById: () => ({ searchFiles: query => {
      assert(query.includes("MailText " + day))
      let once = true
      return { hasNext: () => once, next() {
        once = false
        return { getBlob: () => ({ getDataAsString: () => text }) }
      } }
    } }) }
  }
  vm.runInNewContext(read(capital, "mail/Code.gs"), data)
  assert.equal(data.time_("2026-12-30 15:00"), null)
  const rows = data.rows_(new Date(day))
  assert.equal(rows.length, 1)
  assert.equal(rows[0].key, row[5])
  assert.equal(rows[0].subject, row[2])
  assert.equal(data.texts_(day)[rows[0].key], "Review the portfolio.")
  console.log("PASS Chief of Staff export to Capital parser, one unique mail row")
}
