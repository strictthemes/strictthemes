---
title: "Netlify in 2027: what it is, features, pricing and limits"
description: What Netlify is in 2027, what changed in 2026, how credits are spent, what happens when they run out, plans and prices, Netlify Server and security.
kind: Explained
date: 2026-12-09
checked: 2027-01-01
author: andrian
---

Netlify builds and hosts sites from Git, the command line or a coding agent, with a preview for every pull request. It has a free plan with 300 credits a month, Personal at $9 a month with 1,000 credits, and Pro from $20 a month with 3,000 credits and unlimited members. Since September 2025, new accounts pay in credits: deploys, bandwidth, requests and compute all draw from the monthly allowance.

This guide covers what Netlify is, what changed in 2026, how credits are spent and what happens when they run out, the plans, security and the main alternatives. Every fact below comes from Netlify's own pages: its pricing page, docs and changelog, which we read on 10 December 2026 and again on 1 January 2027.

## What Netlify is, and what changed in 2026

Netlify connects to your repository, builds each push, gives every pull request a deploy preview, and serves the site from its CDN, with functions, forms and now a database for anything dynamic. The main changes in 2026, from its changelog:

- **New credit rates and free seats** (14 April). Pro no longer charges per seat, form submissions became free, bandwidth went from 10 to 20 credits per GB, compute from 5 to 10 credits per GB-hour, and web requests from 3 to 2 credits per 10,000.
- **Netlify Database** became generally available on 28 April.
- **Bigger Pro tiers** (July), with monthly credit tiers up to 20,000 and rollover on the larger ones.
- **Private by default** (28 July). New Free, Personal and Pro teams start with private projects.
- **Agent Runners.** Netlify's agent features added Ask mode, more models through its AI Gateway, connectors and visual edits to previews through the year, and an API in October.
- **Netlify Server.** In early access since 10 November. Netlify's changelog post of 8 December sets general availability for 7 January 2027, at 3 credits per GB-hour of reserved memory. Accounts created on or after 16 December 2026 pay for all usage, older accounts from 7 January.
- **Frameworks and tools.** Support for Astro 7, React Router 8, SvelteKit 3, TanStack Start 1.0 and Node.js 24 as the default for new sites, and a new dashboard in November.

## How do Netlify credits work?

Credits are a monthly allowance that deploys, bandwidth, requests and compute draw from, and a team that runs out is paused. Every production deploy costs 15 credits, 1 GB of bandwidth 20, and 10,000 web requests 2. Functions and other compute cost 10 credits per GB-hour, and AI inference 180 credits per $1 of model cost. Deploy previews, branch deploys, failed deploys and form submissions cost nothing.

When a team runs out, **every project it owns is paused** until the next billing cycle: visitors see "Site not available", forms stop and nothing deploys. On Free you cannot buy more credits, so you upgrade or wait. On Personal and Pro you can buy a pack or turn on auto recharge, which is off by default. Bought credits roll over.

## How much does Netlify cost?

Free is $0 with 300 credits a month and a hard limit. Personal is $9 a month with 1,000 credits, and Pro starts at $20 a month with 3,000 credits, tiers up to 20,000 and unlimited members. Enterprise is priced on request and adds a 99.99% SLA, SSO and SCIM. Free also includes the database and blob storage.

Every plan includes custom domains with SSL, unlimited deploy previews, functions and up to 500 projects. On Pro tiers of 5,000 credits or more, unused credits carry over for one month. Accounts created before 4 September 2025 can stay on their legacy plan. Netlify says moving to credits is permanent.

At the Pro pack rate a credit is about $0.0067, so a production deploy is about $0.10, a GB of bandwidth about $0.13 and 10,000 requests about $0.01. For credit packs and worked examples of what 300 or 1,000 credits cover, see [Netlify pricing in 2027](/guides/netlify-pricing/).

## Security

Netlify's security page lists SOC 2 Type 2, ISO 27001, ISO 27018, PCI DSS v4.0 and HIPAA. Through 2026 it published advisories when frameworks it hosts had vulnerabilities, such as Next.js, Nuxt, React Router and TanStack Start. In November it began asking for approval before building deploy previews from forks of public repositories.

## Netlify vs alternatives

- **Static.app:** for sites that are only static files. A flat price from $6 a month, unlimited traffic, a custom domain, and an MCP server so a coding agent can publish to it, with no meter to pause your site. It runs no server code and does not build from Git.
- **Vercel:** the closest like-for-like, strongest for Next.js. Its free plan is only for non-commercial use. See [Vercel in 2027](/guides/vercel-overview/) and [Vercel pricing](/guides/vercel-pricing/).
- **Cloudflare Pages:** a free plan with unlimited static requests, and Workers for server code. See [Cloudflare Pages in 2027](/guides/cloudflare-pages-overview/) and [Cloudflare Pages pricing](/guides/cloudflare-pages-pricing/).

For a longer list, see the [Netlify alternatives](https://bootstrap.build/articles/netlify-alternatives/) and [Netlify vs Vercel](https://bootstrap.build/articles/netlify-vs-vercel/) on bootstrap.build. However you host, [check the live page against your design](/guides/publish-and-check-live-page/) after each deploy.

## Who Netlify fits, and who should skip it

- **Fits if** you want a deploy preview for every pull request and a team of any size on Pro, which no longer charges per seat.
- **Skip it if** a paused site would hurt you and you do not want to watch a credit meter: one busy month on Free takes every site offline.
- **Skip it if** your site is only static files and you want a fixed bill.

## FAQ

### Is Netlify still free?

Yes. The free plan includes 300 credits a month, custom domains with SSL and unlimited deploy previews. It has a hard limit: you cannot buy more credits on Free, and when they run out every site on the account is paused until the next month.

### Why was my Netlify site paused?

Your team used up its monthly credits. Netlify pauses every project the team owns until the next billing cycle. On a paid plan you can buy a credit pack or turn on auto recharge. On Free you upgrade or wait.

### How many credits does a Netlify deploy use?

A production deploy uses 15 credits. Deploy previews, branch deploys and failed deploys use none.

### What changes with Netlify Server in 2027?

Netlify Server becomes generally available on 7 January 2027 and costs 3 credits per GB-hour of reserved memory, which Netlify's changelog (8 December 2026) works out as 3 credits an hour for a 1 GB instance, 6 for 2 GB and 12 for 4 GB. Instances stop after 5 idle minutes, and stopped instances use no credits. Accounts created on or after 16 December 2026 pay from the start, older accounts from 7 January. Usage comes out of your plan's credits first, then purchased credits. Free teams are never charged: when their credits run out, their projects are paused.
