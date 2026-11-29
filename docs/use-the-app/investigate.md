---
title: Investigate a problem
---

An investigation reads one time window from the logs you choose, then connects them. Go to **Investigations** and press **New investigation**.

## Step 1: When and where

![Step 1: choose the environment and the time window](/img/when.png)

1. Choose the **environment**.
2. Choose a **quick time** (Last 30 minutes, Last hour...) or type the start and end.

Rules:

- The window can be up to **6 hours**.
- It must be within the last **7 days**.
- Times are in your app's time zone. The matching UTC time is shown under the field.

**Tip:** a shorter window is faster. Start with 30 minutes around the problem.

## Step 2: Which logs

Pick **What happened?** to get a suggestion, then change it if you wish.

| What happened | Suggested logs |
|---|---|
| The website was slow or failing | CDN, Dispatcher, AEM request, AEM error |
| Something failed inside AEM | AEM error logs (Publish and Author) |
| Something else | You choose |

To keep only some lines, see [Keep fewer lines](conditions.md). This is optional.

## Step 3: Review and run

![Step 3: check your choices and press Run](/img/review.png)

Check where, when and which logs. Give it a name, for example `Evening slowdown`.

Under **More options** (most people can skip these):

- **Share with everyone** who can open the app. Shared investigations can be seen and changed by them. Otherwise only you see it.
- **How a CDN visit is matched to AEM.** The default matches the end of the page address. Use your own rules if the public address differs a lot from the address inside AEM.
- **Seconds apart** that still count as the same visit (usually 2).
- **Notes.**

Press **Run**.

## While it reads

![Each log shows its status, then a card says the results are ready](/img/reading.png)

| Status | Meaning |
|---|---|
| Waiting | It has not started yet |
| Reading | Lines are being read |
| Done | Finished. You can download the file |
| Could not read | Something stopped it. Press **Read again** |
| Partly read | The line limit was reached. Narrow the time window or add conditions |

A short window usually takes a minute or two. A busy log, or a log from an earlier day, takes longer. You can leave the page and come back.

When you see **Your results are ready**, press **See the results**.
