# Install JonahOS Memory

[All setup paths](install.md) · [Source](https://github.com/JonahO-Dev/jonahos-shared-ai-memory/tree/ac769813290127ffa375f6912a07d05256ddbc73) · [Checks](verification.md)

**First win** · Save a fictional project in a browser, then find it from a second client. Steps 1–2 stay on your computer. Continue to step 3 only to connect an actual assistant.

**What goes where** · Keep the whole extracted folder together, including `docs/images/jos.png`, which the Worker imports during the build. The terminal runs commands inside it. Wrangler uploads the Worker to Cloudflare. Your assistant receives one HTTPS address ending in `/mcp`. There is no separate MCP ZIP or model API key.

## 1. Download and open the right folder

1. If you have the setup kit, open `jonahos-shared-ai-memory`. Otherwise [download the tested ZIP](https://github.com/JonahO-Dev/jonahos-shared-ai-memory/archive/ac769813290127ffa375f6912a07d05256ddbc73.zip). For the latest version, GitHub → **Code → Download ZIP**. These instructions target 0.6.0-rc.1 at `ac76981`.
2. Windows → right-click → **Extract All**. Mac → double-click the ZIP. Move the extracted folder somewhere private. Open it until you see `package.json`, `src` and `wrangler.example.jsonc` together.
3. Install [Node.js 24](https://nodejs.org/en/download) for your computer with npm included. Reopen the folder after installation. On Windows click File Explorer’s address bar, type `cmd` and press Enter. On Mac open Terminal, type `cd` followed by a space, drag the extracted folder into Terminal and press Return.
4. Run each line separately. On Windows use Command Prompt. In PowerShell use `npm.cmd` and `npx.cmd` if script execution is blocked.

```sh
node --version
npm --version
npm ci
```

**Check** · Node prints `v24` followed by its minor version. npm prints a version and installs from the lockfile. If npm cannot find `package.json`, move one folder deeper. Keep these local tools on your own computer. See [known limits](https://github.com/JonahO-Dev/jonahos-shared-ai-memory/blob/ac769813290127ffa375f6912a07d05256ddbc73/SECURITY.md).

## 2. Pass a project between clients locally

1. In that same terminal, run the handoff test. It uses three local clients with fictional records.

```sh
npm run handoff
```

2. Look for **Check keyboard navigation**. Next, start the temporary browser demo.

```sh
npm run demo
```

3. Keep the terminal open. Copy the printed **Console** address into your browser and enter the temporary key there. Select project `demo` and choose **+ Checkpoint**.
4. Use key `garden`, title `Campus garden`, objective `Make the plant map work offline`, current state `The first map loads`, decision `Keep the map on the phone`, next action `Test airplane mode` and source `Fictional walkthrough`. Save once.
5. Open the printed **MCP reader** URL in a second tab. Enter the temporary key there and search for `plant map`.

**Check** · The result mentions airplane mode. Press Ctrl+C in the terminal to stop. Demo data disappears. Stop here if you only want to try it.

## 3. Create your Cloudflare account

1. Sign up at [Cloudflare](https://dash.cloudflare.com/), verify the email, enable two-factor authentication and select the account that will own this test. Review [usage limits](https://developers.cloudflare.com/workers/platform/pricing/). You can use a `workers.dev` address without buying a domain.
2. Open **Workers & Pages** in the dashboard. Complete the onboarding for a `workers.dev` subdomain if prompted here or during deployment. Leave the code editor alone. The project already contains the Worker.
3. From the Memory terminal run the first command, allow the browser authorization for the intended account, then run the second.

```sh
npm run login
npx wrangler whoami
```

**Check** · Match the returned account name and ID to your dashboard. If they differ or are ambiguous, stop and sign into the correct account. Commands below create cloud resources.

## 4. Give Memory its own storage

1. Search the dashboard for **D1**, **Workers KV** and **Workers & Pages**. Choose three unused names. The examples use `jos-memory-lab` for the Worker, `jos-memory-db` for project history and `jos-memory-oauth` for sign-in state.
2. Create the two storage resources one at a time. Decline requests to automatically edit a configuration file. Save the returned database ID and namespace ID separately in a private note.

```sh
npx wrangler d1 create jos-memory-db
npx wrangler kv namespace create jos-memory-oauth
```

3. Replace `D1_UUID` with the hyphenated database ID and `KV_ID` with the namespace ID. Replace the example names too if you changed them. Run once.

```sh
npm run configure -- jos-memory-lab jos-memory-db D1_UUID KV_ID
```

4. Open `wrangler.local.jsonc` in a text editor. Check Worker name, `DB` and `OAUTH_KV` against the dashboard. Leave `wrangler.example.jsonc` unchanged. Keep your private configuration out of Git.

5. From the Memory folder, verify the bindings without deploying.

```sh
npx wrangler deploy --dry-run --config wrangler.local.jsonc
```

**Check** · Look for `env.DB`, `env.OAUTH_KV` and the dry-run exit message. The two resource IDs match the correct services. If the helper says the file exists, inspect it before doing anything else. Never point this Worker at Capital’s database.

## 5. Set the owner key

1. Review the destination once more. Initialize the new database, check migrations and deploy in order. Stop at any unexpected name, error or proposed replacement.

```sh
npm run migrate
npx wrangler d1 migrations list DB --remote --config wrangler.local.jsonc
npm run deploy
```

2. Expect `0001_memory.sql` applied and no pending migrations. Save the exact HTTPS address Wrangler prints. A 503 response is expected until the key exists.
3. Generate one random owner key. Save only the 64 lowercase hexadecimal characters in a password manager.

```sh
npm run key
```

4. Run the next command separately. Paste that key at its hidden prompt. Keep it out of command lines, screenshots, configuration files and chat.

```sh
npm run secret
```

5. Open the deployed HTTPS address, check the hostname and sign into Memory. Recreate the garden checkpoint from step 2 on this instance. Never reuse the temporary demo key.

**Check** · Reload and look for `demo/garden` with version 1. In Cloudflare → **Workers & Pages → your Worker → Bindings**, confirm `DB` and `OAUTH_KV`. See [deployment details](https://github.com/JonahO-Dev/jonahos-shared-ai-memory/blob/ac769813290127ffa375f6912a07d05256ddbc73/docs/install.md) for recovery.

## 6. Connect your first assistant

1. Take your Worker’s HTTPS origin. Remove a trailing slash or `/desk`, then append `/mcp` once. For example, `https://memory.example.org/mcp` illustrates the format. Replace the entire example with your actual address.
2. Pick one provider on the web. Use a private connection named **JonahOS Memory**. If the option is missing, check your plan and workspace permissions before proceeding.

| Provider | Where to paste your MCP address |
| --- | --- |
| ChatGPT | [Plugins](https://chatgpt.com/plugins) → **+ → Add custom MCP server**. Review the warning, enter the address and continue to installation. |
| Claude | [Connectors](https://claude.ai/customize/connectors) → **+ Add → Add custom connector**. Enter the address and choose Continue. |
| Gemini | [Gemini](https://gemini.google.com/) → **Settings → Connected Apps → Custom apps → Add a custom app**. Some accounts put Connected Apps under Personal Intelligence. |

3. Choose **OAuth** and automatic or dynamic client registration if offered. If the provider asks for a client ID and secret, follow [provider-specific registration](https://github.com/JonahO-Dev/jonahos-shared-ai-memory/blob/ac769813290127ffa375f6912a07d05256ddbc73/docs/clients.md). Never use your owner key as the client secret.
4. Check the consent page is on your own Worker and the callback matches the provider you opened. Enter the owner key only there. Grant just `demo`, leave saving off and grant no CRM access. Select **Connect** and return to the assistant.
5. In a fresh conversation, select the new tool and ask the following.

```text
Use JonahOS Memory. Read memory_history for project demo and key garden. Tell me the saved next action and version. Do not write.
```

**Check** · The assistant reports `Test airplane mode` and version 1. Confirm it actually called a tool. A read-only connection exposes three Memory tools. A browser visit to `/mcp` alone does not test OAuth.

## 7. Verify a real handoff

1. Repeat step 6 for a second provider. Reauthorize only the first client with saving enabled for `demo`. That adds archive and restore permissions too.
2. In the first client ask it to read `demo/garden`, preserve existing details, mark the airplane test complete and set the next action to `Test offline search` using the latest version. Verify the new entry in the owner console.
3. In a new chat with the second client, repeat the read request from step 6. Check that the original offline requirement and new next step both survived. With just one update expect version 2.

**If it fails** · Confirm both clients point to the same HTTPS Worker, both grants include `demo` and the first had permission to save. Refresh the tool list after a permission change. A conflict means another version arrived first. Read it and reconcile.

## 8. Optional Capital connection

1. Install Capital separately in the same Cloudflare account. Check it works on its own. Save its **Worker name**, excluding the URL and domain.
2. Open `wrangler.local.jsonc` in the Memory folder. Add the `services` property from [this example](https://github.com/JonahO-Dev/jonahos-shared-ai-memory/blob/ac769813290127ffa375f6912a07d05256ddbc73/examples/capital-binding.json) inside the existing outer braces. Put a comma between properties. For a Worker named `jos-capital-lab` the new property looks like this.

```jsonc
"services": [
  { "binding": "CRM", "service": "jos-capital-lab", "entrypoint": "CrmService" }
]
```

3. Preserve the existing database and KV sections. Run the dry run from step 4 again. Expect `env.CRM` with your Capital name and `CrmService` alongside the original two bindings. After checking the target, run `npm run deploy` from Memory. Under the Memory Worker’s bindings check **CRM** points to Capital.
4. Reconnect one client. Leave Memory read-only. First choose **No access** for CRM, then reauthorize with CRM read access. Ask for `crm_today` on your fictional installation.

**Check** · Expect zero CRM tools, then five. Granting CRM saves on a disposable instance brings the total to seven. [Binding details](https://github.com/JonahO-Dev/jonahos-shared-ai-memory/blob/ac769813290127ffa375f6912a07d05256ddbc73/docs/capital.md) · [Recovery](https://github.com/JonahO-Dev/jonahos-shared-ai-memory/blob/ac769813290127ffa375f6912a07d05256ddbc73/docs/operations.md) · [Assistant troubleshooting](https://github.com/JonahO-Dev/jonahos-shared-ai-memory/blob/ac769813290127ffa375f6912a07d05256ddbc73/docs/clients.md)

[Cloudflare D1](https://developers.cloudflare.com/d1/get-started/) · [Cloudflare KV](https://developers.cloudflare.com/kv/get-started/) · [ChatGPT controls](https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt) · [Claude connectors](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp) · [Gemini custom apps](https://support.google.com/gemini/answer/17209137)
