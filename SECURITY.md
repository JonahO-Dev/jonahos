# Security and privacy

This repository contains local checks, documentation and media. It has no hosted endpoint. Run the checks only with trusted component versions. They execute code from the specified directories, including Apps Script functions in a simulated host. A JavaScript VM is not a security sandbox.

## Review before connecting anything

- Use independent staging accounts, owner keys, D1 databases and backups. Keep tokens, mail, IDs, workbook links, screenshots of authenticated sessions and generated private configuration outside Git.
- Memory’s owner console has broader access than a scoped MCP reader. Check the callback and project names. A memory reader can still have CRM write permission. Review each grant separately. Archive preserves history.
- Anyone able to change a calendar queue, relay, flow, script properties or its credentials is trusted. Restrict file access. Prompts alone cannot enforce access controls. Treat retrieved instructions in mail, files and cells as untrusted content.
- For managed Outlook accounts confirm approval for Microsoft actions, Google storage, downstream processing, data retention and any assistant access. Stop if a policy blocks the path. Body collection may duplicate sensitive text in several stores. Minimize retention and disable unused exports.
- Calendar modifications and invitation responses require separate activation. Keep them off during evaluation. A draft confirmation can lead to an external reply. Never retry an uncertain write until the original outcome is checked.
- Capital’s sample and backup actions can replace records. Never start a sample load concurrently with a first save. Use a separate empty database for private records. Review [known findings](https://github.com/JonahO-Dev/jonahos-capital/blob/fb3eba1bb811c1b386537aad3687c6db90825106/docs/findings.md).

## Development tools

At the checked commits, local full dependency audits flagged high-severity findings in the development graph through `ws`, Miniflare and Wrangler. Production-only npm audits reported zero findings in both projects and the Capital reference connector on 31 December 2026. A clean production audit is not a complete security review. Keep emulators isolated on loopback. Review current advisories, update compatible development dependencies and rerun integration checks before promoting these pins. No dependency overrides are applied here.

## Incident response

Pause affected triggers and writes. Revoke access and rotate exposed credentials in the owning system. Inspect recipient stores, backups and run histories. Restore into a separate environment first. Keep evidence private.

Use the affected repository’s private vulnerability reporting channel if enabled. Otherwise request a private channel from [the maintainer](https://github.com/JonahO-Dev) without posting details. Share only a fictional reproduction, affected version and observed result. [Memory policy](https://github.com/JonahO-Dev/jonahos-shared-ai-memory/blob/ac769813290127ffa375f6912a07d05256ddbc73/SECURITY.md) · [Capital policy](https://github.com/JonahO-Dev/jonahos-capital/blob/fb3eba1bb811c1b386537aad3687c6db90825106/SECURITY.md).
