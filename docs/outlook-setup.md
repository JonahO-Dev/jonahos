# Build the Outlook bridge

[All setup paths](install.md) · [Source](https://github.com/JonahO-Dev/jonahos-chief-of-staff/tree/afb76c7178d2679e32619ec131c679c6be299ad7) · [Checks](verification.md)

Use this after the blank workbook passes its audit. The **snapshot** copies selected metadata and events. **Message text** is optional and creates additional private copies. Each is a scheduled cloud flow built by hand. Neither uses the Calendar Control ZIP.

Use a dedicated test mailbox, a private test calendar and approved Google Drive storage. Put only fictional items in the test folders. If Microsoft or Google policy blocks a connector, stop. Avoid real data in run history. Use secure inputs and outputs where available.

## 1. Prepare the Drive destination

1. From **Dot Test → Extensions → Apps Script**, reopen **Dot Workbook**. Use **+ → Script** twice, naming the files `Setup` and `OutlookBridge`. Paste [Setup.gs](https://github.com/JonahO-Dev/jonahos-chief-of-staff/blob/afb76c7178d2679e32619ec131c679c6be299ad7/email-integration/Setup.gs) and [OutlookBridge.gs](https://github.com/JonahO-Dev/jonahos-chief-of-staff/blob/afb76c7178d2679e32619ec131c679c6be299ad7/email-integration/OutlookBridge.gs) separately. Keep Base in this project.
2. Click **Services → + → Google Sheets API → v4 → Add**. For a standard Cloud project also enable the Sheets API in its Cloud console. Save. Select `makeMailRelay` → **Run** once and review the requested access.
3. Copy the six values from **Execution log** to a private note. Verify the new Drive folder is restricted. In `OutlookBridge.gs` put the spreadsheet ID inside the quotes for `BOOK` and the logged staging file ID inside the quotes for `FILE`. Save.

| Logged name | Resource | Where it goes |
| --- | --- | --- |
| `FILE` | JonahOS_Outlook_Current.txt | Script `FILE` and the snapshot flow’s Update file action |
| `root` | Chief of Staff - Private mail relay | Optional `BODY_OS.root` |
| `queue` | BodyQueue.txt | Optional `BODY_OS.queue` and ReadQueue |
| `incoming` | Incoming folder | Optional `BODY_OS.incoming` and Create file destination |
| `archive` | Archive folder | Optional `BODY_OS.archive` |
| `text` | Mail Text folder | Optional `BODY_OS.text`, commitment discovery and Capital mail |

**Check** · Open the staging file in Drive. Its mode should be `WAITING`. If the relay already exists, inspect the existing folder. Do not create a second one.

## 2. Create the snapshot flow

1. Open [Power Automate](https://make.powerautomate.com/) and select the authorized test environment. Under **Connections** verify **Office 365 Outlook** and **Google Drive** use the intended accounts. Choose **Create → Scheduled cloud flow**, name it **Dot Snapshot Test**, pick a future start time and repeat every **1 hour**.
2. Select **Recurrence → Settings → Concurrency control**. Set degree to `1`. Use **+ → Add an action** for each card. Rename each card exactly before adding the next. In **fx** paste the expression without backticks or a leading @. Keys in the left column are plain text.
3. Add **Data Operation → Compose**, rename it `Stamp` and use `utcNow()`. Add another Compose called `MailLimit` with the numeric expression `100`.
4. Add **Office 365 Outlook → Get emails (V3)** named `InboxRead`. Choose **Inbox**, **Fetch Only Unread Messages → No**, **Include Attachments → No** and **Top → fx → outputs('MailLimit')**. Leave other filters empty.
5. Add **Data Operation → Select** named `InboxRows`. Set **From** to `body('InboxRead')?['value']`. Copy the six pairs below into **Map**. Use the given subject filter. It reduces exposure but cannot catch every sensitive subject.

**id**

```text
item()?['id']
```

**mid**

```text
coalesce(item()?['internetMessageId'],'')
```

**at**

```text
item()?['receivedDateTime']
```

**subject**

```text
if(or(contains(toLower(coalesce(item()?['subject'],'')),'security code'),contains(toLower(coalesce(item()?['subject'],'')),'verification code'),contains(toLower(coalesce(item()?['subject'],'')),'password reset'),contains(toLower(coalesce(item()?['subject'],'')),'passcode'),contains(toLower(coalesce(item()?['subject'],'')),'login code'),contains(toLower(coalesce(item()?['subject'],'')),'one-time'),contains(toLower(coalesce(item()?['subject'],'')),'authentication code'),contains(toLower(coalesce(item()?['subject'],'')),'sign-in code'),contains(toLower(coalesce(item()?['subject'],'')),'jonahos bridge'),contains(toLower(coalesce(item()?['subject'],'')),'jonahos test')),'[excluded]',coalesce(item()?['subject'],''))
```

**domain**

```text
if(contains(coalesce(item()?['from'],''),'@'),last(split(item()?['from'],'@')),'')
```

**read**

```text
item()?['isRead']
```

6. Repeat the last two cards for **Sent Items**, naming them `SentRead` and `SentRows`. Change **From** to `body('SentRead')?['value']`. Reuse the same six mappings.
7. For this starter path, leave the extra inbound folder disabled. Add **Compose** named `InboundRead` with `json('{"value":[]}')`, then **Select** named `InboundRows`. Set **From** to `outputs('InboundRead')?['value']` and use the same six mappings.

**Check** · You should have eight actions after Recurrence. This setup uses Compose for the empty third folder. To use a real approved inbound folder later, change both that pair and the snapshot expression together using [the full recipe](https://github.com/JonahO-Dev/jonahos-chief-of-staff/blob/afb76c7178d2679e32619ec131c679c6be299ad7/email-integration/README.md).

## 3. Select one calendar and save the snapshot

1. Create an empty **JonahOS Testing** calendar you own in Outlook. Add **Office 365 Outlook → Get calendars (V2)** as `CalendarList`. In the isolated environment, save and manually test the flow so far. In the run output find the test calendar by name and owner. Copy just its ID. If the ID is ambiguous, stop. Keep the test flow off between trials.
2. Add **Data Operation → Filter array** named `SelectedCalendars`. From `body('CalendarList')?['value']`, keep rows where fx `item()?['id']` equals the exact private test ID. Add **Initialize variable** outside any loop. Name `AllEvents`, type Array, value `json('[]')`.
3. Add **Control → Apply to each** named `ForEachCalendar`. Use `body('SelectedCalendars')`. Leave loop concurrency off. Inside it add **Get calendar view of events (V3)** named `EventRead`. Choose Calendar Id → **Enter custom value** → fx `items('ForEachCalendar')?['id']`. Start `outputs('Stamp')`, end `addDays(outputs('Stamp'),30)`, Top Count `250`.
4. Still inside this loop add **Select** named `CalendarRows`. From `body('EventRead')?['value']`, map these eleven fields. Keep the privacy checks on subject and location.

**id**

```text
item()?['id']
```

**uid**

```text
coalesce(item()?['iCalUId'],item()?['iCalUid'],'')
```

**calendarId**

```text
items('ForEachCalendar')?['id']
```

**calendar**

```text
items('ForEachCalendar')?['name']
```

**start**

```text
item()?['startWithTimeZone']
```

**end**

```text
item()?['endWithTimeZone']
```

**allDay**

```text
item()?['isAllDay']
```

**subject**

```text
if(not(equals(toLower(coalesce(item()?['sensitivity'],'')),'normal')),'Busy',coalesce(item()?['subject'],''))
```

**location**

```text
if(not(equals(toLower(coalesce(item()?['sensitivity'],'')),'normal')),'',coalesce(item()?['location'],''))
```

**response**

```text
toLower(coalesce(item()?['responseType'],'none'))
```

**cancelled**

```text
coalesce(item()?['isCancelled'],false)
```

5. Inside the calendar loop add another sequential **Apply to each** over `body('CalendarRows')`. Inside that second loop choose **Append to array variable** → `AllEvents`, value `item()`.
6. Outside **both** loops add **Compose** named `Snapshot`. Use the following expression for the empty inbound folder. It deliberately reads `outputs('InboundRead')`.

```text
concat('{"schema":"jos1","at":"',outputs('Stamp'),'","limit":',string(outputs('MailLimit')),',"calendarCount":',string(length(body('SelectedCalendars'))),',"inbox":',string(body('InboxRows')),',"inbound":',string(body('InboundRows')),',"sent":',string(body('SentRows')),',"events":',string(variables('AllEvents')),',"moreInbox":',if(empty(coalesce(body('InboxRead')?['@odata.nextLink'],body('InboxRead')?['nextLink'],'')),'false','true'),',"moreInbound":',if(empty(coalesce(outputs('InboundRead')?['@odata.nextLink'],outputs('InboundRead')?['nextLink'],'')),'false','true'),',"moreSent":',if(empty(coalesce(body('SentRead')?['@odata.nextLink'],body('SentRead')?['nextLink'],'')),'false','true'),'}')
```

7. Add **Google Drive → Update file** outside both loops. Select the existing `JonahOS_Outlook_Current.txt` by its `FILE` ID. Enter this expression in **File Content**. Let this action run only on success.

```text
binary(string(outputs('Snapshot')))
```

**Check** · Save → **Test → Manually**. The existing file should contain `jos1`, the UTC time, inbox, sent and inbound arrays, a calendar count of one and a flat events array. If the response is paged or returns 250 events, narrow the test or follow the [capacity notes](https://github.com/JonahO-Dev/jonahos-chief-of-staff/blob/afb76c7178d2679e32619ec131c679c6be299ad7/email-integration/README.md). For sensitive events check the subject reads Busy and location is blank.

## 4. Import into Sheets and check replay

1. In **Dot Workbook**, run `previewSync`. Compare counts with the test mailbox. Verify the Sheet has not changed.
2. Run `syncNow` once. Check **Email Index**, **Calendar** and **Sync Health → B13:C13**. Look for **Imported** and the corresponding timestamp.
3. Run `syncNow` again without changing the staging file. Expect zero new messages. Keep the source tabs in their original order.
4. If repeated sync is approved, turn on the hourly flow and run `installSync` for a 15-minute Apps Script check. To stop both, turn off the flow and run `pauseSync`.

**Check** · A second read does not double the count. You can stop here. Return to [Dot setup](dot.md) for a scheduled briefing. Continue only with permission for full message bodies.

## 5. Optional message text pilot

This step moves message bodies to other storage. Decide retention and permissions for originals, readable copies, file versions and flow history first. Keep both new timers off during testing.

1. In **Dot Workbook**, add [MailBodies.gs](https://github.com/JonahO-Dev/jonahos-chief-of-staff/blob/afb76c7178d2679e32619ec131c679c6be299ad7/email-integration/MailBodies.gs) as a new script. Fill the five empty fields in `BODY_OS` with the matching IDs from step 1. Save and run `prepareThreeBodies` once. Inspect `BodyQueue.txt` for up to three pending fictional items. If the queue is occupied, reconcile it before proceeding.
2. In Power Automate create another **Scheduled cloud flow** named **Dot Text Test**. Choose a future start, repeat every 15 minutes, concurrency 1. Add **Google Drive → Get file content** as `ReadQueue` using the existing `BodyQueue.txt` ID.
3. Add **Compose** named `QueueData` with this expression.

```text
json(base64ToString(body('ReadQueue')?['$content']))
```

If the connector already decoded the body, use this alternative in the same Compose.

```text
json(string(body('ReadQueue')))
```

4. Add a sequential **Apply to each** named `EachMessage` with this input.

```text
if(greater(ticks(outputs('QueueData')?['expires']),ticks(utcNow())),outputs('QueueData')?['items'],json('[]'))
```

5. Inside the loop add **Office 365 Outlook → Get email (V2)** named `ReadMessage`. Set attachments to **No**. Use this Message Id.

```text
items('EachMessage')?['id']
```

6. Still inside the loop add **Google Drive → Create file** in **Incoming**. For **File Name** use the first expression and for **File Content** use the second.

```text
concat(items('EachMessage')?['key'],'.txt')
```

```text
binary(string(setProperty(setProperty(setProperty(setProperty(setProperty(json('{}'),'id',body('ReadMessage')?['id']),'mid',coalesce(body('ReadMessage')?['internetMessageId'],'')),'subject',coalesce(body('ReadMessage')?['subject'],'')),'isHtml',body('ReadMessage')?['isHtml']),'body',body('ReadMessage')?['body'])))
```

7. Save and test once. Stop the flow. Verify one file per test item. If a conflict occurs, inspect it before retrying. In Apps Script run `collectBodies` once with automatic collection off. Compare **Mail Bodies** keys and sizes with the archive. The pilot queue should clear.
8. In **Dot Workbook**, add [MailText.gs](https://github.com/JonahO-Dev/jonahos-chief-of-staff/blob/afb76c7178d2679e32619ec131c679c6be299ad7/email-integration/MailText.gs) separately. Save, run `updateMailText` and inspect the dated files in **Mail Text**. Check readable text against a fictional original. Tables, quoted replies and unusual encodings may need review.

**Check** · Match the actual message keys to text and confirm the pilot queue is empty. Zero pending alone does not prove coverage.

## 6. Optional recurring retrieval

1. Only after approval run `installBodyQueue` and `installMailText`. Turn on the tested text flow. The queue checks every 10 minutes. Conversion and Power Automate each run every 15 minutes. The public template’s default batch is 20.
2. Compare distinct indexed keys, body keys, readable content and timestamps. Do not run `collectBodies` during automatic processing.
3. To stop, disable the text flow first. Check outstanding work. Then run `pauseBodyQueue`, which clears the transfer queue, and `pauseMailText`. Review storage and retention separately.

**Check** · Use the **Mail Text** folder ID for readers. Never supply the archive or incoming folder instead. [Return to Dot setup](dot.md) · [Expression source](https://github.com/JonahO-Dev/jonahos-chief-of-staff/blob/afb76c7178d2679e32619ec131c679c6be299ad7/power-automate/EXPRESSIONS.md) · [Microsoft scheduling](https://learn.microsoft.com/en-us/power-automate/run-scheduled-tasks)
