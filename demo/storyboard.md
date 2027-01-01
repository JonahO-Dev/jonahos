# A 75-second introduction to JonahOS

[Play or download the MP4](JonahOS-Tour.mp4) · [Full-size screens](../docs/gallery.md) · [Overview](../README.md)

The film is silent with on-screen captions. The right column is a voiceover script for a live presentation or a future narrated cut. Allow a short pause at each change of product.

| Time | On screen | Narration |
| --- | --- | --- |
| 00–08 | Memory console. Fill and save the Tidepool checkpoint. | “Imagine you’re building a field guide that has to work on a ferry with no signal. What should the next assistant know?” |
| 08–12 | Saved version 1 | “Memory keeps the goal, the decision and the next test together.” |
| 12–19 | A separate local MCP reader retrieves the record | “A second client finds the offline requirement and the ferry test with a search. This client can read, but can’t edit.” |
| 19–26 | Dot overview and daily briefing | “Now look at Alex’s day. A poster needs to go out before the studio visit, and two appointments overlap.” |
| 26–31 | Replay the local Outlook snapshot | “Replaying the same six messages leaves six records. The inbox hasn’t doubled.” |
| 31–40 | Track a commitment and open Decision review | “Alex tracks a promise, then checks the venue decision. Each item has evidence to review before choosing what to do.” |
| 40–49 | Apply local edit, verify receipt and revisit Overview | “Move the portfolio review to three thirty. The demo checks the saved time before it clears the conflict.” |
| 49–58 | Capital Today and Pipeline | “In Capital, you can see the next interview and compare applications side by side, even for different roles at the same organization.” |
| 58–63 | Network map | “The map keeps track of who introduced you to whom.” |
| 63–70 | Elia Fern’s contact history | “Elia is a friend. You can remember the walk and the prints you promised without creating a job application.” |
| 70–75 | Relationships view | “Start with one tool. Connect another when you need it.” |

## How it was recorded

Chromium recorded three working local products at 1280 × 800. The edit trims startup and sign-in, joins independent scenes and adds a caption strip below the interface. No generated interface or live account is shown. The Memory reader is a local MCP client. Dot uses its bundled offline scenario. Capital runs against a disposable local database.

To repeat, follow [installation](../docs/install.md). For Memory use the component’s `examples/handoff.json` and search for `offline field guide`. In Dot reset the offline demo before the first shot. In Capital use the expanded local demo and select **Network → Map** and **Contacts → All → Elia Fern**. Use a clean browser profile, exclude credential entry and inspect frames before exporting.
