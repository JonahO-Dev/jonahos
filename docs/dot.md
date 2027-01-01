# Dot · JonahOS Chief of Staff

[Overview](../README.md) · [Gallery](gallery.md) · [Combined installation](install.md#combined-setup)

**Outlook briefings without a direct assistant-to-Outlook connector.** An approved Microsoft connection can read selected folders and calendars into a restricted Google workspace. This requires permission for every destination, including assistant processing. If your organization disallows the transfer, use the offline demo or workbook only.

**Distribution.** `jonahos-chief-of-staff` version `4.0.0-rc.2` is a separate review package. It has no verified public link yet. Use the [recorded demo](../demo/JonahOS-Tour.mp4) or the [screenshots](gallery.md#dot) if you do not have that archive. This guide uses the folder names inside that package.

![The offline briefing groups the day’s priorities and deadlines](../assets/dot/01-briefing.png)

## Offline in one minute

Extract the candidate and open `demo/index.html`. The briefing text and provider events are fictional. Replay **Outlook mail** and confirm six messages remain six. Choose **Commitments → Track commitment**. Inspect Decision review. Choose **Calendar → Apply local edit** to move the portfolio review. Check the time and verified receipt. Return to Overview to see the conflict clear. Reset and test an incomplete read to see why the system cannot close that request.

## Set up only what you need

1. **Workbook.** Use a blank restricted Google Sheet set to Eastern time. Open **Extensions → Apps Script** and set the project to Eastern time too. Paste `workbook-templates/Base.gs`, run `installBase` once and `auditBase` after recalculation. Expect 28 tabs. Append a fictional commitment and its closure per `commitments/README.md`. Check that history survives and the open item disappears. Never install over an existing tracker.
2. **Strategic pages.** For the optional 13 additional tabs, follow `docs/INSTALL.md` section 6 using `apps-script/strategic/dist`. Verify System Health and a sample review. The workbook assumes Eastern wall time, including daylight saving changes. The display zone can differ.
3. **Approved Outlook view.** Use an organizational Microsoft 365 test mailbox, Power Automate, Office 365 Outlook and Google Drive connections. In the bound script add `Setup.gs` and `OutlookBridge.gs` from `email-integration`. Enable Google Sheets API v4. Run `makeMailRelay` once and keep the returned IDs private. Set `BOOK` and `FILE` in the private copy. Build the snapshot flow from `email-integration/README.md` and `power-automate/EXPRESSIONS.md`. Run `previewSync` then `syncNow`. Expect an imported snapshot in Sync Health and no duplicates on replay. Body retrieval is a separate manual flow recipe. Leave it off unless needed.
4. **Briefing.** Start with the [example profile](../examples/profile.example.json) outside Git. Update your private values, then from the component root run `python3 prompts/render.py daily /private/profile.json /private/daily.txt` with Python 3.10+ and time zone data. Render `direct` separately. Give the assistant only authorized sources. Test direct reads before setting up the read-only daily prompt in your scheduler. Compare workbook and calendar history afterward. Keep the optional history recorder separate and off until bounded writes and original briefing access are verified.
5. **Calendar control.** Only after authorized staging, create a disposable calendar. Follow `calendar-integration/README.md`. Use a separate script with `CalendarControl.gs`. Set a pilot day, run `setupCalendar3` and `prepareCalendarV2` with both mutation switches off. The template in `power-automate` is for calendar control only. Bind new test connections, check the allowlist and run a read-only FIND before considering edits. A confirmation can send a real RSVP. Keep this disabled.

**Hosted checks outstanding.** The local suite exercises generated workbook structure, flow contracts, guardrails and a simulated browser workflow. It cannot establish tenant permissions, hosted formula results, scheduled access or live calendar behavior. For recovery pause dispatch first, inspect the workbook, relay and calendar together, then follow the package’s `docs/OPERATIONS.md`.
