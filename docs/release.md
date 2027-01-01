# JonahOS 0.1.0-rc.3

**Public release candidate · 1 January 2027** · [Overview](../README.md) · [Versions](compatibility.md)

The [89-second tour](../demo/JonahOS-Tour.mp4) opens with a simulated handoff from ChatGPT to Claude. A saved admission policy and an existing spreadsheet travel together. The [automatic setup guide](memory.md#8-save-and-resume-automatically) covers both assistants and a manual path for Gemini. A [local check](verification.md#replay-the-budget-handoff) tests the Memory calls with a temporary file. It brings the three projects together through [guided installation](install.md), [working examples](../examples/checkpoint.json), [data-flow diagrams](architecture.md), a [narration script](../demo/storyboard.md) and a [local interoperability test](verification.md).

The component applications retain separate releases and stores. This package makes no schema changes and starts no services on download. To roll back the guide, return to the previous reviewed checkout. For application data, use the owning component’s backup and migration process.

**Review limits.** All three applications have public source pins. The [installation guides](install.md) link directly to the updated source ZIPs. See [version history](../CHANGELOG.md) for the earlier builds and the development dependency patch. Cloud provisioning, provider-native assistant sessions, tenant import, timer delivery and real calendar mutation are outside this verification. Read [security notes](../SECURITY.md) before a connected evaluation. See the [roadmap](../ROADMAP.md) for follow-up work.
