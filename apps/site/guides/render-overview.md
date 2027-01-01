---
title: "Render in 2027: what it is, features, pricing and limits"
description: What Render is in 2027, what changed in 2026, the free tier's sleep and database limits, the workspace plans and compute prices, reliability and security.
kind: Explained
date: 2026-12-09
checked: 2027-01-01
author: andrian
---

Render is a cloud host for web services, background workers, cron jobs, Postgres and Key Value, and static sites, all deployed from Git. It has a free tier for testing and hobby projects, and paid compute starts at $7 a month. On top of compute you pay a workspace plan: Hobby $0, Pro $25 a month or Scale $499 a month, flat rather than per member, which covers team features, bandwidth and build minutes.

This guide covers what Render is, what changed in 2026, the free tier's limits, the plans and compute prices, reliability, security and the main alternatives. Every fact below comes from Render's own pages: its pricing page, docs, changelog, blog and status feed, which we read on 10 December 2026 and again on 1 January 2027.

## What Render is, and what changed in 2026

You connect a repository, pick a service type and a compute size, and Render builds and runs each push, with single-service pull request previews on every workspace plan, Hobby included, and full-stack preview environments on Pro and up. The main changes in 2026, from Render's changelog and blog:

- **Funding** (17 February). Render's blog announced a $100 million raise at a $1.5 billion valuation.
- **Free services stay awake on WebSockets** (24 February). WebSocket messages now count as traffic, so a free service with an open socket does not spin down.
- **New workspace plans** (23 April). Pro at $25 a month flat replaced Professional at $19 per member, and Scale at $499 flat replaced Organization at $29 per member. Render said compute prices did not change. Old workspaces moved over on 1 August.
- **Workflows** (public beta 7 April, generally available 21 December) for long-running background jobs, with its own pricing.
- **Agent tools.** The MCP server can trigger deploys (17 July), with sign-in for coding agents such as Codex and Cursor (22 July), and can create Blueprints (November, alpha).
- **Bigger compute** (26 August), up to 12 CPUs and memory-heavy sizes, with new plan names such as `4c-32g`.
- **Sandboxes** (public beta 11 November), plus dedicated IPs, Postgres connection pooling, cheaper large Key Value plans and PostgreSQL 19.

## Is Render free?

Partly. Render's docs say free instances are for testing and hobby projects, not production. A free web service spins down after 15 minutes without inbound traffic and takes about a minute to wake. Each workspace gets 750 free instance hours a month, and free web services are suspended until the next month when they run out. A free service is a single instance with 512 MB of memory and no persistent disk, and rollbacks reach only the two most recent deploys. The filesystem is ephemeral, outbound email ports 25, 465 and 587 are blocked, and free Postgres is 1 GB, limited to one per workspace, has no backups, and expires 30 days after you create it, with 14 days to upgrade before Render deletes it.

## How much does Render cost?

Hobby is $0 a month with 5 GB of bandwidth and 500 build minutes, Pro is $25 a month with 25 GB and 1,000 minutes, and Scale is $499 a month with 1 TB and 5,000 minutes, each plus compute. Past the included amounts, bandwidth is $0.15 a GB and build minutes are $5 per 1,000. Hobby includes 2 custom domains, Pro 15 and Scale 25, then $0.25 a domain a month. Hobby has one team seat and 7 days of logs; Pro has unlimited seats and 14 days. Compute starts at $7 a month for 512 MB and less than one CPU, and $25 for 1 CPU and 2 GB, billed by the second. Paid Postgres starts at $6 a month.

You can cap what you spend on build minutes each month. The docs do not describe a cap on the whole bill. Since 18 November, each pull request in a stack can get its own preview, and each preview is billed at its compute plan, so automatic previews can raise a bill.

For worked examples of what a small app costs, see [Render pricing in 2027](/guides/render-pricing/).

## Is Render reliable and secure?

Render's status feed, which went back to mid-July when we read it, lists about twenty incidents between July and November 2026. Most were build and deploy problems or regional slowdowns, several caused by GitHub, Google Cloud or AWS. The longest Render explained itself was on 14 October: builds and deploys failed to start in every region for about 2 hours and 20 minutes in total, after a database migration during an upgrade of its job scheduler. Render's postmortem says running services were not affected. December had four more: free services did not spin up for about 4 hours on 18 December; some services in the Oregon region could not be reached from the internet for about 6 minutes on 19 December; and on 31 December point-in-time recovery backups for Postgres were turned off in every region from 04:52 to 19:27 UTC, with a fix for restores and logical backups still in progress that day.

Render's security page lists SOC 2 Type 2, ISO 27001 and HIPAA, which is available on Scale and Enterprise for a 20% compute premium.

## Render vs alternatives

- **Static.app:** if part of what you host is only static files, such as a marketing site. A flat price from $6 a month with unlimited traffic, where Hobby includes 5 GB. It runs no server code, so the API stays on Render.
- **Railway:** usage-based pricing per second of CPU and memory, with a similar Git-to-deploy flow. See [Railway pricing](/guides/railway-pricing/).
- **Fly.io:** priced per machine and closer to the metal, with more regions to choose from. See [Fly.io pricing](/guides/fly-io-pricing/).

For a longer list, see the [Render alternatives](https://bootstrap.build/articles/render-alternatives/) and [Render vs Railway](https://bootstrap.build/articles/render-vs-railway/) on bootstrap.build. However you host, [check the live page against your design](/guides/publish-and-check-live-page/) after each deploy.

## Who Render fits, and who should skip it

- **Fits if** you run an API, workers or cron jobs with Postgres and want them deployed from Git, with compute billed by the second.
- **Skip it if** you need a free app that answers instantly: free services sleep after 15 minutes.
- **Skip it if** your site is only static files with real traffic, where Hobby's 5 GB runs out fast.

## FAQ

### Is Render still free?

Partly. The Hobby plan is $0, static sites are free to deploy, and web services, Postgres and Key Value each have a free size. Free web services sleep after 15 minutes idle, and free Postgres expires after 30 days.

### How much does Render cost for a small app?

On Hobby, a service on the $7 instance with the $6 Postgres is about $13 a month, before any bandwidth over 5 GB. A team on Pro adds $25 a month.

### Did Render change its pricing in 2026?

Its workspace plans changed on 23 April 2026: Pro is $25 a month and Scale $499, flat, instead of a price per member. Render said compute prices stayed the same.

### Is Render reliable?

Render's status feed listed about twenty incidents from July to November 2026, mostly affecting builds and deploys rather than running services. In December a short Oregon outage hit running services, and Postgres point-in-time backups were off for most of 31 December.
