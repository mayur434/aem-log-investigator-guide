---
title: Examples
---

These are made-up stories that show how to use the app. The screens use demo data.

## 1. "The website was slow last evening"

1. **New investigation**, production, yesterday 8:00 pm to 8:30 pm.
2. Choose **The website was slow or failing**.
3. **Run**, then open **Overview**.

| If you see | It suggests | Next step |
|---|---|---|
| Slow in the CDN **and** slow in AEM | AEM itself took long | Look at **Visitors and pages**, then **Errors** |
| Slow in the CDN, **fast** in AEM | The wait happened in front of AEM | Open **Request journeys** and look at **Not found** |
| Very high traffic from a few addresses | Possible robots | Open **Visitors and pages**, then Visitors |

**What to tell the customer** (example): "Between 8:10 and 8:20 pm, about 1 in 20 visits waited more than 60 seconds. AEM answered most visits in under a second, so the delay was mainly before AEM. We are checking the traffic from a small group of addresses."

Say only what the results show, and mark the rest as being checked.

## 2. "Customers saw error pages"

1. Choose the CDN log and the AEM error log.
2. On the CDN log, pick **Failed visits**. On the error log, pick **Errors and warnings only**.
3. Open **Errors** to see which message repeats most, and when it started.

## 3. "One page is broken"

1. Choose the CDN and AEM request logs.
2. On both, add **Page address**, **starts with**, `/products/shoe-123`. The address inside AEM may be longer, so use **contains the text** there if needed.
3. Open **Lines** to read the exact visits.

## 4. "Please send us yesterday's log"

**Log files**, choose the log, press **Next** to reach the days, then **Download** on yesterday.
