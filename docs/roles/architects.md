---
title: For architects
---

## How it fits together

```text
Browser (Experience Cloud shell, React Spectrum)
   │  signed-in requests only
   ▼
App Builder web actions ── start ──► background workers
   │                                   │  read one log each from the Cloud Manager API
   │                                   ▼
   └──────────── I/O State (settings, progress)   I/O Files (compressed lines, results)
```

## Design choices

| Choice | Reason |
|---|---|
| On demand only | No collector running all the time |
| Cloud Manager API as the only source | No log forwarding to set up |
| Live file read by byte range | Only the needed part of today's log is read |
| Past days streamed from the start | They are compressed, so they cannot be jumped into |
| One worker per log, one per container | A large log cannot exhaust another's memory |
| Compressed storage | A busy window fits in storage |
| Scheduled cleanup only | Keeps storage under control |

## How visits are connected

CDN → dispatcher → AEM request → AEM error lines, using the page address, the server (pod) and the time. This is a **match by evidence**, not a trace ID, so a small number of links can be wrong. Publish, Preview and Author are kept apart. Visits the CDN blocked or routed elsewhere are not expected in AEM.

## Security

- Every web action requires an Adobe sign-in and cannot have its settings overridden by the request.
- Background workers have no public web address.
- The Cloud Manager credential stays on the server; the browser never receives it.
- There are no app roles: everyone who can open the app has the same access. Private investigations are visible only to their owner.
- Download links are short-lived.

## Limits

| Limit | Value |
|---|---|
| Time window | 6 hours |
| Log age | Today and the 7 days before |
| Logs per investigation | 12 |
| Lines kept per log | 1.5 million |
| Lines connected per investigation | 3 million |
| Conditions per log | 20 |

These are the app's limits. Very busy windows or large past-day logs can reach memory or time limits before them.
