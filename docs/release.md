# JonahOS 0.1.0-rc.2

**Review candidate · 31 December 2026** · [Overview](../README.md) · [Versions](compatibility.md)

This revision leads with the Dot chat add-on, includes an 86-second walkthrough and adds step-by-step guides for accounts, storage, permissions and optional flows. It brings the three projects together through [guided installation](install.md), [working examples](../examples/checkpoint.json), [data-flow diagrams](architecture.md), a [screen recording](../demo/JonahOS-Tour.mp4) and a [local interoperability test](verification.md).

The component applications retain separate releases and stores. This package makes no schema changes and starts no services on download. To roll back the guide, return to the previous reviewed checkout. For application data, use the owning component’s backup and migration process.

**Review limits.** All three applications have public source pins. The three revised component guides are local documentation changes until separately published. Cloud provisioning, provider-native assistant sessions, tenant import, timer delivery and real calendar mutation are outside this verification. Read [security findings](../SECURITY.md) before a connected evaluation. See the [roadmap](../ROADMAP.md) for follow-up work.
