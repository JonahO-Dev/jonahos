# An 89-second introduction to JonahOS

[Play or download the MP4](JonahOS-Tour.mp4) · [Full-size screens](../docs/gallery.md) · [Overview](../README.md)

The film is silent with on-screen captions. The right column is a voiceover script for a live presentation or a future narrated cut. Allow a short pause at each change of product.

| Time | On screen | Narration |
| --- | --- | --- |
| 00–07 | ChatGPT creates Hackathon.csv. A decision, file link and next step are saved. | “Entry stays free. Sponsors give two hundred fifty dollars each. The budget is ready for a buffer.” |
| 07–10 | ChatGPT reaches its usage limit. The pointer selects Claude. | “At the limit, I switch to Claude.” |
| 10–14 | The user asks about sponsors. Claude opens the same file. | “I don’t repeat the decision or upload the file.” |
| 14–22 | The file advances to v2. The 10% buffer adds $500. | “Claude adds the buffer to the original budget. We need twenty-two sponsors to cover fifty-five hundred dollars.” |
| 22–28 | Dot’s conversation opens on a promise and morning briefing. | “Alex owes Maya workshop notes. Dot finds the promise in Sent and checks for a later reply.” |
| 28–34 | Ask about today’s meetings. | “The portfolio review overlaps design lab. Dot finds an opening at three thirty.” |
| 34–38 | Confirm the move. | “Alex confirms. Dot checks the review appears only once.” |
| 38–45 | Check for overlooked opportunities. | “A studio visit email mentions a summer internship. Dot finds the deadline, but can’t verify an application.” |
| 45–54 | Request thirty minutes of prep and confirm. | “Alex asks for half an hour. Dot offers a free slot after the visit and verifies the new block.” |
| 54–63 | Alex already applied. Confirm which block to remove. | “It turns out Alex already applied. Dot removes just the prep block and checks that the review stayed put.” |
| 63–72 | Capital Today and Pipeline | “In Capital, you can see the next interview and compare applications side by side, even for different roles at the same organization.” |
| 72–77 | Network map | “The map keeps track of who introduced you to whom.” |
| 77–84 | Elia Fern’s contact history | “Elia is a friend. You can remember the walk and the prints you promised without creating a job application.” |
| 84–89 | Relationships view | “Start with one tool. Connect another when you need it.” |

## What the viewer sees

The opening illustrates two chats with shared storage. It uses the [Memory budget example](https://github.com/JonahO-Dev/jonahos-shared-ai-memory/blob/ecc864792b9eeb901773d56f055dd800221c51a0/docs/images/file-handoff.gif) and labels both chats as simulated. The person switches assistants manually. JonahOS retains a decision, a next step and a versioned link. Each assistant needs its own storage connection. Only confirmed saves survive an interruption.

[Run the local budget check](../docs/verification.md#replay-the-budget-handoff) or [try it across two accounts](../docs/memory.md#8-save-and-resume-automatically). The local check uses the actual Memory service with simulated storage and two callback profiles. It cannot certify a provider session.

The center section uses the [approved Chief of Staff recording](https://github.com/JonahO-Dev/jonahos-chief-of-staff/blob/afb76c7178d2679e32619ec131c679c6be299ad7/docs/images/conversation.gif) in full, with chapter captions beside the chat. Dot is the guided offline example with scripted replies. The calendar is simulated. No live accounts or real records appear. Capital is a browser recording of the local app with fictional data.

For [setup](../docs/install.md), open `demo/chat.html` in Dot or reproduce its prompts with `tests/tour.py`. In Capital open **Network → Map** and **Contacts → All → Elia Fern**. Keep credentials and personal records out of recordings.
