# What the numbers mean

[Overview](../README.md) · [Reproduce local tests](verification.md)

## One reference installation

31 December 2026. These are aggregate counts from an existing private installation. No underlying personal records are included. The standalone release candidates use separate data.

| Observation | Count | How it was checked |
| --- | ---: | --- |
| Outlook index | 995 | Distinct message keys and distinct sync IDs each totaled 995 |
| Matched body rows | 995 | Join on message key. No unmatched indexed keys in this extract |
| Available, positive character count | 978 (98.3%) | 978 ÷ 995. The remaining 17 were marked empty. This measures text coverage, not ingestion uptime. |
| Briefing history | 72 | Distinct entry keys. Multiple entries per edition and backfills are possible |
| Contact records | 545 | Unique IDs on the synced People tab. Not a count of verified distinct human identities |
| Application records | 291 | Unique IDs on Applications, including 25 planned and 52 marked not applied. 204 rows had a populated submission field. |
| Calendar requests | 40 | 12 lookups found, 15 additions and one edit verified, 11 deletions observed absent, one cancelled. Includes testing. |
| Assistant platforms | 3 | Earlier reference checks recorded reads and writes across ChatGPT, Claude and Gemini |

The reference workbook grew after the Dot package’s 988-key snapshot. Never add the snapshots together. The local Capital sample’s 49 contacts and 21 applications are excluded. The CRM counts are inventory at sync time, not submissions made by the software. Scheduled job totals and production reliability need complete attempt logs with test traffic separated.

**Continuity.** An earlier shared-memory evaluation found the target in 18 of 18 sample searches and ranked it first in 16. The project log also records a successful cross-client handoff. There is no comprehensive denominator of attempted handoffs. A change in editor alone cannot establish correct resumption. Count a success only if the new client preserves the objective, decisions, open issues and next action without a fresh brief.

## A time estimate with a break-even point

One documented batch on 28 December created seven verified appointments. A conservative scenario budgets **one minute of manual entry per appointment** because each required a title, time and calendar selection. That is seven minutes gross. If composing the batch takes two minutes and checking seven receipts takes three, the modeled saving is **two minutes** before corrections. At seven minutes of combined effort the saving reaches zero.

These are assumptions on a verified batch, not timed observations. The two-minute input allowance assumes reusable details. The three-minute review allows about 26 seconds per item. Exclude overlapping jobs and deduct any retries. No annual savings, total hours or reliability percentage is claimed.

## Local performance

Isolated Linux run on 31 December 2026, Node.js 24.24.0, temporary databases. Each row is a separate serial benchmark. Absolute latency depends on host load. No internet round trip, cloud cold start or browser rendering is included.

| Operation | Measured runs | Median | p95 |
| --- | ---: | ---: | ---: |
| Memory · find_work | 100 | 7.56 ms | 20.09 ms |
| Memory · search_memory | 100 | 6.67 ms | 15.06 ms |
| Memory · memory_history | 100 | 7.63 ms | 15.67 ms |
| Capital · full load | 30 | 15.82 ms | 35.02 ms |
| Capital · unchanged ETag | 30 | 2.86 ms | 14.23 ms |

Memory exercised an authenticated local route on 100 synthetic notes, discarding ten warm-up calls per operation. Capital restored its expanded sample and discarded three warm-ups per path. The unchanged response returned HTTP 304. [Benchmark commands](verification.md).
