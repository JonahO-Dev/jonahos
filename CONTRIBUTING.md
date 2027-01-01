# Contributing

Use this repository for cross-component examples, setup, compatibility checks and documentation. Submit product fixes in [Memory](https://github.com/JonahO-Dev/jonahos-shared-ai-memory) or [Capital](https://github.com/JonahO-Dev/jonahos-capital). For [Chief of Staff](https://github.com/JonahO-Dev/jonahos-chief-of-staff), provide the package version and a fictional reproduction to the maintainer.

1. Create a focused branch. Explain the user-visible problem and which versions it affects.
2. Use synthetic examples and omit identifiers, exports, credentials and private links. Follow [security guidance](SECURITY.md).
3. Run `python3 tools/check.py`. For boundary changes, run the [integration test](docs/verification.md) with trusted component checkouts. State what you could not run.
4. For a version change, update `components.json`, the README, compatibility notes and pinned references together. Verify source images against the new build. Include alt text and steps for any new screenshots.
5. Check Markdown on a phone and desktop, inspect Mermaid diagrams, and verify local and remote destinations. Include evidence for quantitative claims.

Keep component code in its own repository. Avoid importing generated dependency trees, deployment files or proprietary datasets. Do not attach private test output to an issue.
