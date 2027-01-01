# Install one component or connect several

[Overview](../README.md) · [Versions](compatibility.md) · [Chief of Staff](dot.md) · [Safety](../SECURITY.md)

**Choose a starting point.** For a project handoff, start with Memory. For a relationship or recruiting tracker, start with Capital. For a daily briefing, start with Dot. Cloning the umbrella gives you the guide, recording and checks. It does not create any accounts, install a service or start a scheduled task.

| Path | Minimum for evaluation | Extra requirements for connected use | Allow for setup¹ |
| --- | --- | --- | --- |
| [Memory](#memory) | Node.js 24, npm, browser | Cloudflare Workers, D1, KV and an OAuth-capable MCP client | 5–15 min local, 30–60 min hosted |
| [Dot](dot.md) | Chief of Staff review ZIP, browser | Google account with Sheets, Drive and Apps Script. Optional approved Microsoft 365 and Power Automate access, assistant with scheduling | 2–5 min offline, 30–60 min workbook, several hours for cloud flows |
| [Capital](#capital) | Node.js 24, npm, browser | Worker with a separate D1, optional Google services | 5–15 min local, 30–60 min hosted |

¹ Planning estimates, excluding account approvals. One laptop is enough for the demos. Allow roughly 2 GB of spare disk for both dependency trees, temporary builds and tests. Check your plan limits before enabling scheduled jobs. The examples assume Bash on Linux, macOS or WSL and separate sibling folders. Use a current browser. Run `node --version` and `npm --version` first.

## Memory

Run the following commands from the parent directory of this checkout.

```sh
git clone https://github.com/JonahO-Dev/jonahos-shared-ai-memory.git
cd jonahos-shared-ai-memory
git checkout --detach ac769813290127ffa375f6912a07d05256ddbc73
npm ci
npm run handoff
npm run demo
```

1. The handoff test should end with a keyboard navigation task. The demo prints local addresses and a disposable key. Enter it only in the local console and inspector.
2. Choose **+ Checkpoint** in `demo`. Use the [garden example](../examples/checkpoint.json) as field values on a fresh key. Save it once. Expect version 1.
3. Open the printed reader URL. Search for `plant map`. Check that the saved offline decision and airplane-mode test survive. A stale version must be rejected. Press Ctrl+C to discard the session.

**Persistent instance.** Follow the [pinned deployment guide](https://github.com/JonahO-Dev/jonahos-shared-ai-memory/blob/ac769813290127ffa375f6912a07d05256ddbc73/docs/install.md) in a new staging account. Authenticate with `npm run login` and inspect `npx wrangler whoami`. Create a new D1 and a KV namespace. Use `npm run configure -- WORKER_NAME DB_NAME D1_UUID KV_ID` with your own values. Inspect the ignored `wrangler.local.jsonc`. Check the two bindings and target before `npm run migrate` and `npm run deploy`. A closed Worker can return 503 until you generate a fresh key with `npm run key` and place it through `npm run secret`.

Use your HTTPS origin plus `/mcp`, OAuth and dynamic registration. Approve only the expected callback, the project `demo` and read-only access first. Enter the key only on your Worker. Expect three Memory tools. Save permission adds five operations, including archive and restore. [Provider instructions and a cross-client exercise](https://github.com/JonahO-Dev/jonahos-shared-ai-memory/blob/ac769813290127ffa375f6912a07d05256ddbc73/docs/clients.md).

## Capital

Start again from the parent directory.

```sh
git clone https://github.com/JonahO-Dev/jonahos-capital.git
cd jonahos-capital
git checkout --detach fb3eba1bb811c1b386537aad3687c6db90825106
npm ci
npm run build
npm run demo:build
npm run demo
```

Open `https://localhost:8799`. The self-signed certificate belongs to this local test process. Limit any exception to that page. Enter the temporary key printed by the local process. Under **Contacts**, open Elia Fern. Record a fictional conversation, review History and undo the change. Ctrl+C discards the test database. For an offline preview open `demo/dist/JonahOS-Capital-Demo.html` after the build. Refresh to discard record edits.

**Persistent instance.** [Capital installation](https://github.com/JonahO-Dev/jonahos-capital/blob/fb3eba1bb811c1b386537aad3687c6db90825106/docs/install.md) covers a fresh Worker and D1. Run `npx wrangler login` and check `npx wrangler whoami`. Copy `crm/wrangler.jsonc` to `crm/wrangler.local.jsonc`. Use a unique Worker name, matching `vars.NAME` and a separate database name and ID. Preserve binding `DB`. After reviewing the destination, use the explicit local config for deployment and setting a unique `OWNER_KEY`. The first authenticated page prepares schema 5. Keep the sample separate. Never load a sample while anyone is entering records. [Known concurrency limitation](https://github.com/JonahO-Dev/jonahos-capital/blob/fb3eba1bb811c1b386537aad3687c6db90825106/docs/findings.md).

**Optional Sheets sync.** In a new blank Sheet select **Extensions → Apps Script**. Install Capital’s `sheet/Code.gs` and manifest, then set `SITE` privately. Reload and use **CRM → Connect** with the one-time key from the website. Check People, Applications and Sync. Change a fictional next step, sync, confirm online, then undo and sync again. Inspect the 15-minute trigger and verify the backup separately. [Sync instructions](https://github.com/JonahO-Dev/jonahos-capital/blob/fb3eba1bb811c1b386537aad3687c6db90825106/docs/integrations.md).

## Combined setup

First verify each standalone path you want. Stop at any failed boundary. No universal login or all-in-one installer is required.

1. **Memory + Capital.** Use separate Workers and databases in the same Cloudflare account. Deploy Capital first. Copy only the `services` fragment from [this example](../examples/capital-binding.json) into Memory’s private configuration, replacing the service value with the actual Capital Worker name. Retain D1 and KV. Deploy only the staging Memory instance. Reconnect the test client. With CRM denied expect zero CRM tools, then reauthorize for five reads. On disposable records only, opt in to seven total and log one task. Confirm a retry creates no duplicate. Memory access is independent. [RPC contract](https://github.com/JonahO-Dev/jonahos-shared-ai-memory/blob/ac769813290127ffa375f6912a07d05256ddbc73/docs/capital.md).
2. **Dot + Memory.** Follow [Dot setup](dot.md), then connect Memory to the assistant separately. Ask for the garden decision in direct chat. Enable the optional shared-memory setting only for approved sources. Leave the scheduled briefing read-only. An inaccessible project should be listed as unavailable.
3. **Dot + Capital.** With institutional approval, configure the Dot index and text exports first. Use Capital’s standalone `mail/Code.gs`, its manifest and a separate mail key. Set the private workbook, `Email Index` tab, text folder and matching Eastern time zone. Use an English month abbreviation and 12-hour time in the displayed index, for example `Dec 30, 2026 3:00 PM`. In Script Properties set `key` to the private mail key. Run `checkNow` on a fictional message. Inspect the evidence or question in Capital. Only after approval run `connect`, which performs an immediate check and schedules checks every 30 minutes. Use `pause` to stop that timer. Authorizing this optional script permits selected data to leave Drive. A read-only source can still result in CRM writes. [Email setup](https://github.com/JonahO-Dev/jonahos-capital/blob/fb3eba1bb811c1b386537aad3687c6db90825106/mail/README.md).
4. **All three.** Run the [local contract check](verification.md) first. Take a disposable CRM task through Memory, check the record in Capital and confirm the task did not silently become a Memory note. Test Dot’s briefing independently. Compare data before and after the briefing with other workers paused. Introduce each scheduled connection separately. Do not enable calendar writes as a prerequisite.

## Troubleshooting and updates

| Symptom | First check |
| --- | --- |
| No CRM tools | Confirm the service target, `CrmService` spelling, independent grant and refreshed client. Remove the binding and revoke the staging grant to disconnect. |
| Stale save | Read the newest revision and reconcile only intended fields. Avoid replaying a stale full record. |
| Empty mail despite zero pending | Compare distinct keys and nonempty text in both stores. Confirm the selected date and export folder. |
| Capital build verification fails on all six hashes | Run `npm run build` before verification. Confirm the source pin before changing any files. |
| Local demo URL fails | Check the process is still running, the printed port and Node version. A local URL cannot serve a remote assistant. |
| Uncertain calendar receipt | Stop dispatch and inspect the actual event. Retry only after determining the original result. |

Before upgrading, record all pins and back up each data store privately. Test restore in isolation. Review migrations, test a fresh checkout and repeat the integration checks against the new combination. Roll back code only when its schema remains compatible. Otherwise restore the matched backup to an isolated instance first. Disable triggers and revoke access before retiring a service. See [Memory operations](https://github.com/JonahO-Dev/jonahos-shared-ai-memory/blob/ac769813290127ffa375f6912a07d05256ddbc73/docs/operations.md), [Capital operations](https://github.com/JonahO-Dev/jonahos-capital/blob/fb3eba1bb811c1b386537aad3687c6db90825106/docs/operations.md) and the Dot package’s `docs/OPERATIONS.md`.
