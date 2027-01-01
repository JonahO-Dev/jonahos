# Reproduce the release checks

[Overview](../README.md) · [Build inventory](compatibility.md) · [Results](evidence.md) · [Security](../SECURITY.md)

## What passed locally

The initial review ran on 31 December 2026. The 1 January 2027 publication includes the [updated component commits](../components.json), revised installation guides and development dependency fixes. The benchmark dates in [Results](evidence.md) refer to the original measurements.

| Target | Local evidence | Independent reference |
| --- | --- | --- |
| Memory | Verification suite including temporary D1 export and restore, OAuth, permissions, handoff, dry-run bundle, browser tests and benchmark | [Verify at the checked commit](https://github.com/JonahO-Dev/jonahos-shared-ai-memory/actions/runs/53172881591) |
| Dot | 46 contract checks, 24 strategic checks, simulated 28 + 13 tab installation, mail queue tests, 218 formula structure checks, profile rendering, ten browser views and checks of the installation guides | [Upstream validation](https://github.com/JonahO-Dev/jonahos-chief-of-staff/actions/runs/53106366817). No tenant test. |
| Capital | Built all six application bundles and matched their hashes. Server, connector and nine browser suites passed, including 320 contrast checks. Measured load and unchanged responses. | [Verify at the checked commit](https://github.com/JonahO-Dev/jonahos-capital/actions/runs/53172879818) |
| Combined | Two real Workers in one local runtime with isolated data. Mail formatting and parsing exercised using simulated Drive and Sheets. | [Runnable integration check](../tools/check-bridge.mjs) |

Full and production-only npm audits reported no findings in Memory, Capital or the reference connector. [Review the security boundaries](../SECURITY.md) before connecting accounts. Use a disposable environment without production credentials. Review dependencies before installing. Use loopback only.

## Installation rehearsal

With disposable IDs, both Wrangler dry runs reported the expected bindings. Memory reported `DB`, `OAUTH_KV` and, after adding the optional service, `CRM` targeting `CrmService`. Capital reported its own database. A locally packaged calendar ZIP opened successfully and the example briefing profile rendered. No resource was created in a provider account.

## Umbrella only

Run `python3 tools/check.py` with Python 3.10 or newer. This checks relative links, simple heading fragments, image references, example settings and version pins offline. It does not request remote URLs. The five dark Dot screenshots are checked against manifest digests. The other screenshots are matched against their original files when source folders are supplied. To review screenshots against trusted source directories, provide those three paths in the same order as the integration test.

## Replay the budget handoff

Use Node.js 24 and a trusted copy of [Memory](memory.md). Run `npm ci` inside Memory once. Back in the flagship folder, run the [handoff test](../tools/check-handoff.mjs). Adjust the path if the extracted folder has a different name.

```sh
node tools/check-handoff.mjs ../jonahos-shared-ai-memory
```

Expect one decision, one file link, two revisions, $5,500 and 22 sponsors. The test starts Memory locally, authorizes two OAuth callback profiles and checks that the second finds the saved decision and next step. It maps a fictional URL to one temporary CSV, edits it in place and verifies both versions reference the same link. The file is removed at the end.

The test uses the real Memory Worker and simulated storage. It does not open native chats, exercise a model’s tool choice or reproduce an account limit. Use the [fresh-chat test](memory.md#8-save-and-resume-automatically) to check your own account and storage connector.

## Integration check

Use Git, Node.js 24 and npm. Prepare the exact Memory and Capital revisions in [installation](install.md). If available, extract the checked Dot package alongside them. Run these commands in Bash from the umbrella root.

```sh
M=../jonahos-shared-ai-memory
C=../jonahos-capital
D=../jonahos-chief-of-staff
(cd "$M" && npm ci)
(cd "$C" && npm ci && npm run build)
node tools/check-bridge.mjs "$M" "$C"
```

The optional Dot checks require its separate source tree.

```sh
node tools/check-bridge.mjs "$M" "$C" "$D"
python3 tools/check.py "$M" "$C" "$D"
```

Expect three grant checks and, with Dot, one mail check. Memory stays read-only as CRM access changes from zero tools to five to seven. The test denies an unauthorized write, logs a fictional task once, retries it, reads the revision and confirms Memory’s note list is empty. The mail check feeds one formatted message and a duplicated index row to Capital. Expect one item. No live credentials are required. The script executes the supplied code, so inspect and trust the checkouts first.

## Individual suites

Run in disposable copies. For browser tests, use Chromium and an isolated Python environment with Playwright. Follow each project's test prerequisites. The example assumes the same shell variables as above. Set `CHROME_PATH` to the absolute path of your Chromium executable for Memory before running its browser suite.

```sh
export WRANGLER_SEND_METRICS=false
export CLOUDFLARE_CF_FETCH_ENABLED=false
(cd "$M" && npm run verify && npm run test:browser && npm run bench)
(cd "$C" && npm --prefix jonahos-test ci && npm run build:copy && npm run demo:build)
(cd "$C" && python3 -m pip install -r requirements-dev.txt && python3 -m playwright install chromium)
(cd "$C" && export RELEASE=1 && npm run verify -- --browser && node scripts/measure.mjs)
```

Capital's verification and browser suites were run in separate steps locally. Building before verification matters. Without `npm run build` the generated Capital bundle files are absent. The optional private connector upgrade is outside the public package. Audit each dependency tree with both `npm audit` and `npm audit --omit=dev`. Repeat in Capital’s `jonahos-test` folder.

For Dot, run the regeneration and test commands in its `CONTRIBUTING.md` in order. The package accepts `CHROMIUM_PATH` for an existing browser. Also check the umbrella profile from the parent shell.

```sh
out=$(mktemp -d)
python3 "$D/prompts/render.py" daily "$PWD/examples/profile.example.json" "$out/daily.txt"
```

Confirm the generated prompt requests a read-only briefing. Keep generated prompts private.

## Checks requiring separate authorization

- Validate each provider callback in the actual assistant account. Revoke access and check that the old grant stops working.
- In a fresh Google workspace confirm recalculation, trigger timing, duplicate handling and the restricted Drive audience.
- In an approved Microsoft test tenant verify replay, retention, an uncertain readback and the disabled write path. Use a disposable calendar for any later approved edit.
- Compare the CRM and workbook against a backup after sync. Verify the scheduled briefing cannot create a record. Then run the same fictional scenario across all three components and record any manual step.
