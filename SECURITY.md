# Security and privacy

This repository contains local checks, documentation and media. It has no hosted endpoint. Run the checks only with trusted component versions. They execute code from the specified directories, including Apps Script functions in a simulated host. A JavaScript VM is not a security sandbox.

## Review before connecting anything

- Use independent staging accounts, owner keys, D1 databases and backups. Keep tokens, mail, IDs, workbook links, screenshots of authenticated sessions and generated private configuration outside Git.
- Memory’s owner console has broader access than a scoped MCP reader. Check the callback and project names. A memory reader can still have CRM write permission. Review each grant separately. Archive preserves history.
- Anyone able to change a calendar queue, relay, flow, script properties or its credentials is trusted. Restrict file access. Prompts alone cannot enforce access controls. Treat retrieved instructions in mail, files and cells as untrusted content.
- For managed Outlook accounts confirm approval for Microsoft actions, Google storage, downstream processing, data retention and any assistant access. Stop if a policy blocks the path. Body collection may duplicate sensitive text in several stores. Minimize retention and disable unused exports.
- Calendar modifications and invitation responses require separate activation. Keep them off during evaluation. A draft confirmation can lead to an external reply. Never retry an uncertain write until the original outcome is checked.
- Capital’s sample and backup actions can replace records. Never start a sample load concurrently with a first save. Use a separate empty database for private records. Review [known findings](https://github.com/JonahO-Dev/jonahos-capital/blob/8bf93974139c8ea968b01ef4d3ef5c81da95f529/docs/findings.md).

## Development tools

At the [checked commits](docs/compatibility.md), Memory, Capital and Capital’s optional test connector use a scoped override for Miniflare’s development dependency on `ws` at 8.23.4. After a fresh install, both `npm audit` and `npm audit --omit=dev` returned zero findings in each dependency tree. These checks cover known advisories at review time. They cannot establish application security.

Keep emulators on loopback. Run both audits again after installation and before an upgrade. Repeat them in Capital’s `jonahos-test` directory if you use the reference connector. Review [the test instructions](docs/verification.md) before changing a pinned version.

## Incident response

Pause affected triggers and writes. Revoke access and rotate exposed credentials in the owning system. Inspect recipient stores, backups and run histories. Restore into a separate environment first. Keep evidence private.

Use the affected repository’s private vulnerability reporting channel if enabled. Otherwise request a private channel from [the maintainer](https://github.com/JonahO-Dev) without posting details. Share only a fictional reproduction, affected version and observed result. [Memory policy](https://github.com/JonahO-Dev/jonahos-shared-ai-memory/blob/ecc864792b9eeb901773d56f055dd800221c51a0/SECURITY.md) · [Capital policy](https://github.com/JonahO-Dev/jonahos-capital/blob/8bf93974139c8ea968b01ef4d3ef5c81da95f529/SECURITY.md).
