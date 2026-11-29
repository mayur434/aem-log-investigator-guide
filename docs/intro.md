---
slug: /overview
title: What this app does
---

<p className="lede">When a website is slow or failing, the answer is usually in the logs. This app helps you find it without downloading huge files or knowing how to read them.</p>

It works with Adobe Experience Manager as a Cloud Service (AEMaaCS) and opens inside Adobe Experience Cloud.

## The problem

An online store slows down during an evening sale. Visitors see errors. Everyone asks:

- **When** did it start and stop?
- **Where** was the delay: in front of the website, or inside it?
- **Who or what** caused the extra traffic?
- **What** can we tell the customer, with proof?

The records that answer this are called **logs**. There are several of them, each can be many gigabytes for one day, and the website keeps only about a week of them. Finding the right lines by hand takes hours and needs a specialist.

## What you get

| Without the app | With the app |
|---|---|
| Download large files and search them one by one | Pick a time window and the logs to read |
| Match lines across logs by hand | The app connects each visit across the logs |
| Only a specialist understands the result | Findings in plain words, with charts |
| Logs disappear after about a week | Saved results stay for as long as you keep them (10 days by default) |

![The overview of an investigation: findings in plain words, key numbers and charts](/img/overview.png)

## Who should read what

| You are | Start here | Then |
|---|---|---|
| Account manager or client | [For accounts and clients](roles/accounts-clients.md) | [Examples](examples.md) |
| Management | [For management](roles/management.md) | [Questions](faq.md) |
| Developer or support engineer | [Investigate a problem](use-the-app/investigate.md) | [For developers](roles/developers.md) |
| Architect | [For architects](roles/architects.md) | [Reading the results](use-the-app/results.md) |

## Three things to know

1. **Nothing runs by itself.** Logs are read only when you press **Run** or open them. The one scheduled task removes old saved data.
2. **You choose the logs.** Nothing is selected for you.
3. **It shows evidence, not guesses.** If a log you did not choose is needed to answer something, the app does not claim an answer.
