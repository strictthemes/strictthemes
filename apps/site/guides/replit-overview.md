---
title: "Replit in 2027: Agent, credits, hosting and pricing"
description: What Replit is in 2027, what changed in 2026, how Agent credits and pay-as-you-go work, what the plans and app hosting cost, and who should skip it.
kind: Explained
date: 2026-12-09
checked: 2026-12-10
author: andrian
---

Replit is a cloud workspace where Replit Agent builds apps from a chat and the same apps are hosted, with their database, on Replit, for anyone from beginners to professional developers. It has no free plan for new users: Core costs $20 a month ($18 billed yearly) and includes $20 of credits, and Pro starts at $100 a month. In 2026 it cut its hosting prices, replaced the free Starter plan with a 3-day Core trial for new users, added a free Agent mode with a usage allowance, and launched agents that work on company codebases.

This guide covers what Replit does, what changed in 2026, how credits and pay-as-you-go work, what the plans and hosting cost, and its security record. Every fact about Replit comes from Replit's own pages (pricing, docs and blog), checked on 10 December 2026; the section on user opinions is the exception and is labelled.

## What Replit is, and what changed in 2026

Replit started as an online code editor. Today it is mostly Replit Agent: you describe an app, the Agent builds it, and Replit publishes it with its database and logins. Its docs say Agent can build "web apps, mobile apps, data dashboards, and AI-powered tools". The main changes in 2026, from its docs and blog:

- **Agent modes.** Agent runs in **Free Mode**, **Power Mode** or **Max Mode**, with Auto routing on Core and Pro. Free Mode has an allowance that refreshes every five hours, within weekly limits. Power Mode replaced the old Economy Mode at the same price.
- **No more free plan for new users.** Replit's docs say the Starter plan "is no longer available to new builders"; eligible users get a 3-day Core trial instead.
- **Cheaper hosting.** From 1 August, Replit cut its cloud prices: Autoscale compute from $3.20 to $0.60 per million units, requests from $1.20 to $0.40 per million, outbound data from $0.10 to $0.05 per GiB and database storage from $1.50 to $0.35 per GiB a month.
- **Model routing.** Intelligent model routing (August) picks a model for each request.
- **Work beyond one app.** Databricks integration (September), Bring Your Own Cloud (October), Cloud Agents for company codebases (October), a Monitoring Agent (October), and Missions, groups of agents working to a budget (November).
- **Company.** Replit announced it is acquiring Atta in September and a partnership with Microsoft in November.

## How credits and pay-as-you-go work

One credit balance pays for everything on Replit: building with Agent, publishing, database operations and data transfer. Core includes $20 of credits a month; Pro starts at $100. Agent work beyond the free allowance uses what Replit calls effort-based pricing: "The Agent will spend more credits as it works longer", so a complex request costs more than a simple one. Replit asks for confirmation before a paid action starts.

When the credits run out, you buy a credit pack or pay for the extra at pay-as-you-go rates. Monthly credits reset on your renewal date; on Pro, unused credits roll over for two months. You can set budget limits and alerts.

## How much does Replit cost?

| Plan | A month | Billed yearly | Credits a month | What it adds |
| --- | --- | --- | --- | --- |
| Core | $20 | $18 a month | $20 | Free Mode usage, unlimited workspaces, AI integrations, 5 collaborators |
| Pro | From $100 | From $90 a month | From $100, with higher tiers | 15 collaborators, 28-day database rollback, premium support |
| Enterprise | Custom | Custom | Custom | SSO, SCIM, audit logs |

Pro has larger credit tiers, up to $2,000 a month billed yearly. Prices are before tax. Replit's pricing page says yearly billing is up to 10% off, and also lists Pro tiers of $215, $425, $825 and $2,000 a month without saying how many credits each includes. Core's Free Mode allowance is up to 30 hours of chat and 60 projects.

**Hosting a published app** is billed from the same credits. Static sites are free to host, with data transfer at $0.05 per GB. Autoscale apps pay $0.60 per million compute units and $0.40 per million requests, and, on Replit's deployment pricing page read on 10 December 2026, no separate base fee: publishing costs come out of your monthly credits first, and usage fees apply once the credits are used up. Older Replit pages listed a base fee of $1 or $2 a month for Autoscale, so check your billing before you publish. A Reserved VM, always on, starts at $15 a month for a shared 0.5 vCPU with 2 GB, and $35 for a dedicated vCPU with 4 GB; larger dedicated sizes are $50 (2 vCPU, 8 GB) and $130 (4 vCPU, 16 GB).

## Who owns the code

Your code lives in your Replit project. You can connect a GitHub or GitLab repository, import it, and send changes back as pull requests. Custom domains can be added to a published app, and Replit can also sell you a domain.

If what you built is a static site, you can also host it outside Replit: [Static.app](https://static.app/) publishes a folder or ZIP at a flat monthly price, but runs no server code, and [Glitch alternatives](/guides/glitch-alternatives/) compares other places to host a small project. For other builders, see the [Replit alternatives](https://bootstrap.build/articles/replit-alternatives/) on bootstrap.build.

## Security and privacy

Replit says it holds a SOC 2 Type II certification. On Enterprise, Replit does not use your content to train its models; Pro users can opt out in their settings. In October Replit published an advisory on several third-party vulnerabilities, said it applied fixes at its firewall, and contacted the owners of apps that needed republishing.

## Replit vs alternatives

- **Lovable:** builds full web apps from a chat, with credits charged by request complexity; see [Lovable in 2027](/guides/lovable-overview/).
- **Bolt.new:** builds and runs apps in the browser; see [Bolt.new pricing](/guides/bolt-new-pricing/) and [Bolt alternatives](/guides/bolt-alternatives/).
- **v0:** builds React and Next.js UI; see [v0 alternatives](/guides/v0-alternatives/).
- **Cursor (now Grok Build):** an editor with an agent, for people who want to work in the code; see [Cursor in 2027](/guides/cursor-overview/) and [Cursor pricing](/guides/cursor-pricing/).

Whatever builds it, the result should look like your design. A [DESIGN.md file](/guides/what-is-design-md/) and the [tells of generated UI](/guides/ai-slop-ui-tells/) help you check.

## Who Replit fits, and who should skip it

- **Fits if** you want an app built, hosted and backed by a database in one place, paid from one credit balance.
- **Skip it if** you want a free plan: new users get a 3-day Core trial, then Core at $20 a month.
- **Skip it if** you need to know your bill in advance: Agent work and hosting are both billed by usage.

## What users say about Replit

These are public opinions, not our own. We read the 23 reviews with visible text on Replit's [Trustpilot page](https://www.trustpilot.com/review/replit.com), dated June to December 2026. Trustpilot reviews are individual, unverified opinions and the counts below are of what we read, not a rating. People who write a review tend to have a problem to report, so complaints are likely over-represented.

**What users praise**
- A strong first experience that later declined: 7 of 23 reviews (September and December 2026) say it was great at the start, which is praise with a caveat.
- The cloud editor as a coding tool, for learning to code, running Python and cloud development: 4 of 23 (December 2026).
- Building sites and apps from prompts: 2 of 23 (November and December 2026).
- Friendly support staff, even where they could not fix the problem: 2 of 23 (July and September 2026).

**What users complain about**
- Unexpected or excessive charges, including top-ups, repeat charges and billing after cancelling: 8 of 23 (October to December 2026).
- Being locked out of projects or features unless they upgrade, or the free tier being removed: 8 of 23 (November and December 2026).
- An unreliable Agent that ignores instructions or introduces errors: 7 of 23 (June to December 2026).
- Code tools being hidden in favour of AI prompting: 6 of 23 (December 2026).
- Support that is bot-heavy or cannot escalate: 4 of 23 (July to December 2026).

## FAQ

### Is Replit free?

Not for new users. Replit's docs say the free Starter plan is no longer available to new builders; eligible users get a 3-day Core trial. Core is $20 a month, or $18 a month billed yearly, and includes $20 of credits.

### How much does Replit Agent cost?

Core and Pro include a Free Mode allowance that refreshes every five hours. Beyond that, Agent work is paid from your monthly credits and then at pay-as-you-go rates, and longer, more complex requests cost more.

### How much does it cost to host an app on Replit?

Static sites are free to host, with data transfer at $0.05 per GB. Autoscale apps pay per compute and per request, and an always-on Reserved VM starts at $15 a month. Hosting is paid from the same credits as Agent work.

### How do I cancel Replit?

Replit's pricing page lists cancellation and refunds in its FAQ, but the answers were not visible when checked, so check the page before relying on a specific term. Reviewers on Trustpilot (October to December 2026) mention billing that continued after they cancelled, so confirm in your billing settings that the subscription has ended.

### Does Replit train on my code?

On Enterprise, Replit says it does not use customer content to train its models. Pro users can opt out in their settings.
