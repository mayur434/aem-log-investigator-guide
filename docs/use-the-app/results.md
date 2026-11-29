---
title: Reading the results
---

You only see the views that fit the logs you chose.

| View | Shown when | Answers |
|---|---|---|
| Overview | Always | What stands out? |
| Request journeys | CDN plus dispatcher or AEM request log | Where did each visit spend its time? |
| Logs | Always | What is in each log? |
| Lines | Always | Show me the actual lines |
| Errors | An AEM error log | Which errors repeat most? |
| Visitors and pages | Two or more logs | Who sent traffic, and which pages cost most? |

## Overview

Start here. **What we found** lists the most important points first. Buttons such as **See them** open the matching list. Below are key numbers and charts for traffic, response time and errors.

- **Problem** needs attention. **Check** is worth a look.
- **Slowest 5%** means 1 visit in 20 took that long or longer.

## Request journeys

![Each row is one visit, with its outcome and time](/img/journeys.png)

| Outcome | Meaning |
|---|---|
| Found in AEM | The visit reached AEM |
| Answered by dispatcher | Served by the dispatcher |
| Shared a request | Several visitors asked for the same page at once; one request served them. Normal |
| Not found | It was sent toward AEM but is not in the later logs you chose |

**Not found is a clue, not a verdict.** The visit may have waited or failed before reaching AEM. The CDN may have sent it to another service. Or the public page address differs from the one inside AEM.

Visits the CDN blocked, or sent elsewhere by a rule, are counted separately and are not "Not found".

## Logs

![One log at a time, with its numbers and most common values](/img/logs.png)

Choose a log. Click a value, such as a page or a visitor address, to see its lines.

## Lines

![The lines, with common values on the left](/img/lines.png)

Click a value on the left to filter. Open a row to see and copy the full line.

## Errors

Similar messages are grouped, with how often they happened and an example, including its technical trace.

## Download

Press **Download log file** on the reading step, or use **Stored data**. Files are compressed (`.log.gz`). On a Mac, double-click to open. On Windows, use a tool such as 7-Zip.

:::note Handle with care
Log lines can contain visitor IP addresses and other sensitive details. Share only what is needed, through approved channels.
:::
