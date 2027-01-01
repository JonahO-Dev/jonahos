# JonahOS in use

[Overview](../README.md) · [89-second tour](../demo/JonahOS-Tour.mp4) · [Narration and shot list](../demo/storyboard.md)

![Dot chat and the Capital pipeline](../assets/hero.png)

All 21 views below are original browser captures from the [checked builds](compatibility.md). Click a picture for the full resolution. The records are fictional. The three scenarios are independent.

## Memory

**Leave a useful handoff.** The field guide needs to work offline. A second client should be able to identify both the decision and the outstanding test.

| Owner console | Separate read-only MCP client |
| --- | --- |
| [![Saved field guide checkpoint](../assets/memory/04-saved.png)](../assets/memory/04-saved.png) | [![The reader returns the field guide decision](../assets/memory/05-reader.png)](../assets/memory/05-reader.png) |
| The first checkpoint records the objective, current state and next action. | Search retrieves the saved context through the local MCP route. |

<details>
<summary>What happens if a second editor saved first?</summary>

![Conflicting checkpoint edit held for review](../assets/memory/07-conflict.png)

Read the new revision and merge only the intended change. The original draft stays visible.
</details>

These are the project’s own local interfaces. No native vendor chat is pictured. [Memory gallery and reproduction steps](https://github.com/JonahO-Dev/jonahos-shared-ai-memory/blob/ecc864792b9eeb901773d56f055dd800221c51a0/docs/gallery.md)

## Dot

**Start in the conversation.** Open [the chat walkthrough](dot.md) and use the fictional prompts below. These captures come from the local guided chat in `demo/chat.html`. They show the demonstration’s responses and simulated calendar.

| A morning brief and a promise | “What meetings do I have today?” |
| --- | --- |
| [![A morning briefing with three priorities](../assets/dot/chat-brief.png)](../assets/dot/chat-brief.png) | [![Dot finds the overlapping review](../assets/dot/chat-conflict.png)](../assets/dot/chat-conflict.png) |
| **“Yes, move it”** | **“Any internships I missed?”** |
| [![Dot verifies a new time after confirmation](../assets/dot/chat-move.png)](../assets/dot/chat-move.png) | [![Dot finds a deadline but no submission receipt](../assets/dot/chat-opportunity.png)](../assets/dot/chat-opportunity.png) |

[Check a targeted removal](../assets/dot/chat-undo.png) · [Play the conversation](https://github.com/JonahO-Dev/jonahos-chief-of-staff/blob/afb76c7178d2679e32619ec131c679c6be299ad7/docs/images/conversation.gif)

<details>
<summary>Inspect the supporting workspace and source records</summary>

The expanded demo in `demo/index.html` includes these additional views.

| Start the day | Inspect the evidence |
| --- | --- |
| [![Overview flags a scheduling conflict](../assets/dot/02-overview.png)](../assets/dot/02-overview.png) | [![Daily briefing groups deadlines and coverage](../assets/dot/01-briefing.png)](../assets/dot/01-briefing.png) |
| [![Outlook snapshot replay](../assets/dot/03-outlook.png)](../assets/dot/03-outlook.png) | [![Local calendar receipt verifies the new time](../assets/dot/05-verified.png)](../assets/dot/05-verified.png) |
| [![Tracked commitment and its evidence](../assets/dot/06-commitment.png)](../assets/dot/06-commitment.png) | [![Compare options before choosing a venue](../assets/dot/07-decision.png)](../assets/dot/07-decision.png) |

The local briefing uses scripted prose. The calendar receipt demonstrates the local adapter. No real Outlook item changed. Reproduce with `python tests/browser.py --capture` in a disposable copy of the [Dot package](dot.md).

</details>

## Capital

**Keep the person in view.** Explore the pipeline and introduction map, then look up a personal promise with no associated job.

| Opportunities | Relationships |
| --- | --- |
| [![Upcoming priorities in Today](../assets/capital/today.png)](../assets/capital/today.png) | [![Applications grouped by stage](../assets/capital/pipeline.png)](../assets/capital/pipeline.png) |
| [![Introduction map for the demo network](../assets/capital/map.png)](../assets/capital/map.png) | [![Elia’s contact profile and personal conversation history](../assets/capital/friend.png)](../assets/capital/friend.png) |

[Capital capture workflow](https://github.com/JonahO-Dev/jonahos-capital/blob/8bf93974139c8ea968b01ef4d3ef5c81da95f529/docs/gallery.md)

## On a phone

<p align="center">
  <img src="../assets/memory/11-mobile.png" width="28%" alt="Memory on a narrow screen">
  &nbsp; <img src="../assets/capital/phone-today.png" width="28%" alt="Capital Today in the light theme">
  &nbsp; <img src="../assets/capital/phone-dark.png" width="28%" alt="Capital Today in the dark theme">
</p>

From left to right, the Memory console and two Capital themes. These are mobile viewport captures.
