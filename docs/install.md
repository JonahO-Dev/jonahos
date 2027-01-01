# Set up JonahOS

**Choose one result first.** You can install each product on its own. Start with the local example, then connect only the accounts you need.

| I want to… | Start here | What you need first |
| --- | --- | --- |
| Try the assistant in a minute | [Dot chat](dot.md) | A browser |
| Track people and applications | [Capital](capital.md) | A browser for the kit preview, Node.js 24 for the app |
| Resume a project in another assistant | [Memory](memory.md) | Node.js 24 and npm |
| Connect Outlook without a direct assistant connector | [Dot workbook](dot.md) then [Outlook](outlook-setup.md) | Approved Microsoft 365, Power Automate, Google Sheets and Drive |
| Use everything | [Combined setup](#combined-setup) | Start with the three independent tests |

## Get the right ZIP

**If you have the setup kit**, extract it once. Open `START-HERE.html` in the folder beside the four repositories. Use **Copy file** for script contents and **Copy** for commands. The kit keeps each implementation in its own folder. Do not upload the kit to any service.

**If you are on GitHub**, select the tested downloads below for the components you want. Alternatively, **Code → Download ZIP** in each repository downloads its latest branch. The umbrella ZIP alone contains docs, media and checks.

| Tested download | What to do with it |
| --- | --- |
| [Memory ZIP](https://github.com/JonahO-Dev/jonahos-shared-ai-memory/archive/ac769813290127ffa375f6912a07d05256ddbc73.zip) | Extract. Open the folder containing `package.json`. Wrangler deploys the Worker. |
| [Chief of Staff ZIP](https://github.com/JonahO-Dev/jonahos-chief-of-staff/archive/8be17cd519f250e6ff0fe5833da9b3b96090bb44.zip) | Extract. Start in `demo/chat.html`. Keep `power-automate/Calendar-Control-v2.zip` zipped. |
| [Capital ZIP](https://github.com/JonahO-Dev/jonahos-capital/archive/fb3eba1bb811c1b386537aad3687c6db90825106.zip) | Extract. Open the folder containing `package.json`, `crm`, `mail` and `sheet`. |

Windows → right-click each outer archive → **Extract All**. Mac → double-click. Move the extracted roots beside one another in a private folder. For the combined test, rename them exactly as below. Ignore `__MACOSX` and look inside any repeated wrapper folder.

```text
JonahOS/
  jonahos/
  jonahos-shared-ai-memory/
  jonahos-chief-of-staff/
  jonahos-capital/
```

**Check** · Each of those folders has its own `README.md`. No Git account is required to explore the public snapshots. Use fictional records. Check [safety and development advisories](../SECURITY.md) before connecting real services.

## Where each file goes

| File inside a component | Destination |
| --- | --- |
| Memory `wrangler.local.jsonc` | Stays on your computer in the Memory root. The setup helper creates it. |
| Capital `crm/wrangler.local.jsonc` | Stays in Capital’s `crm` folder. Copy the template there before editing. |
| Dot `workbook-templates/Base.gs` | New **Dot Test** Sheet → Extensions → Apps Script → Code.gs |
| Dot `email-integration/*.gs` and `commitments/CommitmentReview.gs` | New files in **Dot Workbook**, the same project as Base. Add only the scripts for your selected modules. |
| Dot `calendar-integration/CalendarControl.gs` | Separate Apps Script project **Dot Calendar Test** |
| Dot `power-automate/Calendar-Control-v2.zip` | Leave zipped. Only this inner archive goes to Power Automate → My flows → Import → Import Package (Legacy). |
| Dot `apps-script/strategic/dist/Dot4.gs` and `Dot4Schema.gs` | Two files in one separate Apps Script project **Dot Strategy Test** |
| Dot `prompts/direct.txt` and `briefings/daily.txt` | Direct Dot conversation and scheduled read-only briefing, respectively |
| Capital `sheet/Code.gs` and `sheet/appsscript.json` | New **Capital Test** Sheet → Extensions → Apps Script. Replace code and manifest separately. |
| Capital `mail/Code.gs` and `mail/appsscript.json` | Separate Apps Script project **Capital Mail Test**. These are different files with the same names. |

**Check** · No Apps Script project needs a web app deployment. The Outlook snapshot and message-text flows are built from [the action list](outlook-setup.md). The calendar package installs neither.

## Memory

[Open the nine-step Memory guide](memory.md). Start in the Memory folder and run `npm ci`, then `npm run handoff`. If you see the keyboard test, the local handoff works. The next steps create a Cloudflare account, D1 and KV, then deploy the existing MCP server. Connect one assistant at a time.

**Already connected?** [Set up automatic saves and retrieval](memory.md#8-save-and-resume-automatically) in ChatGPT and Claude. Try the two prompts in fresh chats, then check the same file in shared storage. Gemini uses manual selection and confirmation.

**Check** · The deployed endpoint uses the Worker’s HTTPS address plus `/mcp`. An owner key belongs on your Worker’s consent page only. A real handoff should preserve the latest version and next action.

## Dot

[Open the Dot guide](dot.md). Try `demo/chat.html`, then connect an empty, restricted Google Sheet. Start with direct conversation. Add the approved [Outlook bridge](outlook-setup.md) before asking for mail-based briefings. The dashboard is a second view of the underlying records. Leave calendar changes disabled.

**Check** · A briefing should state the sources it actually read. With no mail connection, it should disclose missing mail. Do not authorize writes to get a read-only briefing working.

## Capital

[Open the Capital guide](capital.md). Try a contact edit and undo. Then create a separate D1 database and Worker. Add Google sync only after the website works. The Sheet key, email key and owner key have different purposes.

**Check** · Reopen the site and confirm a fictional record survived. Keep sample loads separate from active records. A simultaneous sample load and first save can cause data loss on retry.

## Combined setup

Use a disposable workspace. Allow about 5–15 minutes per local test, 30–60 minutes per hosted Worker, 30–60 minutes for the blank workbook and several hours for the optional Microsoft flows. These are planning estimates. Account approval can take longer. Allow 2 GB of free space for local tools.

1. **Test each product independently.** Memory steps 1–2, Capital steps 1–2 and Dot step 1. For developers, [run the integration check](verification.md) before using cloud services.
2. **Memory + Capital.** Use one Cloudflare account and two databases. Finish Capital steps 3–5 first. Finish Memory steps 3–7. Follow Memory step 9 to bind `CRM` to the Capital Worker and reconnect one assistant. Check that a read grant gives five CRM tools. Verify your own staging record through `crm_today`.
3. **Dot + Memory.** After Dot steps 2–3, attach the permitted Memory connection to your assistant where available. Enable only the approved project. Ask Dot to retrieve `demo/garden` and name its next action. If the connection is unavailable to Dot, use the two independently. No automatic replication occurs.
4. **Dot + Capital.** Finish the Outlook snapshot and optional text pilot. Follow Capital step 7. Use the Dot workbook ID and **Mail Text** folder ID. Test with `checkNow` before installing the recurring email check. Review one fictional receipt and rerun to check duplicates.
5. **Turn on selected schedules last.** Verify each timer and each destination one at a time. Enable the read-only briefing after its sources are ready. Calendar edits, replies and the history recorder are optional. The public Memory adapter offers a subset of the dedicated Capital test connector.

**Check** · No workflow should silently copy all CRM records into Memory or change a calendar during the briefing. See [what was tested](compatibility.md) for the exact boundaries.

## When something stops working

| Symptom | First action |
| --- | --- |
| npm cannot find package.json | Go inside the correct extracted folder. Try `dir` on Windows or `ls` on Mac. |
| Wrangler points to a different account | Stop before creating anything. Log in again and verify `npx wrangler whoami`. |
| No MCP tools | Check the HTTPS endpoint, consent, allowed projects and plan. Refresh the connection. |
| No Apps Script function appears | Save the full file, check for syntax errors and ensure all companion files are in the right project. |
| A flow import is refused | Check the environment, permissions and legacy package support. Only select the calendar inner ZIP. |
| Stale mail or missing body text | Inspect Sync Health row 13, Mail Watch row 4, matching keys and timestamps. A zero queue is insufficient. |
| Uncertain calendar result | Pause dispatch. Inspect the actual event before retrying. |

For updates, save the current [version pins](compatibility.md), back up data and private settings, verify restore separately and extract new code into a fresh folder. Compare configuration, database migrations, permissions and scheduled tasks before replacing anything. Never rerun the blank workbook installer on existing records. Upgrade one component at a time and repeat the corresponding checks. Roll back only to compatible code and data.
