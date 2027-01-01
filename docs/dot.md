# Set up Dot as your Chief of Staff

[All setup paths](install.md) · [Source](https://github.com/JonahO-Dev/jonahos-chief-of-staff/tree/8be17cd519f250e6ff0fe5833da9b3b96090bb44) · [Checks](verification.md)

**Start with a conversation.** The chat is the main experience. A private workbook gives Dot a record to read. The dashboard helps you check the answers. The chat demo works offline. Connected use requires access to Dot, the selected apps and, for automation, scheduling.

| Goal | Complete these steps |
| --- | --- |
| Try the conversation without accounts | 1 |
| Use Dot with your own private tracker | 1–3 |
| Add the approved Outlook view | 4 and the [mail walkthrough](outlook-setup.md) |
| Schedule a morning briefing | 5 |
| Find commitments in message text | 6, after mail setup |
| Read a test calendar through a command | 7–8 |
| Add the weekly review or briefing history | 9–10 |

## 1. Try Dot in your browser

1. In the setup kit open `jonahos-chief-of-staff`. Otherwise [download the tested ZIP](https://github.com/JonahO-Dev/jonahos-chief-of-staff/archive/8be17cd519f250e6ff0fe5833da9b3b96090bb44.zip). GitHub → **Code → Download ZIP** gives the latest files. This guide targets 4.0.0-rc.3 at `8be17cd`.
2. Windows → right-click → **Extract All**. Mac → double-click. Open the folder containing `README.md` and `demo`. Keep the smaller ZIP inside `power-automate` sealed.
3. Open [demo/chat.html](https://github.com/JonahO-Dev/jonahos-chief-of-staff/blob/8be17cd519f250e6ff0fe5833da9b3b96090bb44/demo/chat.html) locally. Read the briefing and type `what meetings do i have today?`. After seeing the proposed move, type `yes, move it`. Ask `any internships i missed?`.
4. Check the new review time and the missing application receipt. Reload to reset. For a second view, open [demo/index.html](https://github.com/JonahO-Dev/jonahos-chief-of-staff/blob/8be17cd519f250e6ff0fe5833da9b3b96090bb44/demo/index.html) and choose **Workspace**. Try **Outlook mail → Replay snapshot**.

**Check** · The fictional review moves to 3:30 PM and six messages remain six. These files play a guided example. They do not sign into ChatGPT or connect to your mailbox. No browser extension, terminal or Cloudflare account is needed for this path.

## 2. Build your first private workbook

1. With the correct Google account open [Google Sheets](https://sheets.google.com/) → **Blank spreadsheet**. Name it **Dot Test**. Set **Share → General access → Restricted**. Keep a single empty tab. Never reuse a populated workbook.
2. Choose **Extensions → Apps Script**. Name this project **Dot Workbook**. In **Project Settings → Time zone** choose Eastern time, America/New_York. Under **Editor** select `Code.gs`.
3. Open [workbook-templates/Base.gs](https://github.com/JonahO-Dev/jonahos-chief-of-staff/blob/8be17cd519f250e6ff0fe5833da9b3b96090bb44/workbook-templates/Base.gs) in a text editor or use **Copy file** in the setup kit. Select all of the starter code in `Code.gs` and replace it with the full file. Do not copy Markdown fences. Click **Save project**.
4. Beside **Run**, choose `installBase` in the function list and click **Run** once. Review the account, requested permissions and purpose before authorizing. If blocked by policy, stop. This does not require **Deploy**.
5. After completion reload the spreadsheet. Expect **Dashboard** first and 28 tabs. The installer sets US locale and Eastern time. Once formulas settle, run `auditBase`. If installation failed, review **Executions** before starting again in a fresh blank test Sheet.
6. From [the disposable example](https://github.com/JonahO-Dev/jonahos-chief-of-staff/blob/8be17cd519f250e6ff0fe5833da9b3b96090bb44/commitments/README.md), paste the first tab-separated data line into **Commitment Log → A2**. Check **Review Queue** row 5. Paste the second line into A3. Keep both records. Do not type into the calculated view.

**Check** · The open item appears and then clears. Save the workbook URL privately. Its ID is between `/d/` and `/edit`. A numeric `gid` identifies just one tab.

## 3. Connect Dot to the workbook

1. Go to [Dots](https://chatgpt.com/dots) on the web. Open your Dot or follow onboarding. In **Settings → Apps** connect Google Drive for the authorized account where your workbook lives. If your workspace does not offer this access, stay with the local demo or workbook.
2. Ask Dot to read **Dot Test**, report its first tab name and check whether `C-001` is closed. Request a read-only check. Compare the result with the Sheet. A listed connection alone does not prove access.
3. Make a private copy of [config/profile.example.json](https://github.com/JonahO-Dev/jonahos-chief-of-staff/blob/8be17cd519f250e6ff0fe5833da9b3b96090bb44/config/profile.example.json) outside the repository. Set your name, the workbook link, time zone, voice and priorities. Mark Outlook, mail text, the primary calendar and other unconnected sources as disabled in your instructions. Keep all write options off. Do not include secrets.
4. Paste your non-secret settings and [prompts/direct.txt](https://github.com/JonahO-Dev/jonahos-chief-of-staff/blob/8be17cd519f250e6ff0fe5833da9b3b96090bb44/prompts/direct.txt) into a **direct conversation** with Dot. Ask it to adopt those rules and repeat back the effective limits. Recheck in a new chat. If the account cannot retain them, include them again each session.

```text
Read my Dot Test workbook only. Which commitments are still open? Tell me which tabs you actually read and what you could not verify. Do not change anything.
```

**Check** · The completed test item stays closed. Without Outlook, Dot should identify that coverage gap. Prompt files are plain text for Dot. They never go into Apps Script or Power Automate.

## 4. Add the optional Outlook view

Use an approved Microsoft 365 organizational test mailbox, Power Automate, Office 365 Outlook, Google Drive and Apps Script. Confirm your organization permits the connectors, transfer, storage, retention and assistant processing. This path does not require a direct AI-to-Outlook connector. It still requires authorization. Stop at the workbook if any part is blocked.

1. Follow [Build the Outlook bridge](outlook-setup.md). Keep the workbook open. The **snapshot** and optional **message text** flows are built by hand. Only Calendar Control has an import ZIP.
2. After the first snapshot, check **Sync Health** row 13. Run the import again on the same snapshot. Expect zero additional messages.
3. Give Dot access only to authorized sources. Update the private profile to describe what is actually available. Ask it to read the last snapshot time, count messages and identify one fictional subject. A subject-only import cannot support full-body claims.

**Check** · Match the timestamp, subject and count against your isolated test mailbox. Disclose missing or stale data. Calendar observation alone cannot move an event.

## 5. Schedule the morning briefing

Set up the **scheduled briefing** separately from direct chat. A manual answer does not prove scheduled access.

1. Open [briefings/daily.txt](https://github.com/JonahO-Dev/jonahos-chief-of-staff/blob/8be17cd519f250e6ff0fe5833da9b3b96090bb44/briefings/daily.txt). Combine it with your approved non-secret profile, enabled sources, workbook URL and desired time zone. Explicitly exclude unconfigured modules. A separate [optional prompt builder](https://github.com/JonahO-Dev/jonahos-chief-of-staff/blob/8be17cd519f250e6ff0fe5833da9b3b96090bb44/docs/INSTALL.md#5-connect-the-assistant) is available if you prefer Python.
2. In Dot, edit your current morning task or choose **Scheduled → New task** where supported. You can also ask Dot to schedule the instructions. Choose every day at **9:30 AM America/New_York** or your preferred schedule. Check the displayed next run.
3. Reopen the task. Check the entire prompt is saved. Give it read-only credentials and disable tools that can change records where possible. Instructions alone do not revoke permissions.
4. Compare the first dated briefing’s **Coverage** with what is actually present. Keep other test workers paused during the comparison. Inspect workbook history and the calendar before and after.

**Check** · The briefing reports only accessible sources. No record changes. For direct-only use, skip scheduling and ask for the briefing in chat.

## 6. Optional commitment discovery

1. Complete the full-text test in [the Outlook walkthrough](outlook-setup.md). In the original **Dot Workbook** project choose **+ → Script** and name the file `CommitmentReview`. Paste [commitments/CommitmentReview.gs](https://github.com/JonahO-Dev/jonahos-chief-of-staff/blob/8be17cd519f250e6ff0fe5833da9b3b96090bb44/commitments/CommitmentReview.gs).
2. In `COS_REVIEW_CFG` set `book` to the workbook ID and `folder` to the **Mail Text** folder ID. Save. Select `previewCommitmentReview` → **Run**. Compare indexed, read and unavailable counts with your approved test records.
3. Run `runCommitmentReview`. Inspect **Commitment Inbox**, **Reconciliation** and **Mail Watch** row 4. Repeat once. Only if the results look right, use `installCommitmentReview` for hourly scans. Use `pauseCommitmentReview` to stop.

**Check** · A replay does not duplicate a suggestion. A possible match is a review item. Check the original message before updating an active commitment.

## 7. Prepare Calendar Control in isolation

Skip steps 7–8 if you only need to see a calendar. These steps require the approved **Office 365 Outlook → Send an HTTP request** action. The legacy ZIP has been checked locally. A successful tenant import remains unverified.

1. In Outlook on the web choose **Calendar → Add calendar → Create blank calendar**. Name it `JonahOS Testing`. Keep it private. Choose a future date empty between 15:00 and 18:00 UTC.
2. In [Power Automate](https://make.powerautomate.com/) select the approved test environment. Choose **Create → Instant cloud flow → Manually trigger a flow**. Add the Office 365 Outlook HTTP request action above. Method **GET**, no body. Enter this URI, save, test manually and inspect the response.

```text
https://graph.microsoft.com/v1.0/me/calendars?$select=id,name,canEdit,owner
```

3. Verify the owner, exact unique test calendar name and `canEdit` true. Save that calendar’s ID privately. Do not select the primary calendar.
4. Go to [Apps Script](https://script.google.com/) → **New project**. Name it **Dot Calendar Test**, set Eastern time and paste [calendar-integration/CalendarControl.gs](https://github.com/JonahO-Dev/jonahos-chief-of-staff/blob/8be17cd519f250e6ff0fe5833da9b3b96090bb44/calendar-integration/CalendarControl.gs) into `Code.gs`. This script runs alone. In `DOT3` fill `book` with the workbook ID and `pilotDay` with the empty date in YYYY-MM-DD format. Leave `allowWrites` and `rsvp` false.
5. Save. Run `setupCalendar3` once. From the logged links record the distinct IDs for **CalendarJob.txt** and **CalendarReceipt.txt**. Check both files are private and contain `{"active":false}`. Run `prepareCalendarV2`.

**Check** · **Calendar Requests → N1** says **Chat decision**. No trigger yet. You should have three different IDs for the test calendar, job and receipt.

## 8. Import the one Power Automate ZIP

1. Locate [power-automate/Calendar-Control-v2.zip](https://github.com/JonahO-Dev/jonahos-chief-of-staff/blob/8be17cd519f250e6ff0fe5833da9b3b96090bb44/power-automate/Calendar-Control-v2.zip) in the Dot folder. Keep that inner file zipped. The outer repository ZIP will not import. For a private prefilled ZIP use the [packaging option](https://github.com/JonahO-Dev/jonahos-chief-of-staff/blob/8be17cd519f250e6ff0fe5833da9b3b96090bb44/calendar-integration/README.md#import-the-flow).
2. In [Power Automate](https://make.powerautomate.com/) select the correct test environment. Choose **My flows → Import → Import Package (Legacy) → Upload**. Select the inner ZIP. Choose **Create as new**. Select your approved test connections for Outlook and Drive. Click **Import**. Keep the new flow off until reviewed. If legacy packages are disabled, stop and check with the administrator.
3. Open the imported flow → **Edit**. Replace only the placeholders below. Use the field’s expression editor for `Allowed`. Replace `YOUR_TEST_CALENDAR_ID` with your test ID.

| Action | Private value |
| --- | --- |
| `ReadJob` and `Claim` | Same CalendarJob.txt file ID |
| `ReturnReceipt` | CalendarReceipt.txt file ID |
| `Allowed` | Only JonahOS Testing mapped to its calendar ID |
| `WritesEnabled` and `RsvpEnabled` | Both evaluate to Boolean false |

```text
json('{"JonahOS Testing":"YOUR_TEST_CALENDAR_ID"}')
```

4. Verify a two-minute recurrence, concurrency of one, sequential `EachRequest`, claim before dispatch and no retry on changing operations. Save. Turn on only the isolated test flow.
5. In **Dot Calendar Test** run `installCalendar3` to start the one-minute worker. Run `pilotFindV2` once. Wait for **ReturnReceipt** and the next worker cycle. Inspect **Calendar Requests** and **Calendar Matches**.

**Check** · Expect **FOUND** and zero matches in the chosen window. If occupied, pick another empty date. On an uncertain result stop and investigate. Pause the flow and use `pauseCalendar3` to stop the worker. Leave mutations and replies off. [Separate owner-approved write test](https://github.com/JonahO-Dev/jonahos-chief-of-staff/blob/8be17cd519f250e6ff0fe5833da9b3b96090bb44/calendar-integration/README.md) · [Direct calendar policy for later](https://github.com/JonahO-Dev/jonahos-chief-of-staff/blob/8be17cd519f250e6ff0fe5833da9b3b96090bb44/prompts/calendar.txt)

## 9. Optional strategic workbook pages

1. At [Apps Script](https://script.google.com/) create a separate **Dot Strategy Test** project. Set Eastern time. Add [Dot4.gs](https://github.com/JonahO-Dev/jonahos-chief-of-staff/blob/8be17cd519f250e6ff0fe5833da9b3b96090bb44/apps-script/strategic/dist/Dot4.gs) and [Dot4Schema.gs](https://github.com/JonahO-Dev/jonahos-chief-of-staff/blob/8be17cd519f250e6ff0fe5833da9b3b96090bb44/apps-script/strategic/dist/Dot4Schema.gs) as separate script files in that same project.
2. Under **Project Settings → Script Properties → Add script property** set `DOT4_WORKBOOK_ID` to the ID of **Dot Test**. Save.
3. Run `installDot4`. It creates an hourly trigger. Inspect **Triggers** and run `dot4Status`. Check **Executive Overview** and **System Health**. Disable that project’s timer in **Triggers** if retiring the test.

**Check** · Expect 13 additional tabs, 41 total, 38 checks and an **As of** time. Disconnected sources can be Unknown. This schedule does not create the daily briefing.

## 10. Optional briefing history

1. Confirm the scheduler can read the complete original briefing, including Coverage, and can append and verify a bounded range. If it can only read task status, leave history off.
2. With authorization, create a **different** task for 10:30 AM Eastern. Use [briefings/recorder.txt](https://github.com/JonahO-Dev/jonahos-chief-of-staff/blob/8be17cd519f250e6ff0fe5833da9b3b96090bb44/briefings/recorder.txt), the private workbook URL, Briefing History tab gid, source task reference, first date and briefing cutoff.
3. Check [the recorder rules](https://github.com/JonahO-Dev/jonahos-chief-of-staff/blob/8be17cd519f250e6ff0fe5833da9b3b96090bb44/briefings/README.md). Verify exactly one final coverage key and no duplicate topic keys for that date. Reprocessing the same edition should skip it.

**Check** · A missing original produces an alert and zero new rows. Pause the test tasks when finished. [Operations and rollback](https://github.com/JonahO-Dev/jonahos-chief-of-staff/blob/8be17cd519f250e6ff0fe5833da9b3b96090bb44/docs/OPERATIONS.md) · [Installation reference](https://github.com/JonahO-Dev/jonahos-chief-of-staff/blob/8be17cd519f250e6ff0fe5833da9b3b96090bb44/docs/INSTALL.md)

[Legacy flow import](https://learn.microsoft.com/en-us/power-automate/export-import-flow-non-solution) · [Google Sheets advanced service](https://developers.google.com/apps-script/advanced/sheets)
