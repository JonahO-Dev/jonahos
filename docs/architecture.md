# Three stores, explicit connections

[Overview](../README.md) · [Supported combinations](compatibility.md) · [Permission checklist](../SECURITY.md)

A project decision, an email and an application have different owners and retention rules. Memory owns the checkpoint. Dot organizes evidence in a workbook and private files. Capital owns the contact or application record. The umbrella keeps documentation, screenshots and tests. It hosts no service, collects no telemetry and has no shared credential.

## Memory · Two ways into one event log

```mermaid
sequenceDiagram
    participant A as "MCP client"
    participant W as "Memory Worker"
    participant K as "OAuth KV"
    participant D as "Memory D1"
    A->>W: Register and request consent
    W->>K: Store OAuth state
    A->>W: Exchange code with PKCE
    A->>W: POST /mcp with a scoped token
    W->>K: Resolve grant
    W->>D: Read latest project revision
    D-->>W: Version 1
    W-->>A: Return checkpoint
    A->>W: Save against version 1
    W->>D: Append only if version 1 is still current
    D-->>W: Version 2 or conflict
    W-->>A: Result for review
```

The browser console uses the owner path at `/desk`. The MCP route uses Streamable HTTP, JSON-RPC and scoped OAuth grants. An owner selects projects and separately enables saving. The Worker handles tool calls without running its own language model. An assistant provider still receives the content returned to its client.

D1 keeps versioned `events` and a `latest` view. The conditional insert prevents a stale editor from silently overwriting a newer revision. Archive hides a record from active search. Restore appends a revision. Neither erases history. KV holds authorization state. A file record contains a reference. The recipient must have separate access to the file.

Search ranks tokens against a bounded set of recent accessible rows. A rare term can outperform a vague phrase. For a consequential decision, retrieve the exact project and key, inspect the version and open the original source. [Protocol and limits](https://github.com/JonahO-Dev/jonahos-shared-ai-memory/blob/ac769813290127ffa375f6912a07d05256ddbc73/docs/architecture.md).

## Dot · Conversation first

The [guided chat](dot.md) reads fictional local records in a browser. It demonstrates the interaction before a user grants access. The connected setup uses a private assistant profile, a direct conversation and separate scheduled instructions. It does not turn the offline demo into a hosted chat service. The workbook and dashboard support inspection of the evidence.

## Dot · Observation and action travel separately

```mermaid
flowchart TD
    O["Outlook folders and calendars"] --> S["Approved Power Automate snapshot"]
    S --> R["Restricted Drive relay"]
    R --> I["Apps Script validation"]
    I --> W["Sheets index and calendar"]
    I -.-> Q["Optional body queue and text archive"]
    Q --> E["Evidence and commitment review"]
    W --> E
    E --> B["Read-only daily briefing"]
    W --> B
    Q -.-> X["Optional Capital mail script"]
    W -.-> X
```

The snapshot uses a time window and stable identities to limit duplicate imports. Body collection is a separate opt-in path. A mailbox can have no queued work and still have missing text. Compare distinct keys, readable counts and freshness. Discovery proposes a commitment. An authorized action records the decision. Append-only history preserves the evidence for review.

```mermaid
flowchart TD
    U["Direct request"] --> A{"Scope allowed?"}
    A -->|No| H["Stop for review"]
    A -->|Sensitive| C{"Owner confirms exact draft?"}
    C -->|No| H
    A -->|Eligible| Q["Queue authorized request"]
    C -->|Yes| Q
    Q --> F["Relay and flow preflight"]
    F --> T["Pinned test calendar"]
    T --> V{"Receipt matches item and fields?"}
    V -->|Yes| D["Record verified result"]
    V -->|Unclear| H
```

Only a separate direct workflow can request calendar mutations. The serial flow checks identity, expiry and eligibility. A receipt is matched to the request. An incomplete observation remains uncertain. An absence is limited to the checked window. The briefing and optional bounded history recorder do not command this queue.

## Capital · One set of rules for several inputs

```mermaid
flowchart TD
    A["Browser"] -->|Owner session| C["Capital Worker"]
    B["Memory Worker"] -.->|Private RPC| C
    S["Dedicated CRM Sheet"] <-->|Optional sync| C
    E["Mail Apps Script"] -.->|Subject and selected evidence| C
    C --> R{"Unambiguous and allowed?"}
    R -->|Yes| D["CRM D1 · records and change history"]
    R -->|Needs review| Q["Questions"]
    Q --> A
    S -.-> K["Private Drive backup"]
```

The website uses a signed session cookie. The CRM Worker owns schema 5, validation, history and undo. People, applications, conversations and interview preparation stay distinct. Sync is asynchronous, so a sheet can lag the application. A backup must be verified independently. Selected mail excerpts can update eligible records even though the exporter only reads its sources.

**Optional RPC.** The Memory Worker invokes `CrmService.call(method, args, client)` over a private service binding. It passes a callback-derived client label and the method without the `crm_` prefix. Capital validates the operation. Results return to the assistant without automatically becoming Memory notes. The adapter does not replicate the CRM database.

**Optional email feed.** The reader uses named columns from `Email Index` and matches a mail key to text in a dated `MailText` file. It is sensitive to the date format, key shape, folder permissions and time zone. The [bridge test](../tools/check-bridge.mjs) checks one duplicate-index case and the text delimiters with mock services. It does not exercise live delivery.

## Design choices

| Decision | Benefit | Cost |
| --- | --- | --- |
| Separate storage | A user can run just one component and grant narrower access. | Independent backups, configuration and migrations. |
| Versioned writes | Conflicts are visible and earlier values can be reviewed. | Older sensitive content remains until separately handled. |
| Scheduled import | A managed account may already support the required actions. | Staleness, quota limits and additional data copies. |
| Small MCP adapter | A CRM grant can be revoked separately from project memory. | Fewer tools than Capital’s dedicated test connector. |
| Separate release cycles | One module can ship without bundling the others. | Compatibility must be retested whenever an interface changes. |
