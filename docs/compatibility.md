# Compatibility and version inventory

[Overview](../README.md) · [Install](install.md) · [Checks](verification.md)

**Snapshot · 1 January 2027**. Pins identify the exact code checked. A matching package version alone does not establish identical files.

| Component | Checked build | Source and availability | Can run alone? |
| --- | --- | --- | --- |
| JonahOS | 0.1.0-rc.3 | [Public release candidate](release.md) | Documentation, media and verification tools |
| Memory | 0.6.0-rc.1 | [jonahos-shared-ai-memory at ecc8647](https://github.com/JonahO-Dev/jonahos-shared-ai-memory/tree/ecc864792b9eeb901773d56f055dd800221c51a0) | Yes, temporary local D1/KV or a private Worker |
| Dot | 4.0.0-rc.3 | [jonahos-chief-of-staff at afb76c7](https://github.com/JonahO-Dev/jonahos-chief-of-staff/tree/afb76c7178d2679e32619ec131c679c6be299ad7) | Yes, guided chat or workbook. Connected modules need their own services. |
| Capital | 0.6.0-rc.3 | [jonahos-capital at 8bf9397](https://github.com/JonahO-Dev/jonahos-capital/tree/8bf93974139c8ea968b01ef4d3ef5c81da95f529) | Yes, local Worker or offline preview |

Memory’s [v0.6.0-rc.1 release](https://github.com/JonahO-Dev/jonahos-shared-ai-memory/releases/tag/v0.6.0-rc.1) points to [c93573e](https://github.com/JonahO-Dev/jonahos-shared-ai-memory/commit/c93573e76b32c011b409bbd6c6f06655176456ba). The checked main commit is newer and includes changes to the dependency lock. Capital’s checked version comes from the manifest. No Capital release tag was present at review. The three upstream commits and local Dot capture hashes are in [the manifest](../components.json).

## What works together

| Path | Evidence at these pins | Boundary |
| --- | --- | --- |
| Memory ↔ Capital | Locally exercised real Workers with isolated D1 databases, OAuth grants, a CRM task, a retry and a read-back | Requires private binding and independent consent when hosted |
| Dot → Capital | Actual text formatter and parser plus duplicate index handling in a local test | Sheets and Drive services simulated. No mailbox, trigger or hosted ingestion tested. |
| Dot + Memory | Optional retrieval in the assistant instructions | Depends on that assistant’s tools and granted projects. No automatic replication. |
| All three | Two component boundaries checked separately | No single live three-service deployment certified |

### Client access

| Client | Memory sample callback | Dot | Capital via Memory |
| --- | --- | --- | --- |
| ChatGPT | Local callback test | Reference workflow for ChatGPT Dot | Local cross-repository test used this callback profile |
| Claude | Local callback test | Untested | Adapter supports this label. Live grant unverified. |
| Gemini | Local callback test | Untested | Adapter supports this label. Live grant unverified. |

**[Saving and resuming without a mention](memory.md#8-save-and-resume-automatically)** · ChatGPT and Claude can follow project or account instructions with an enabled connector and the appropriate grants. Actions may still need approval. Gemini uses explicit app selection and manual write confirmation here. The automatic workflow does not cover Gemini. Each assistant also needs independent storage access to open a file.

Callback tests simulate client registrations. They do not establish current subscription eligibility, provider approval or automatic tool selection. Follow the [client guide](https://github.com/JonahO-Dev/jonahos-shared-ai-memory/blob/ecc864792b9eeb901773d56f055dd800221c51a0/docs/clients.md) for the account in use.

| Access layer | None | Read | Additional grants |
| --- | --- | --- | --- |
| Memory itself | No connection | 3 tools | 8 total with writes |
| Public Memory CRM adapter | 0 | 5 | 7 total with saves |
| Capital reference connector | 0 | 9 | 13 with saves, 18 including practice |

Memory’s CRM reads are `crm_today`, `crm_questions`, `crm_person`, `crm_find` and `crm_applied`. Saves add `crm_log` and `crm_answer`. Capital’s [test connector](https://github.com/JonahO-Dev/jonahos-capital/blob/8bf93974139c8ea968b01ef4d3ef5c81da95f529/docs/ASSISTANTS.md) is a separate evaluation fixture. Do not deploy it as a replacement for the public Memory adapter. CRM permission never grants calendar actions or message sending.

## Version policy

Each project may ship independently. Compare the exact commit or archive digest, read migration notes, rerun the relevant checks and update [components.json](../components.json) alongside this page. Treat changes to event versions, tool grants, mail keys, date formatting or schema as compatibility changes. Tag only a reviewed umbrella commit when ready.
