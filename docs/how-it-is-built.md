---
title: How it is built
---

import { SystemDiagram, FunctionalFlow } from '@site/src/components/SystemDiagram'

The app runs entirely on Adobe's platform. There is no separate server or database to host, and logs are read only when someone asks.

## Architecture

<SystemDiagram />

## Functional flow: one investigation

<FunctionalFlow />

If a worker stops unexpectedly, the screen marks that log **Could not read** instead of waiting forever, and **Read again** repeats it.

## Other flows

| Flow | What happens |
|---|---|
| Is today's log ready? | When you choose logs for today, a web action reads a few kilobytes from the end of each live file to find its newest line and compares it with the clock. The screen then says how far behind each log is, offers to move the window, and changes the Run buttons if a log has not caught up |
| Download a past day | A web action asks the Cloud Manager API for a short-lived link, and your browser downloads the compressed file |
| Live view | While the page is open, a web action reads only the newest lines of today's file and applies your filters |
| Stored data | A web action lists saved files, creates short-lived download links, keeps data longer or deletes it |
| Cleanup | An alarm starts the cleanup job once a day. It removes old data only when a cleanup is due, and skips what you chose to keep |

## Tech stack

| Layer | Technology | Used for |
|---|---|---|
| Platform | Adobe Developer App Builder | Hosting the screens and server code |
| Server code | Adobe I/O Runtime, Node.js 22 | Web actions and background workers |
| Screens | React 18, Adobe React Spectrum | Accessible Adobe-style user interface |
| Shell | Adobe Experience Cloud shell (`@adobe/exc-app`) | Opening inside Experience Cloud with your sign-in |
| Charts | Recharts | Traffic, response time and error charts |
| Dates and times | `@internationalized/date` | Time zone aware date and time fields |
| Storage | I/O State and I/O Files (`@adobe/aio-sdk`) | Progress and settings; log lines and results |
| Starting workers | Apache OpenWhisk client | One action starting another in the background |
| Sign-in | Adobe IMS | Users, and an OAuth Server-to-Server credential for the server |
| Logs | Cloud Manager API | Finding and reading AEMaaCS logs |
| Build and deploy | Adobe I/O CLI (`aio`), Parcel | Bundling and publishing the app |
| Testing | Jest, Playwright, axe-core | Unit tests, browser walkthrough, automatic accessibility scan |
| This guide | Docusaurus, GitHub Pages | Documentation |

## Platform features used

| Feature | Why it matters here |
|---|---|
| Experience Cloud shell extension | Users sign in once, with their Adobe account |
| `require-adobe-auth` on web actions | Calls without a sign-in are refused |
| Injected server credential | No secret is written in the code or sent to the browser |
| Background (non-blocking) actions | Long log reads continue after the screen request ends |
| Memory and concurrency settings | Each large job gets its own container, so one cannot starve another |
| Alarm trigger and rule | The daily cleanup check |
| Short-lived file links | Large downloads go straight from storage |

## Server parts

| Part | Type | Memory | Job |
|---|---|---|---|
| `me`, `programs`, `config` | Web | 256 MB | User, websites, environments and settings |
| `investigations` | Web | 256 MB | Create, run and follow investigations |
| `results`, `records` | Web | 1 GB | Show findings and log lines |
| `logfiles` | Web | 512 MB | List days, download links and live view |
| `storage` | Web | 256 MB | Saved data |
| `extract-run` | Background | 1 GB | Read one log |
| `correlate-run` | Background | 2 GB | Connect the logs |
| `cleanup` | Background | 512 MB | Remove old data |

## Techniques that keep it fast

- **Jumping into today's log.** The live file is searched for your start time, so only that part is read, even when the file is many gigabytes.
- **Stopping early.** An earlier day's compressed file is read only until your window ends.
- **Filtering while reading.** Only matching lines are stored.
- **Compressing.** Saved lines take a fraction of the space.
- **Paging.** Screens load one page of results at a time.

Limits, and the `.env` values that change them, are listed under [For architects](roles/architects.md#limits-and-settings-you-can-change).
