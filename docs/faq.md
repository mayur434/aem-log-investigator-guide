---
title: Questions and fixes
---

### Why can't I download today's log?
It is still being written, and fetching it is slow. Use the live view, run an investigation for the time you need, or download it after 00:00 UTC.

### Why are there no lines for a very recent window?
Cloud Manager publishes today's logs with a delay. Adobe does not give a fixed delivery time in its documentation, so the app measures it: it looks at the newest line in each log and compares it with the clock.

Typical findings:

- CDN, AEM request and Dispatcher logs: a few minutes behind.
- A very large log, for example an error log that is full of long stack traces, can be an hour or more behind, because Cloud Manager has to carry far more data.

What to do:

1. Use **Move the window** (when choosing logs), **Use the latest available data and run** (when running), or **Read the latest available data** (when a log was read but empty).
2. For the last few minutes, use the logs that are close to real time (CDN, AEM request, Dispatcher).
3. Read the busy log again later.

Just after **00:00 UTC** Adobe's live log streams can be unavailable for 15 to 40 minutes while the new day starts. Adobe states no data is lost; lines appear once it is back. Sources: Adobe's [Access and manage logs](https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/implementing/using-cloud-manager/manage-logs) and its note on [log stream delay after midnight UTC](https://experienceleague.adobe.com/en/docs/experience-cloud-kcs/kbarticles/ka-43379).

### Why does a log say "Partly read"?
A log can keep up to **1.5 million lines** in one investigation. Narrow the time window or add [conditions](use-the-app/conditions.md), then **Read again**.

### Why does it say "Could not read"?
Press **Read again**. If it fails again, try a shorter window, and send the message shown to your technical team.

### Why are many visits "Not found"?
See [Request journeys](use-the-app/results.md#request-journeys). It can be real, or the page address can differ between logs.

### Why can I only choose up to 30 minutes?
Logs are very large (a busy day can be tens of gigabytes), so the app is for live debugging and for a chunk of logs from one specific stretch. Pick a 30 minute window around the problem. If you need to look at a longer period, run another investigation for the next stretch. An administrator can change the limit; see [Limits and settings](roles/architects.md#limits-and-settings-you-can-change).

### Why can't I pick an older date?
Adobe provides logs for today and the 7 days before.

### Is an earlier day slower?
It can be. Past days are stored compressed and must be read from the start of the file. Very large logs from past days can take much longer.

### Who can see my investigation?
Only you, unless you tick **Share with everyone**.

### Where did my old investigation go?
Saved data is removed after the keep period (10 days by default). Use **Keep longer** for important ones.

### Does the app change anything on the website?
No. It only reads logs.
