# Changelog

## 1 January 2027 · Public preview

- Published JonahOS 0.1.0-rc.3 with an inline 89-second walkthrough, a [full-resolution MP4](demo/JonahOS-Tour.mp4) and the [MIT license](LICENSE).
- Linked the [step-by-step guides and ZIPs](docs/install.md) for the three applications. Refreshed the [compatibility inventory](docs/compatibility.md) after the development dependency updates in Memory and Capital.
- Preserved the three original review builds below. Use the current installation guide for updated dependencies.

### Component history

[Memory](https://github.com/JonahO-Dev/jonahos-shared-ai-memory/blob/ecc864792b9eeb901773d56f055dd800221c51a0/CHANGELOG.md) · [Dot](https://github.com/JonahO-Dev/jonahos-chief-of-staff/blob/afb76c7178d2679e32619ec131c679c6be299ad7/CHANGELOG.md) · [Capital](https://github.com/JonahO-Dev/jonahos-capital/blob/8bf93974139c8ea968b01ef4d3ef5c81da95f529/CHANGELOG.md)

## 31 December 2026 · Review builds

### 0.1.0-rc.3

[Browse this build](https://github.com/JonahO-Dev/jonahos/tree/d6813fa9f014eb6b8c6ebcb9b5b4542f5efb8e7a) · [Download ZIP](https://github.com/JonahO-Dev/jonahos/archive/d6813fa9f014eb6b8c6ebcb9b5b4542f5efb8e7a.zip)

- Opened the 89-second tour with a budget moving between two assistants after a usage limit. Kept the Dot and Capital footage intact.
- Added [automatic handoff instructions](docs/memory.md#8-save-and-resume-automatically), a fresh-chat trial, a shared file check and a manual path for Gemini.
- Added a [local budget test](tools/check-handoff.mjs) using the existing Memory implementation.

### 0.1.0-rc.2

[Browse this build](https://github.com/JonahO-Dev/jonahos/tree/8f4ed4ad021f0874eaae7e0816059eb7e10bca6c) · [Download ZIP](https://github.com/JonahO-Dev/jonahos/archive/8f4ed4ad021f0874eaae7e0816059eb7e10bca6c.zip)

- Updated Dot to Chief of Staff 4.0.0-rc.3. Added five conversation captures, refreshed the supporting screens and replaced the dashboard sequence with the 41-second chat tour.
- Updated the hero, social preview, links, compatibility inventory, recording and narration.
- Added numbered setup paths for each application, a file map, copyable flow expressions and test checkpoints.

### 0.1.0-rc.1

[Browse this build](https://github.com/JonahO-Dev/jonahos/tree/809925ba8f7ff8edf44d7e8513e08d640f73390e) · [Download ZIP](https://github.com/JonahO-Dev/jonahos/archive/809925ba8f7ff8edf44d7e8513e08d640f73390e.zip)

- Introduced a single entry point for Memory, Dot and Capital with independent source pins and installation routes.
- Recorded a 75-second local tour and curated 16 original screenshots.
- Added checks for MCP grants, duplicate task handling, separate databases and the mail export format.
- Recorded operational snapshots and reproducible local performance measurements.

[Release notes](docs/release.md) · [Component versions](docs/compatibility.md)
