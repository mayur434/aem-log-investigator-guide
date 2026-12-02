---
title: For architects
---

import { Architecture } from '@site/src/components/Visuals'

## How it fits together

<Architecture />

See [How it is built](../how-it-is-built.md) for the full diagram, the step by step flow and the tech stack.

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

## Limits and settings you can change

Every guardrail and threshold lives in the app's `.env` file, not in the code. Change a value, then run `aio app deploy`. A missing or empty value uses the default. A value outside its safe range is pulled back into it.

| Limit | Default | `.env` name |
|---|---|---|
| Longest time window (minutes). Logs are very large, so this is for live debugging and one specific stretch | 30 (allowed 1 to 360) | `GUARD_MAX_WINDOW_MINUTES` |
| Days back a window may start (Cloud Manager keeps today plus 7) | 7 (allowed 0 to 7) | `GUARD_MAX_DAYS_BACK` |
| Logs per investigation | 12 | `GUARD_MAX_LOGS` |
| Conditions per log | 20 | `GUARD_MAX_CONDITIONS` |
| Own address rules | 20 | `GUARD_MAX_RULES` |
| Live view warns when a log is this many minutes behind | 10 | `GUARD_LIVE_LAG_WARN_MINUTES` |
| Seconds a window may pass the newest published line before the app says the log is behind | 60 | `GUARD_LAG_TOLERANCE_SECONDS` |
| Default days saved data is kept (people can change it in Settings) | 10 | `DEFAULT_RETENTION_DAYS` |
| Default days between cleanups | 15 | `DEFAULT_CLEANUP_EVERY_DAYS` |
| Lines kept per log | 1,500,000 | `MAX_RECORDS_PER_LOG` |
| Lines connected per investigation | 3,000,000 | `CORRELATE_MAX_RECORDS` |
| Data read per log (MB) | 4096 | `MAX_MB_PER_LOG` |
| How long one read run may last (ms) | 3,000,000 | `RUN_BUDGET_MS` |

The project ships a `.env.example` that lists every value with a short explanation. The screens read the same values from the server, so the time choices, the messages and the checks always agree with the limit you set. An investigation saved under a longer limit is refused at **Run** if the limit is later lowered, with a message that asks you to shorten it.

Very busy windows or large past-day logs can reach memory or time limits before them.
