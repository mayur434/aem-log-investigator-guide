---
title: For developers
---

## You need

- Node.js 22 or newer and the Adobe I/O CLI (`aio`).
- An Adobe Developer Console project with App Builder.
- An **OAuth Server-to-Server** credential with the **Cloud Manager API**, whose product profile can see your programs.

Never commit `.env`, `.aio` or credential files.

## Set up and deploy

```bash
npm install
aio login
aio app use          # choose your project and workspace
npm test             # unit tests
npm run local        # the app with a fake Cloud Manager on your machine
aio app run          # local screens, real actions
aio app deploy       # publish to the selected workspace
```

Deploy creates a daily check that runs the cleanup when due.

## Check a deployment

1. Open the app from Experience Cloud and run a 30 minute investigation.
2. List recent runs with `aio rt activation list`.
3. Inspect a failed one with `aio rt activation get <id>`. A message about exhausted memory means the window is too large for the worker.

## Tests

| Command | Covers |
|---|---|
| `npm test` | Parsing, filters, reading, linking, actions, security settings |
| `npm run test:e2e` | The screens in a browser, with an automatic accessibility scan |
| `npm run test:matrix` | Every combination of logs a person can choose (all 31 subsets of the test logs, plus empty windows and conditions that keep nothing or something). It opens each one in a browser and checks every tab: the right tabs, no errors, nothing blank or stuck loading, no summary that contradicts the numbers, and an accessibility scan. It also opens every log in the Log files section |

`npm test` also runs a matrix: every combination of logs through every analysis section, and every filter field with every way of comparing it, for every log type, so the screens and the server always agree.

Automatic scans find only part of accessibility problems. Test with a keyboard and a screen reader too.
