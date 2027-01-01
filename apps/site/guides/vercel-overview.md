---
title: "Vercel in 2027: what it is, features, pricing and limits"
description: What Vercel is in 2027, what changed in 2026, the Hobby plan's non-commercial rule and limits, what Pro costs past its usage credit, lock-in and security.
kind: Explained
date: 2026-12-09
checked: 2027-01-01
author: andrian
---

Vercel is a hosting platform for web apps, especially Next.js, that deploys from a Git repository. It has a free Hobby plan, but only for personal, non-commercial use. Pro costs $20 a month for each seat that can deploy and includes $20 of usage credit, with usage billed on demand after that. Every push gets a preview address, and merging to main goes live.

This guide covers what Vercel is, what changed in 2026, the Hobby plan and its limits, what Pro costs once you use it, lock-in, security and the main alternatives. Every fact below comes from Vercel's own pages: its pricing page, docs, terms and blog, which we read on 10 December 2026 and again on 1 January 2027.

## What Vercel is, and what changed in 2026

Vercel is a hosting platform for web apps. You connect a repository. Vercel builds each push, gives every branch a preview URL and serves production from its CDN, with server functions for anything dynamic. The main changes in 2026, from its blog:

- **Flat Rate CDN** (September). Pro teams can pay for a traffic tier instead of per request and per GB, so a spike does not change the bill.
- **More than Next.js.** Any Dockerfile can run on Vercel (June), and Python is generally available (October). Fluid compute is billed by active CPU time.
- **Building blocks for agents.** Vercel Sandbox (January) and Workflows (April) are generally available, with AI SDK 7, Zero Data Retention on AI Gateway and Vercel Connect for credentials.
- **v0 and Vercel Agent.** A new v0 in February and a new Vercel Agent in July.
- **New tools in beta.** Vercel CI (October), Schedules (November) and Security Review (November).
- **Company.** Vercel bought Better Auth in July and completed ISO/IEC 42001 certification in November.

## Is Vercel free? The Hobby plan, and why it is not for client work

Yes, Vercel has a free Hobby plan, but it is not for commercial use. Vercel's terms say you may use Hobby only "for your personal or non-commercial use", and that Vercel may disable a Hobby deployment with or without notice. Hobby includes 100 GB of data transfer, 1 million CDN requests, 1 million function invocations and 4 hours of active CPU a month. You cannot buy more. In most cases, if you go over a limit, you wait 30 days.

## How much does Vercel Pro cost?

Pro is $20 a month for one seat that can deploy, with $20 of usage credit that expires at the end of the month, and Vercel notifies you at 75% of it. Each extra deploying seat is $20 a month, and viewers are free. Vercel's docs warn that with Auto Approval on, a commit author to a private repository can be added as a paid Developer seat without a confirmation step, so turn that setting off if you want to approve each seat. A paid Pro team also gets one free first-year domain on 16 eligible endings such as .app, .dev and .site; it renews at the standard rate. Past the credit, usage is billed on demand: active CPU from $0.128 an hour, function invocations at $0.60 per million, image transformations from $0.05 per thousand, and builds from $0.0035 per CPU minute. Password protection is $20 a month per project.

For CDN traffic, the pricing page now lists requests and data transfer on Pro as "Included in Flat Rate CDN". The Flat Rate CDN docs, last updated 16 December 2026, say Pro includes the lowest tier: 1 million requests and 1 TB a month. The paid tiers are $20 a month for 10 million requests, $100 for 50 million and $300 for 150 million. Vercel's changelog of 8 September 2026 says Flat Rate CDN is on by default for new Pro teams, and existing teams can switch it on from the billing page. Teams on on-demand pricing pay by region, from $2 per million requests and $0.15 per GB. Flat Rate CDN is meant for web apps and APIs, not bulk file or media delivery, which Vercel may move to its Flex CDN tier.

New Pro teams start with a $200 a month on-demand budget and alerts. You can lower it, and you can tell Vercel to pause every project when it is reached. The bill stops, but so do your sites.

For every plan detail, see [Vercel pricing in 2027](/guides/vercel-pricing/).

## How do I cancel or downgrade Vercel Pro?

In the dashboard, open Settings, then Billing, then Cancel Pro, then Cancel Pro Now. Vercel's Pro plan docs, last updated 14 December 2026, say that if the account has no other Hobby team, the Pro team is downgraded in place: its projects, stores and domains stay on it, so you don't need to move anything first. If a Hobby team already exists, the dialog merges it into the team you are downgrading and deletes it. Vercel removes every member except the owner who downgrades.

## Lock-in

Your code stays in your repository, and a plain Next.js or static app can be built and hosted elsewhere. Features that only exist on Vercel, such as Flat Rate CDN, Workflows or Sandbox, need replacing if you move.

## Security

Vercel lists SOC 2 Type 2, ISO 27001:2022 and ISO 42001 among its compliance standards. In September it published how it found and fixed a vulnerability in the libheif image library that reached Next.js image optimization, and it opened its bug bounty program to the public.

## Vercel vs alternatives

- **Static.app:** for sites that are only static files. A flat price from $6 a month with unlimited traffic and a custom domain, and an MCP server so a coding agent can publish to it. No server code and no Git builds.
- **Netlify:** the closest like-for-like, with Git deploys and previews. See [Netlify in 2027](/guides/netlify-overview/) and [Netlify pricing](/guides/netlify-pricing/).
- **Cloudflare Pages:** a free plan with unlimited static requests, and Workers for server code. See [Cloudflare Pages in 2027](/guides/cloudflare-pages-overview/) and [Cloudflare Pages pricing](/guides/cloudflare-pages-pricing/).

For a longer list, see the [Vercel alternatives](https://bootstrap.build/articles/vercel-alternatives/) and [Netlify vs Vercel](https://bootstrap.build/articles/netlify-vs-vercel/) on bootstrap.build. However you host, [check the live page against your design](/guides/publish-and-check-live-page/) after each deploy.

## Who Vercel fits, and who should skip it

- **Fits if** you want a preview URL for every branch and production deploys from your repository.
- **Skip it if** the site is commercial and only static files: a flat-price static host costs less than one Pro seat.
- **Skip it if** your team has many people who deploy: each deploying seat is $20 a month before usage.

## FAQ

### Can I use Vercel's free plan for a business site?

No, Hobby is limited to personal or non-commercial use. Vercel's terms limit the Hobby plan to personal or non-commercial use, and Vercel may disable Hobby deployments with or without notice. A client site or a company site needs Pro or another host.

### How much does Vercel Pro cost per month?

$20 a month for the first seat that can deploy, plus $20 for each extra deploying seat, with $20 of usage credit included. Usage beyond the credit is billed on demand, and new teams start with a $200 on-demand budget they can change.

### What is Vercel's Flat Rate CDN?

A Pro option, announced in September 2026, where you pay for a traffic tier instead of per request and per GB. Paid tiers are $20, $100 and $300 a month. If a month goes over your tier, Vercel moves you up from the next billing cycle.

### Can a Vercel bill get out of control?

It can grow with traffic and compute, which is why Vercel sets a default $200 on-demand budget with alerts. You can lower it and choose to pause all projects when it is reached.
