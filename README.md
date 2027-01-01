<h1 align="center"><img src="assets/jos.png" alt="" width="42" align="center"> JonahOS</h1>
<p align="center"><strong>A personal operating system for the AI era.</strong></p>

<p align="center">
  <a href="demo/JonahOS-Tour.mp4"><img src="demo/JonahOS-Tour.gif" width="100%" alt="89-second tour. Hand a budget from ChatGPT to Claude, resolve a calendar conflict with Dot, then explore a network in Capital."></a>
</p>

<p align="center">
  <a href="https://github.com/JonahO-Dev/jonahos/raw/refs/heads/main/demo/JonahOS-Tour.mp4"><strong>Full-resolution MP4 · 89 seconds</strong></a> &nbsp; · &nbsp;
  <a href="docs/install.md">Step-by-step setup</a> &nbsp; · &nbsp;
  <a href="docs/gallery.md">Screenshots</a> &nbsp; · &nbsp;
  <a href="docs/architecture.md">Architecture</a> &nbsp; · &nbsp;
  <a href="CHANGELOG.md">Version history</a>
</p>

*The tour uses fictional data. It opens with a simulated handoff, then shows Dot’s guided chat and the local Capital app.*

Keep a project moving between assistants, find commitments buried in your inbox, and remember who helped you along the way.

Start with the problem you have. Each component works on its own. This repository connects the guides, examples and compatibility checks. The applications live in their own repositories.

| [01 · Memory](https://github.com/JonahO-Dev/jonahos-shared-ai-memory) | [02 · Dot](https://github.com/JonahO-Dev/jonahos-chief-of-staff) | [03 · Capital](https://github.com/JonahO-Dev/jonahos-capital) |
| --- | --- | --- |
| [![A read-only MCP client retrieves a field guide](assets/memory/05-reader.png)](assets/memory/05-reader.png) | [![Dot calls out a scheduling conflict and suggests a later time](assets/dot/chat-conflict.png)](assets/dot/chat-conflict.png) | [![Applications grouped by stage](assets/capital/pipeline.png)](assets/capital/pipeline.png) |
| **Where did I leave off?** Resume a project with its goal, decisions and next step. | **What needs attention?** Review a promise, a decision and a calendar conflict together. | **Who should I follow up with?** Connect applications to conversations and introductions. |
| MCP · Workers · D1 · KV | Dot · Sheets · Apps Script · Power Automate | JavaScript · Workers · D1 |
| [0.6.0-rc.1 · source](https://github.com/JonahO-Dev/jonahos-shared-ai-memory/tree/ecc864792b9eeb901773d56f055dd800221c51a0) | [4.0.0-rc.3 · source](https://github.com/JonahO-Dev/jonahos-chief-of-staff/tree/afb76c7178d2679e32619ec131c679c6be299ad7) | [0.6.0-rc.3 · source](https://github.com/JonahO-Dev/jonahos-capital/tree/8bf93974139c8ea968b01ef4d3ef5c81da95f529) |

*Actual local screens with fictional records. Dot is the assistant in JonahOS Chief of Staff. Its offline demo simulates provider responses. [View desktop and mobile captures](docs/gallery.md).*

## Start here

| Goal | Your first step |
| --- | --- |
| [Try Dot in one minute](docs/dot.md) | Extract Chief of Staff and open `demo/chat.html`. Ask what meetings you have today. |
| [Install Memory](docs/memory.md) | Test a handoff locally. Deploy your own Worker when you want to connect assistants. |
| [Resume without mentioning JonahOS](docs/memory.md#8-save-and-resume-automatically) | Paste the instructions in ChatGPT and Claude, then test in a fresh chat. |
| [Set up Capital](docs/capital.md) | Try a contact edit and undo it. Add a private website or Sheet later. |
| [Connect everything](docs/install.md) | Get the ZIPs and follow the file map. Only the calendar package goes into Power Automate. |

## Try a handoff

With Git and Node.js 24, run this in an empty directory. No cloud account or model key is needed.

```sh
git clone https://github.com/JonahO-Dev/jonahos-shared-ai-memory.git
cd jonahos-shared-ai-memory
git checkout --detach ecc864792b9eeb901773d56f055dd800221c51a0
npm ci
npm run handoff
```

Look for **Check keyboard navigation**. Three local test clients pass a project between them through the Worker. To see the interface, run `npm run demo` and open the console and reader URLs printed in your terminal.

[Try Capital locally](docs/install.md#capital) · [Explore Dot](docs/dot.md) · [Connect the system](docs/install.md#combined-setup) · [Check versions](docs/compatibility.md)

## Three workflows

### Memory · Pick up the next task

In the [tour](demo/JonahOS-Tour.mp4), ChatGPT saves a $5,000 budget, a decision to keep entry free and a link to the spreadsheet. You hit a usage limit and switch to Claude. “Pick up the hackathon budget” is enough to resume. Claude adds the planned buffer to the same file and calculates the number of sponsors.

The chats illustrate a workflow with shared storage. [Set up automatic saves and retrieval](docs/memory.md#8-save-and-resume-automatically) in ChatGPT and Claude, or [run the local handoff check](docs/verification.md#replay-the-budget-handoff).

Use Memory on its own for project notes or grant a connected client separate access to Capital. Store a file reference once and give each assistant its own file access. Saving the link never grants permission to open it. [Install Memory](docs/install.md#memory) · [Client setup](https://github.com/JonahO-Dev/jonahos-shared-ai-memory/blob/ecc864792b9eeb901773d56f055dd800221c51a0/docs/clients.md) · [Try a checkpoint](examples/checkpoint.json)

### Dot · Run your day in chat

**Turn ChatGPT Dot into a personal Chief of Staff.** Ask what you promised, catch a deadline in a studio visit email and resolve a calendar conflict without leaving the conversation. Dot proposes a change, waits for confirmation in the demo and checks the saved time.

<p align="center">
  <img src="assets/dot/chat-brief.png" alt="Dot reports a promise from Sent and gives a morning briefing" width="46%">
  <img src="assets/dot/chat-move.png" alt="Alex agrees to move the review and Dot verifies 3:30 PM" width="46%">
</p>

*Guided offline chat with fictional mail and a simulated calendar. The optional dashboard lets you inspect the records behind the answers.*

For school and enterprise accounts, an approved Power Automate bridge can bring Outlook into Dot without a direct AI-to-Outlook connector. The organization must permit all transfers and assistant processing. Calendar writes are separate and disabled by default.

[Try Dot](docs/dot.md) · [Set up Outlook](docs/outlook-setup.md) · [Chief of Staff source](https://github.com/JonahO-Dev/jonahos-chief-of-staff)

### Capital · Follow the relationship past the interview

Track recruiting across finance, software engineering, consulting and other fields, or use Capital as a standalone relationship manager. A student tracks two applications at the same organization. An ambiguous message goes to review instead of updating the wrong role. Months later, the student can revisit an introduction, remember a promise and follow up even when no application is open.

[![Capital network view with a map of introductions and an activity panel](assets/capital/map.png)](assets/capital/map.png)

[Install Capital](docs/install.md#capital) · [Explore the recruiting and relationship guide](https://github.com/JonahO-Dev/jonahos-capital/blob/8bf93974139c8ea968b01ef4d3ef5c81da95f529/docs/guide.md) · [See a personal contact](assets/capital/friend.png)

## How the pieces fit

```mermaid
flowchart TD
    A["Authorized assistant"] -->|MCP over HTTPS| M["Memory Worker"]
    M --> N["Notes in D1 · OAuth in KV"]
    M -.->|Optional CRM grant| C["Capital Worker"]
    C --> B["Separate CRM database"]
    O["Approved Outlook sources"] -->|Power Automate| D["Dot workbook and Drive files"]
    D -->|Read-only briefing| F["Dot"]
    F -.->|Optional client access| M
    D -.->|Optional email script| C
```

Dotted paths require separate setup. [Technical architecture](docs/architecture.md) covers data flow, trust boundaries and the reverse calendar path. The [integration check](tools/check-bridge.mjs) tests two boundaries locally without sending mail or writing to a live account.

| Assistant | Memory | Dot | Capital |
| --- | --- | --- | --- |
| ChatGPT | OAuth callback tested locally | Reference assistant | Through an authorized adapter |
| Claude | OAuth callback tested locally | Unverified | Through an authorized adapter |
| Gemini | OAuth callback tested locally | Unverified | Through an authorized adapter |

ChatGPT and Claude can use saved instructions to look up and checkpoint work. The [setup guide](docs/memory.md#8-save-and-resume-automatically) covers project settings, approvals and file permissions. For Gemini, select the app manually and confirm writes. Native connections depend on the provider and workspace. [Compatibility and tested limits](docs/compatibility.md)

## What we measured

| Observation | Scope |
| --- | --- |
| **16 of 18** searches ranked the intended note first | Earlier retrieval check. All 18 included the target in results. |
| **978 of 995** indexed messages had nonempty text | Reference workflow snapshot, 31 Dec 2026. The other 17 had empty bodies. |
| **545** contact IDs and **291** application records | Single-owner synced inventory, including planned opportunities. |
| **7.56 ms** median Memory project lookup · **15.82 ms** median Capital load | Separate local benchmarks on fictional data. |

[Evidence, sample sizes and time estimates](docs/evidence.md) · [Reproduce the tests](docs/verification.md)

## Demonstrations

[Watch the tour](demo/JonahOS-Tour.mp4) · [Read the narration](demo/storyboard.md) · [Open all 21 screenshots](docs/gallery.md)

The 89-second tour opens with a simulated ChatGPT → Claude handoff. Dot’s guided chat starts at 00:22 and Capital’s local recording at 01:03. All examples use fictional records.

## Privacy and release status

Use fictional records first. Each hosted component needs its own credentials. Keep calendar writes off during setup. Use the Outlook bridge only when the organization permits every transfer and destination. Read the [security notes](SECURITY.md) for permissions, development tools and recovery steps.

**Umbrella 0.1.0-rc.3** · [Release notes](docs/release.md) · [Changelog](CHANGELOG.md) · [Roadmap](ROADMAP.md) · [Contributing](CONTRIBUTING.md)

## Author and acknowledgments

Built by [Jonah Ohiri](https://github.com/JonahO-Dev). Thanks to the maintainers of the Model Context Protocol SDK, Cloudflare Workers tooling and Playwright. [MIT License](LICENSE) · [Component licenses and asset credits](NOTICE.md).
