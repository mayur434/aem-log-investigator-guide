---
title: Words you will see
---

import { VisitPath } from '@site/src/components/Visuals'

A **log** is a diary that a system writes. Each line says what happened and when.

A visit to a website passes through these steps:

<VisitPath />

| Word | Plain meaning |
|---|---|
| CDN | The front door. A worldwide network that answers many visits from a stored copy. |
| Dispatcher | A second line of stored copies, just in front of AEM. |
| AEM | The system that builds the pages. |
| Publish | The AEM that serves visitors. |
| Author | The AEM that editors use to create content. |
| Cache | A stored copy, kept so a page does not have to be built again. |
| Status code | The result of a visit. 200 worked, 404 not found, 500 or more means a server failed. |
| Cloud Manager | Adobe's service that provides the logs. |
| UTC | World standard time. Cloud Manager uses it; the app converts to your time zone. |

## The logs

| Log | Answers |
|---|---|
| CDN log | Which visits were slow or failed, and who sent the traffic? |
| Dispatcher log | Was the page served from a stored copy, or built by AEM? |
| AEM request log | How long did AEM take for each page? |
| AEM access log | Who asked AEM for what? |
| AEM error log | Why did something fail? |
| Web server access and error logs | What did the web server in front of AEM handle, and what went wrong? |
