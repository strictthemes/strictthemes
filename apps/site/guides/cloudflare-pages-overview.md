---
title: "Cloudflare Pages in 2027: features, limits and Workers"
description: What Cloudflare Pages is in 2027, what changed in 2026, why Cloudflare now points new projects to Workers, what stays free, the limits, reliability and security.
kind: Explained
date: 2026-12-09
checked: 2027-01-01
author: andrian
---

Cloudflare Pages hosts static sites and full-stack apps on Cloudflare's network, from Git, from a direct upload or from the command line. It is free for static files: requests are free and unlimited on every plan, with 500 builds a month on the free plan. Server code is billed as Cloudflare Workers, free up to 100,000 requests a day and from $5 a month beyond that. The change that matters most for 2027 is not a price. Cloudflare's Pages docs now say: "For new static sites and full-stack applications, start with Cloudflare Workers."

This guide covers what Pages is, what changed in 2026, how Pages and Workers compare, what stays free, the limits, reliability, security and the main alternatives. Every fact below comes from Cloudflare's own pages: its docs, changelog, blog and status page, which we read on 1 January 2027.

## What Cloudflare Pages is, and what changed in 2026

Pages connects to a GitHub or GitLab repository, builds each push, gives each branch a preview URL, and serves the result from Cloudflare's network. You can also skip the build and upload a finished folder. Server code runs as Pages Functions, which are Workers underneath. The main changes in 2026, from Cloudflare's changelog:

- **More files on paid plans** (23 January). Sites on paid plans can have up to 100,000 files, up from 20,000, once you turn the higher limit on.
- **Fewer wasted builds** (11 August). Pages skips queued builds that a newer commit has replaced.
- **Spending limits** (13 November). You can set a limit that blocks new Workers invocations, or only sends an email, at a threshold you choose.
- **30-day retention** (19 November). Pages now deletes deployments after 30 days, except the 100 most recent and the current production deployment. Preview links to deleted deployments stop working.
- **A new command-line tool** (8 December). Cloudflare's `cf` CLI reached 1.0, and its docs call it the recommended default for all Cloudflare projects.
- **The steer to Workers.** The Pages overview, last updated 28 November, tells new projects to start with Workers. We found no end date for Pages, and Pages still gets changelog entries.

## Should I use Cloudflare Pages or Workers in 2027?

Use Workers for a new project, because Cloudflare's Pages docs, updated 28 November 2026, say to start there. Existing Pages projects keep working, and we found no deprecation notice.

Cloudflare's docs say Workers supports most of what Pages does and is its main platform for applications. On price they are the same idea: static asset requests are free and unlimited on both, and server code is billed as Workers.

Two differences are worth knowing. On the free plan, if a Worker is set to run before your static files, those requests get a 429 error once the free daily requests run out. And if you turn on Workers Caching, requests served from that cache, static files included, are billed like Worker requests.

Cloudflare has a guide for moving a Pages project to Workers.

## How much does Cloudflare Pages cost?

It costs nothing for static files and from $5 a month if your server code outgrows the free plan. Static file requests and bandwidth are free and unlimited on every plan. Server code gets 100,000 requests a day with 10 ms of CPU each on the free plan. Pages Functions count toward the same Workers quota: the docs' example splits the 100,000 free daily requests as 50,000 Functions and 50,000 Workers requests, and the count resets at midnight UTC. Workers Paid starts at $5 a month with 10 million requests and 30 million CPU ms included, then $0.30 per million requests and $0.02 per million CPU ms. A spending limit, added in November, can block new invocations once charges above the included usage pass a threshold you set. It excludes the $5 fee and can interrupt every Worker on the account.

Paid plans raise the build limit from 500 a month to 5,000 on Cloudflare Pro and 20,000 on Business. The free plan's other limits are in the FAQ below.

For the full list of limits and the Workers, KV and D1 rates, see [Cloudflare Pages and Workers pricing in 2027](/guides/cloudflare-pages-pricing/).

## Reliability and security

Cloudflare publishes detailed post-mortems. In 2026 it wrote them for a DNS resolver change in January, a route leak in January, and an outage on 20 February, when a cleanup task withdrew about 1,100 customer IP prefixes. Cloudflare puts the whole incident at 6 hours and 7 minutes. That post lists the CDN and other network products, not Pages or Workers. Its status page also shows smaller regional incidents, such as errors for Durable Objects and the services that depend on them in Paris on 9 December, resolved in about 20 minutes.

Cloudflare's Trust Hub names ISO 27001, ISO 27701, PCI DSS and SOC 2 Type II among its compliance programmes. Reports are available from the dashboard.

## Cloudflare Pages vs alternatives

- **Static.app:** for sites that are only static files, set up in the browser. A flat price from $6 a month, unlimited traffic, a custom domain, forms and analytics, and an MCP server so a coding agent can publish to it. It costs money where Cloudflare is free, runs no server code and does not build from Git.
- **Netlify:** builds from Git with previews and forms, but bills in credits, and the free plan pauses every site when they run out. See [Netlify in 2027](/guides/netlify-overview/) and [Netlify pricing](/guides/netlify-pricing/).
- **Vercel:** strongest for Next.js. Its free plan is only for non-commercial use. See [Vercel in 2027](/guides/vercel-overview/) and [Vercel pricing](/guides/vercel-pricing/).

For a longer list, see the [Cloudflare Pages alternatives](https://bootstrap.build/articles/cloudflare-pages-alternatives/) on bootstrap.build. However you host, [check the live page against your design](/guides/publish-and-check-live-page/) after each deploy.

## Who Cloudflare Pages fits, and who should skip it

- **Fits if** your site is mostly static files: requests for them are free and unlimited, with no bandwidth bill.
- **Start on Workers instead if** the project is new: Cloudflare says so, and serves static files on the same free terms.
- **Skip it if** you want forms, analytics and a domain set up for you without learning Cloudflare's dashboard and command line.

## FAQ

### Is Cloudflare Pages still free?

Yes, for static files. Cloudflare's docs say requests for static assets are free and unlimited on free and paid plans. You pay for server code above 100,000 requests a day, through Workers Paid from $5 a month.

### Is Cloudflare Pages being shut down?

We found no end date. Cloudflare's Pages docs, updated 28 November 2026, tell new static sites and full-stack apps to start with Workers, and Cloudflare has a migration guide. Pages still received changelog updates in November 2026.

### How long does Cloudflare Pages keep deployments?

Since 19 November 2026, 30 days, except the 100 most recent deployments and the current production deployment. Preview links to deleted deployments stop working.

### What are the Cloudflare Pages free plan limits?

500 builds a month, one at a time, 20,000 files per site, 25 MiB per file, 100 custom domains per project and 100 projects per account. Each build times out after 20 minutes.
