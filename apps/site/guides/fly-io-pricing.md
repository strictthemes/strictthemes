---
title: "Fly.io pricing in 2027: machines, volumes and the free plan"
description: What Fly.io costs in 2027. Its Free, Developer and Team plans, machine prices by size, volumes, bandwidth by region, IP addresses, support, and how to keep a bill low.
kind: Pricing
date: 2026-11-19
checked: 2027-01-01
author: andrian
---

Fly.io has four plans: Free, Developer (no fee, usage only), Team at $250 a month with $150 of usage included, and Enterprise. On every plan you pay for what you run: machines by the second, volumes by the GB you provision, and bandwidth by the GB that leaves Fly. The smallest machine, shared-cpu-1x with 256 MB of memory, is $2.19 a month if it runs all month. New accounts start on a Free plan: $1 of credit with no card, which expires after 7 days, and $5 of usage a month once you add a card.

This guide is for developers who deploy an app or an API to Fly, including apps built with a coding agent. We read every number below on Fly's pricing page and in its docs on 19 November 2026, and re-read them on 10 December 2026 and 1 January 2027. What changed by 10 December: the old "waived if under $5" rule is now a Free plan with $5 of usage a month, the free-trial limits are different, and reservation discounts are 10% to 30%. By 1 January Fly also had named plans (Free, Developer, Team and Enterprise), and the Free plan's overflow now lands on Developer. Machine, volume and bandwidth prices are the same. Prices are for Fly's default region, Ashburn in the United States. Other regions can cost a little more.

## TL;DR

- **You pay per machine, by the second.** A shared-cpu-1x machine with 256 MB is $2.19 a month if it never stops. A performance-1x machine with 2 GB is $33.
- **Stopped machines cost almost nothing.** You pay $0.15 per GB a month for their root filesystem, not for CPU or memory. Fly's auto-stop feature uses this.
- **Volumes are $0.15 per GB a month,** billed on the size you provision, even when no machine uses them.
- **Bandwidth out is $0.02 per GB in North America and Europe,** and up to $0.12 in Africa and India. Inbound is free.
- **The Free plan gives $5 of usage a month once you add a card.** A very small app can stay inside it. Past $5, the organization moves to the Developer plan and the whole month is billed at standard rates.
- **Team is $250 a month with $150 of usage included,** Standard support, up to 2,500 machines and unlimited users. Developer has no fee, no spending cap, up to 100 machines and 3 users.
- **Without a card you get $1 of credit for 7 days,** and machines stop after 5 minutes of continuous running. When the credit runs out you cannot create new resources until you add a card.

## Fly.io machine prices

These are the monthly prices on Fly's pricing page for a machine that runs all month. Fly bills by the second, so a machine that runs half the month costs about half.

| Machine | CPU | Memory | A month |
| --- | --- | --- | --- |
| shared-cpu-1x | 1 shared | 256 MB | $2.19 |
| shared-cpu-1x | 1 shared | 512 MB | $3.69 |
| shared-cpu-1x | 1 shared | 1 GB | $6.70 |
| shared-cpu-2x | 2 shared | 512 MB | $4.39 |
| shared-cpu-2x | 2 shared | 2 GB | $13.39 |
| shared-cpu-4x | 4 shared | 1 GB | $8.78 |
| shared-cpu-8x | 8 shared | 2 GB | $17.55 |
| performance-1x | 1 dedicated | 2 GB | $33.00 |
| performance-2x | 2 dedicated | 4 GB | $66.00 |
| performance-4x | 4 dedicated | 8 GB | $132.01 |
| performance-8x | 8 dedicated | 16 GB | $264.01 |
| performance-16x | 16 dedicated | 32 GB | $528.02 |

Fly also lists shared-cpu-6x and the even performance sizes in between. On 1 January 2027 Fly's page showed every row at the prices above. You can add memory to any machine at $6 per GB a month, up to 128 GB.

Shared CPUs are fine for most web apps and small APIs. Performance CPUs are dedicated cores, for work that keeps the CPU busy.

## Storage, bandwidth and IP addresses

| What | Price |
| --- | --- |
| Volumes | $0.15 per GB a month, on the provisioned size |
| Stopped machine root filesystem | $0.15 per GB a month |
| Volume snapshots | $0.08 per GB a month, first 10 GB free |
| Bandwidth out, North America and Europe | $0.02 per GB |
| Bandwidth out, Asia Pacific, Oceania, South America | $0.04 per GB |
| Bandwidth out, Africa and India | $0.12 per GB |
| Bandwidth in | Free |
| Dedicated IPv4 address | $2 a month |
| Static egress IP | $0.005 an hour, about $3.60 a month |
| SSL certificate | $0.10 a month per hostname, first 10 free; $1 a month per wildcard |

Every app gets a shared IPv4 address and IPv6 addresses at no charge. A dedicated IPv4 address is optional. Volumes are the line that catches people out: they are billed on the size you ask for, not what you use, and they keep billing when no machine is attached.

## The Fly.io Free plan and trial

Fly's free plan docs set these terms:

- **No card:** a one-time $1 credit that expires after 7 days. Machines stop after 5 minutes of continuous running. When the credit runs out, you cannot create new resources until you add a card.
- **With a card:** $5 of usage each month, with a fresh $5 on the 1st. It covers machines, volumes, data transfer and the $4 Managed Postgres Developer plan.
- **Limits:** 1 member, a personal organization only, up to 3 machines and 3 Sprites with no performance machines, volumes up to 5 GB each, and community support only.
- **When the $5 runs out,** the organization moves to the Developer plan automatically, and the whole month is billed at standard rates from the first cent. The Free plan limits are lifted.
- **Some things are free on every plan:** the first 10 GB of volume snapshots, the first 10 single-hostname SSL certificates, inbound data, a shared IPv4 address and IPv6.

The Free plan does not expire, but the $1 credit does. Fly's docs say accounts on its older plans, which it stopped offering in October 2024, keep the free allowances those plans included.

## Support, reservations and credits

**Support** is a separate monthly plan: Standard at $29, Premium at $199, and Enterprise from $2,500. Community support is free. The Team plan includes Standard support.

**Reservations** are a 12-month commitment. A regional reservation, paid 12 months upfront, is 30% off. A global reservation is 20% off if you pay upfront, or 10% off if you pay monthly. They make sense once you know what you run every month.

**Startups** can apply for credits. Fly's pricing page does not give an amount.

## How to keep a Fly.io bill low

Fly's own docs point to auto-stop: a machine that stops when no requests arrive, and starts again on the next one. While stopped, you pay only for its root filesystem. A low-traffic app spends most of the month stopped.

The other habits are plain ones. Pick the smallest machine that works and size up when you see it struggle. Delete volumes you no longer use, since they bill while detached. Skip the dedicated IPv4 address unless something needs it. And keep an eye on bandwidth from machines in Africa, India or Asia Pacific, where data leaving Fly costs two to six times more.

Fly's docs work through examples. A background worker on one shared-cpu-1x machine, running all month, is $2.21. Fly's Managed Postgres has a $4 Developer plan, which the Free plan's $5 can cover, and a Basic plan at $38 plus $0.28 per GB of storage, so a database is where a small bill grows. A small app with no managed database can stay inside the $5 of monthly usage on the Free plan.

## If your site is only static files

Fly runs servers, and its prices are built around them. A site that is only HTML, CSS and images does not need a machine. These hosts serve static files without one:

| Host | Price | Custom domain | Metered | Git needed |
| --- | --- | --- | --- | --- |
| Static.app | From $6 a month, or $60 a year | Yes | No, unlimited traffic | No |
| Cloudflare Pages | Free plan | Yes | No bandwidth limit listed | No, direct upload works |
| GitHub Pages | Free with public repositories | Yes | Soft limit of 100 GB a month | Yes |

### Static.app

[Static.app](https://static.app/) hosts static sites at a flat monthly price. You upload a ZIP or a folder, and the site is live with SSL. Starter is $6 a month, or $60 a year, for 2 sites and 500 MB of storage. Medium is $12 a month for 7 sites and 3 GB. Large is $18 a month for 30 sites and 10 GB. Every paid plan lists unlimited traffic, a custom domain, forms and analytics. It has an API, a GitHub Action and an MCP server, so a coding agent can publish to it.

![Static.app's pricing page, with a 7-day free trial, and the Starter plan at $5 a month when billed yearly.](/guides/fly-io-pricing/static-app.jpg "Static.app's pricing page, shown with yearly billing, 18 November 2026")

What it does not do: it runs no server code, so your API stays on Fly. There is no free plan, only a 7-day trial on a free subdomain. It does not build from Git. And 500 MB of storage on Starter is small for an image-heavy site.

**Good for:** a landing page or marketing site next to an app on Fly, with a fixed bill and forms built in.

### Cloudflare Pages

[Cloudflare Pages](https://pages.cloudflare.com/) has a free plan with 500 builds a month, 20,000 files per site and 25 MiB per file. Its docs say requests for static files are free and unlimited. You can connect a Git repository or upload a folder.

![The Cloudflare Pages home page, headed Build and deploy full-stack applications instantly.](/guides/fly-io-pricing/cloudflare-pages.jpg "Cloudflare Pages, 18 November 2026")

**Good for:** developers who want to pay nothing for static files and are at home in Cloudflare's dashboard. See [Cloudflare Pages pricing in 2027](/guides/cloudflare-pages-pricing/).

### GitHub Pages

[GitHub Pages](https://pages.github.com/) serves a site from a GitHub repository, free for public repositories. It has a 1 GB site size limit and a soft limit of 100 GB of bandwidth a month, and GitHub says it is not for sites mainly for commercial transactions or software as a service.

![The GitHub Pages documentation home page.](/guides/fly-io-pricing/github-pages.jpg "GitHub Pages documentation, 18 November 2026")

**Good for:** documentation and open source projects that already live on GitHub.

For other app hosts, see the [Heroku alternatives](https://bootstrap.build/articles/heroku-alternatives/) and [Render alternatives](https://bootstrap.build/articles/render-alternatives/) on bootstrap.build. To compare Render's plans with Fly's, see [Render pricing in 2027](/guides/render-pricing/), and for the others, [Heroku pricing](/guides/heroku-pricing/) and [Railway pricing](/guides/railway-pricing/).

## Is Fly.io right for you?

- **A small API or a side project:** yes. One shared-cpu-1x machine with auto-stop can stay inside the Free plan's $5.
- **An app with users in many regions:** yes, it is what Fly is built for. Budget for higher bandwidth outside North America and Europe.
- **A database you run yourself:** possible on a volume. Remember volumes bill on provisioned size and you manage backups.
- **A team that wants a support contract:** add Standard at $29 or Premium at $199, or take the Team plan at $250 a month, which includes Standard support and $150 of usage.
- **A site that is only static files:** a static host, such as Static.app or Cloudflare Pages, costs less and needs no machine.

Wherever you deploy, check the live page, not only the build. [Put an agent-built page online, then check the live address](/guides/publish-and-check-live-page/) shows how.

## FAQ

### Is Fly.io free?

Partly. New accounts start on a Free plan: $1 of credit with no card, which expires after 7 days, then $5 of usage a month once you add a card. The Free plan allows up to 3 machines and volumes up to 5 GB each. If usage passes $5, the organization moves to the Developer plan and the whole month is billed at standard rates.

### How much does Fly.io cost per month?

It depends on what you run. The smallest machine, shared-cpu-1x with 256 MB, is $2.19 a month if it runs all month. A performance-1x machine with 2 GB is $33. Volumes add $0.15 per GB a month, and bandwidth out is from $0.02 per GB.

### Does Fly.io charge for stopped machines?

Only for their root filesystem, at $0.15 per GB a month. You do not pay for CPU or memory while a machine is stopped.

### How much is Fly.io bandwidth?

Outbound data is $0.02 per GB in North America and Europe, $0.04 in Asia Pacific, Oceania and South America, and $0.12 in Africa and India. Inbound data is free.

### What happens when the Fly.io trial ends?

When the $1 credit runs out or 7 days pass, you cannot create new resources until you add a card. Without a card, machines also stop after 5 minutes of continuous running. Adding a card gives $5 of usage a month and lifts those limits.

### Does Fly.io charge for IP addresses?

Every app gets a shared IPv4 address and IPv6 addresses free. A dedicated IPv4 address is $2 a month. A static egress IP is $0.005 an hour, about $3.60 a month.
