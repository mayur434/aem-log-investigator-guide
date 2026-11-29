---
title: Keep fewer lines (conditions)
---

A busy website writes millions of lines. A **condition** keeps only the lines you care about. It is optional.

In step 2, open **keep fewer lines** under a log.

![Ready-made choices and a form to add your own condition](/img/conditions.png)

## Ready-made choices

| Log | Choice | Keeps |
|---|---|---|
| CDN | Visits that needed AEM | Visits the CDN could not answer from its stored copy |
| CDN | Slow visits (over 5 seconds) | Visitors who waited more than 5 seconds |
| CDN | Failed visits | Server errors (500 or higher) |
| AEM request | Web pages only | Pages, without pictures and files |
| AEM request | Slow requests (over 5 seconds) | Requests AEM took more than 5 seconds to answer |
| AEM error | Errors and warnings only | Lines marked ERROR or WARN |

## Add your own

1. **What do you want to check?** For example, *Status code*.
2. **How should it compare?** For example, *is at least*.
3. **Value.** For example, `500`.

The app explains each field and tells you if a value is not valid.

## Examples

| You want | Field | Compare | Value |
|---|---|---|---|
| One page only | Page address | starts with | `/products/shoe-123` |
| Failed visits | Status code | is at least | `500` |
| Waits over 8 seconds | Wait before the first reply | is at least | `8000` |
| One visitor | Visitor IP address | is exactly | `203.0.113.25` |
| A whole network | Visitor IP address | is inside this IP range | `203.0.113.0/24` |
| Robots | Browser or tool used | contains the text | `bot` |
| A word in errors | Message | contains the text | `timeout` |

With two or more conditions, choose whether a line must match **all** of them or **at least one**.

:::caution
If you filter the dispatcher or AEM request log, some visits can look **Not found** in the results, because their lines were left out on purpose. The app warns you when this applies.
:::
