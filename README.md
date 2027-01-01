<p align="center">
  <img src="assets/hero.png" width="100%" alt="JonahOS — A personal operating system for the AI era. Dot’s daily overview and Capital on mobile.">
</p>

<p align="center">
  <a href="demo/JonahOS-Tour.mp4"><strong>Watch the 75-second tour</strong></a> &nbsp; · &nbsp;
  <a href="docs/gallery.md">Screenshots</a> &nbsp; · &nbsp;
  <a href="docs/install.md">Install</a> &nbsp; · &nbsp;
  <a href="docs/architecture.md">Architecture</a> &nbsp; · &nbsp;
  <a href="docs/evidence.md">Results</a>
</p>

# JonahOS

**A personal operating system for the AI era.** Keep a project moving between assistants, find commitments buried in your inbox, and remember who helped you along the way.

Start with the problem you have. Each component works on its own. This repository connects the guides, examples and compatibility checks. The applications live in their own repositories.

| [01 · Memory](https://github.com/JonahO-Dev/jonahos-shared-ai-memory) | [02 · Dot](docs/dot.md) | [03 · Capital](https://github.com/JonahO-Dev/jonahos-capital) |
| --- | --- | --- |
| [![A read-only MCP client retrieves a field guide](assets/memory/05-reader.png)](assets/memory/05-reader.png) | [![A briefing prioritizes a print deadline](assets/dot/01-briefing.png)](assets/dot/01-briefing.png) | [![Applications grouped by stage](assets/capital/pipeline.png)](assets/capital/pipeline.png) |
| **Where did I leave off?** Resume a project with its goal, decisions and next step. | **What needs attention?** Review a promise, a decision and a calendar conflict together. | **Who should I follow up with?** Connect applications to conversations and introductions. |
| MCP · Workers · D1 · KV | Sheets · Apps Script · Power Automate | JavaScript · Workers · D1 |
| [0.6.0-rc.1 · source](https://github.com/JonahO-Dev/jonahos-shared-ai-memory/tree/ac769813290127ffa375f6912a07d05256ddbc73) | [4.0.0-rc.2 · review build](docs/dot.md) | [0.6.0-rc.3 · source](https://github.com/JonahO-Dev/jonahos-capital/tree/fb3eba1bb811c1b386537aad3687c6db90825106) |

*Actual local screens with fictional records. Dot is the assistant in JonahOS Chief of Staff. Its offline demo simulates provider responses. [View desktop and mobile captures](docs/gallery.md).*

## Try a handoff

With Git and Node.js 24, run this in an empty directory. No cloud account or model key is needed.

```sh
git clone https://github.com/JonahO-Dev/jonahos-shared-ai-memory.git
cd jonahos-shared-ai-memory
git checkout --detach ac769813290127ffa375f6912a07d05256ddbc73
npm ci
npm run handoff
```

Look for **Check keyboard navigation**. Three local test clients pass a project between them through the Worker. To see the interface, run `npm run demo` and open the console and reader URLs printed in your terminal.

[Try Capital locally](docs/install.md#capital) · [Explore Dot](docs/dot.md) · [Connect the system](docs/install.md#combined-setup) · [Check versions](docs/compatibility.md)

## Three workflows

### Memory · Pick up the next task

A field guide needs to work on a ferry with no signal. One assistant records the offline requirement. Another reports that search passed. A third can see the original decision and the remaining keyboard test. If two clients edit the same version, the later stale save is refused.

Use Memory on its own for project notes or grant a connected client separate access to Capital. Store a file reference once and give each assistant its own file access. Saving the link never grants permission to open it. [Install Memory](docs/install.md#memory) · [Client setup](https://github.com/JonahO-Dev/jonahos-shared-ai-memory/blob/ac769813290127ffa375f6912a07d05256ddbc73/docs/clients.md) · [Try a checkpoint](examples/checkpoint.json)

### Dot · Protect the hour you need

**Bring Outlook into a briefing without a direct assistant-to-Outlook connector.** Where an organization permits it, Power Automate can relay selected Outlook data through private Google storage. Dot can then read the workbook. The workbook also works without a mailbox.

A project lead sees a deadline and an overlapping portfolio review. The morning briefing only reads. A separate calendar workflow can move an eligible appointment and check what Outlook actually saved. [Permissions and setup](docs/dot.md)

### Capital · Follow the relationship past the interview

Track recruiting across finance, software engineering, consulting and other fields, or use Capital as a standalone relationship manager. A student tracks two applications at the same organization. An ambiguous message goes to review instead of updating the wrong role. Months later, the student can revisit an introduction, remember a promise and follow up even when no application is open.

[![Capital network view with a map of introductions and an activity panel](assets/capital/map.png)](assets/capital/map.png)

[Install Capital](docs/install.md#capital) · [Explore the recruiting and relationship guide](https://github.com/JonahO-Dev/jonahos-capital/blob/fb3eba1bb811c1b386537aad3687c6db90825106/docs/guide.md) · [See a personal contact](assets/capital/friend.png)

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

Native connections depend on the provider and workspace. [Compatibility and tested limits](docs/compatibility.md)

## What we measured

| Observation | Scope |
| --- | --- |
| **16 of 18** searches ranked the intended note first | Earlier retrieval check. All 18 included the target in results. |
| **978 of 995** indexed messages had nonempty text | Reference workflow snapshot, 31 Dec 2026. The other 17 had empty bodies. |
| **545** contact IDs and **291** application records | Single-owner synced inventory, including planned opportunities. |
| **7.56 ms** median Memory project lookup · **15.82 ms** median Capital load | Separate local benchmarks on fictional data. |

[Evidence, sample sizes and time estimates](docs/evidence.md) · [Reproduce the tests](docs/verification.md)

## Demonstrations

[Watch the screen recording](demo/JonahOS-Tour.mp4) · [Read the narration](demo/storyboard.md) · [Open all 16 screenshots](docs/gallery.md)

The 75-second tour starts with a project handoff, moves to a briefing at 00:19 and opens the recruiting pipeline at 00:49. Each scene runs locally with fictional records.

## Privacy and release status

Use fictional records first. Each hosted component needs its own credentials. Keep calendar writes off during setup. Use the Outlook bridge only when the organization permits every transfer and destination. Read the [security notes](SECURITY.md) before connecting accounts, including current development dependency findings.

**Umbrella 0.1.0-rc.1** · [Release notes](docs/release.md) · [Changelog](CHANGELOG.md) · [Roadmap](ROADMAP.md) · [Contributing](CONTRIBUTING.md)

## Author and acknowledgments

Built by [Jonah Ohiri](https://github.com/JonahO-Dev). Thanks to the maintainers of the Model Context Protocol SDK, Cloudflare Workers tooling and Playwright. [Component licenses and asset credits](NOTICE.md).
