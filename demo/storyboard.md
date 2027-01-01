# A 86-second introduction to JonahOS

[Play or download the MP4](JonahOS-Tour.mp4) · [Full-size screens](../docs/gallery.md) · [Overview](../README.md)

The film is silent with on-screen captions. The right column is a voiceover script for a live presentation or a future narrated cut. Allow a short pause at each change of product.

| Time | On screen | Narration |
| --- | --- | --- |
| 00–08 | Memory console. Fill and save the Tidepool checkpoint. | “Imagine you’re building a field guide that has to work on a ferry with no signal. What should the next assistant know?” |
| 08–12 | Saved version 1 | “Memory keeps the goal, the decision and the next test together.” |
| 12–19 | A separate local MCP reader retrieves the record | “A second client finds the offline requirement and the ferry test with a search. This client can read, but can’t edit.” |
| 19–25 | Dot’s conversation opens on a promise and morning briefing. | “Alex owes Maya workshop notes. Dot finds the promise in Sent and checks for a later reply.” |
| 25–31 | Ask about today’s meetings. | “The portfolio review overlaps design lab. Dot finds an opening at three thirty.” |
| 31–35 | Confirm the move. | “Alex confirms. Dot checks the review appears only once.” |
| 35–42 | Check for overlooked opportunities. | “A studio visit email mentions a summer internship. Dot finds the deadline, but can’t verify an application.” |
| 42–51 | Request thirty minutes of prep and confirm. | “Alex asks for half an hour. Dot offers a free slot after the visit and verifies the new block.” |
| 51–60 | Alex already applied. Confirm which block to remove. | “It turns out Alex already applied. Dot removes just the prep block and checks that the review stayed put.” |
| 60–69 | Capital Today and Pipeline | “In Capital, you can see the next interview and compare applications side by side, even for different roles at the same organization.” |
| 69–74 | Network map | “The map keeps track of who introduced you to whom.” |
| 74–81 | Elia Fern’s contact history | “Elia is a friend. You can remember the walk and the prints you promised without creating a job application.” |
| 81–86 | Relationships view | “Start with one tool. Connect another when you need it.” |

## How it was recorded

The Memory and Capital scenes are local browser recordings from the first cut. The center section uses the [approved Chief of Staff recording](https://github.com/JonahO-Dev/jonahos-chief-of-staff/blob/8be17cd519f250e6ff0fe5833da9b3b96090bb44/docs/images/conversation.gif) in full, with chapter captions beside the chat. Dot is the guided offline example with scripted replies. The calendar is simulated. No live accounts or real records appear.

To repeat the scenarios, follow [setup](../docs/install.md). In Memory use `examples/handoff.json` and search for `offline field guide`. In Dot open `demo/chat.html`, or reproduce the recorded prompts with `tests/tour.py` in the component checkout. In Capital open **Network → Map** and **Contacts → All → Elia Fern**. Omit credential entry and inspect each scene before export.
