---
title: Investigate a problem
---

An investigation reads one time window from the logs you choose, then connects them. Go to **Investigations** and press **New investigation**.

## Step 1: When and where

![Step 1: choose the environment and the time window](/img/when.png)

1. Choose the **environment**.
2. Choose the time in one of two ways:
   - Press a **quick time** (Last 5 minutes, Last 15 minutes, Last 30 minutes), or
   - Choose the **Day**, the **Start time** and **For how long**. There is no calendar to fiddle with. The three choices only offer what is allowed.

A line under the choices always repeats the window in your time zone and in UTC, for example `15:30 to 15:40 IST. In UTC: 10:00 to 10:10`. The window starts as the last 30 minutes, so it is never empty.

Rules:

- The window can be up to **30 minutes** (the length choices stop there). Logs are very large, so the app is made for live debugging and for a chunk of logs from one specific stretch. An administrator can change this limit (see [Limits and settings](../roles/architects.md#limits-and-settings-you-can-change)).
- It must be within the last **7 days** (the day choice lists exactly those days).
- Times are in your app's time zone. The app converts to UTC for you.

**Tip:** a shorter window is faster. Start with 30 minutes around the problem.

## Step 2: Which logs

Pick **What happened?** to get a suggestion, then change it if you wish.

| What happened | Suggested logs |
|---|---|
| The website was slow or failing | CDN, Dispatcher, AEM request, AEM error |
| Something failed inside AEM | AEM error logs (Publish and Author) |
| Something else | You choose |

To keep only some lines, see [Keep fewer lines](conditions.md). This is optional.

### Is today's log ready for your window?

Cloud Manager publishes **today's** logs a little late. Most logs are only a few minutes behind. A very busy log can be more than an hour behind. So when you choose logs for today, the app asks Cloud Manager how far each one has got and tells you.

![A warning that some of today's logs have not caught up with the chosen window](/img/step-behind.png)

- A green note means Cloud Manager has published all of your window.
- An orange note lists each log, the time of its newest line and how far behind it is. It tells you whether the window is **partly** or **not at all** there yet.
- Press **Move the window to end at ...** to change the window to what exists.

Why this happens: the lines for the last hour or so are not in the file yet. Nothing is lost, and nothing the app does can make Cloud Manager publish faster. For the most recent minutes, use the logs that are close to real time, usually the **CDN**, **AEM request** and **Dispatcher** logs. See [the FAQ](../faq.md#why-are-there-no-lines-for-a-very-recent-window).

## Step 3: Review and run

![Step 3: check your choices and press Run](/img/review.png)

Check where, when and which logs. Give it a name, for example `Evening slowdown`.

Under **More options** (most people can skip these):

- **Share with everyone** who can open the app. Shared investigations can be seen and changed by them. Otherwise only you see it.
- **How a CDN visit is matched to AEM.** The default matches the end of the page address. Use your own rules if the public address differs a lot from the address inside AEM.
- **Seconds apart** that still count as the same visit (usually 2).
- **Notes.**

Press **Run**. If a chosen log for today has not caught up with your window, the buttons change so you cannot run an empty investigation by accident:

- **Use the latest available data and run** moves the window to the newest time every chosen log has, then reads it.
- **Run anyway** reads your window as it is.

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

If a log was read but Cloud Manager had not published your window yet, the row says so in orange (for example `Its newest line is from 22:55 IST, about 88 minutes behind`) and offers **Read the latest available data**. One press moves the window to what exists and reads it again.

When you see **Your results are ready**, press **See the results**.
