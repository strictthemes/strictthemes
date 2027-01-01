---
title: "Windsurf pricing in 2027: now Devin Desktop"
description: What Windsurf costs in 2027, now that it is called Devin Desktop. The Free, Pro, Max and Teams plans, how the daily and weekly usage allowance works, and what extra usage costs.
kind: Pricing
date: 2026-11-19
checked: 2027-01-01
author: andrian
---

Windsurf costs $0 on Free, $20 a month on Pro, $200 a month on Max and a flat $80 a month on Teams. It has a new name: Cognition renamed it Devin Desktop on 2 June 2026, and windsurf.com now sends you to devin.ai. Cognition's announcement and FAQ say plans and pricing stay the same.

This guide is for developers who use Windsurf or are choosing a coding agent. The screenshot below is dated 19 November 2026. We re-read Devin's pricing page, the Devin Desktop FAQ and the rename announcement on 10 December 2026. We re-read the pricing page and its FAQ again on 1 January 2027: prices are unchanged, the FAQ now says what the Teams fee covers and that Max can buy extra usage, and there is a new Free with ChatGPT offer. On 10 December we corrected two things: Max's allowance refreshes weekly, not daily and weekly, and the free model on Pro is called only "a free SWE model" on the pricing page, not SWE-2.

![Devin's pricing page for individuals, with Free at $0, Pro at $20 and Max at $200 a month.](/guides/windsurf-pricing/devin.jpg "Devin pricing for individuals, 19 November 2026")

## TL;DR

- **Windsurf is now Devin Desktop,** renamed on 2 June 2026. It arrives as an update, and your plan, pricing, extensions and settings carry over. Devin Local replaces the Cascade agent.
- **Free is $0,** with a light quota for agents, limited models, and unlimited Tab completions and inline edits.
- **Pro is $20 a month,** with higher quotas including frontier models, cloud agents (Devin Cloud) and a free SWE model.
- **Max is $200 a month,** with much higher quotas and Devin Bots.
- **Teams is a flat $80 a month** for up to 100 members, with SSO. The $80 is added to the team's shared on-demand credits each month.
- **Free with ChatGPT is $0** with no card: Devin runs on your ChatGPT plan, with $200 of cloud credit for 30 days and Devin Bots, and it needs a connected GitHub account.
- **Usage refreshes daily and weekly on Pro, weekly on Max.** Past it, on either plan, you keep working on on-demand credits at API pricing.

## Windsurf (Devin Desktop) plans in 2027

| | Free | Pro | Max | Teams | Enterprise |
| --- | --- | --- | --- | --- | --- |
| Price | $0 | $20 a month | $200 a month | $80 a month, flat | Custom |
| Members | 1 | 1 | 1 | Up to 100 | Unlimited |
| Tab completions | Unlimited | Unlimited | Unlimited | Unlimited | Unlimited |
| Models | Limited | Full, including frontier models | Full | Full | Full |
| Cloud agents | No | Yes | Yes | Yes | Yes |
| Devin Bots | No | No | Yes | Yes | Yes |
| Extra usage | No | On-demand credits at API pricing | On-demand credits at API pricing | Shared on-demand credits, topped up by admins | Custom |

Pro, Max and Teams can also use your ChatGPT plan. Teams adds multiplayer sessions, SAML or OIDC single sign-on, centralized billing, cost controls with 3 usage tiers and a Slack support channel. Enterprise adds SCIM, role-based access, deployment in your own cloud and dedicated account support.

**Teams is a flat fee, not per seat.** Devin's page says "Teams is self-serve at a flat $80/month", and its Teams card describes "shared on-demand credits for up to 100 members". Its FAQ says the subscription is added to the team's shared on-demand credits each month, and usage beyond that draws from on-demand credits that admins top up. Each member also gets 2 concurrent sessions in Free mode.

## How usage works

Devin's pricing page says Pro's usage allowance refreshes daily and weekly, and Max's refreshes weekly. Teams has no per-member allowance: every member draws on shared on-demand credits. The cost of each message depends on the model, the size of the task and how much reasoning it needs. Devin says most users will never hit their limits.

If you do, you can buy extra usage, which is consumed at API pricing. To make the allowance last, Devin's FAQ suggests shorter, more precise prompts, and smaller models for routine work: mini models and open source models use less.

The page does not publish the allowance in tokens or messages, so you cannot work out in advance how far $20 goes. Check your usage in the app during the first week.

## What changed when Windsurf became Devin Desktop?

Cognition's announcement of 2 June 2026 lists these changes, and says the plan, pricing, extensions and other features remain the same:

- **Agent Command Center** is the default view, showing local and cloud agents on a board.
- **Devin Local** replaces Cascade as the main local agent. Cognition said the legacy Cascade agent would stay available until 1 July 2026, so it should now be gone.
- **Third-party agents** can run inside the editor through the Agent Client Protocol.
- **JetBrains:** the Windsurf plugin for JetBrains IDEs is in maintenance mode, and newer JetBrains releases can break it. The FAQ points to Devin over ACP instead.
- **Accounts:** legacy Windsurf plan users can still manage settings at windsurf.com, and legacy Windsurf Enterprise plans keep working.

## Is Windsurf cheaper than Cursor?

At the entry paid tier, Windsurf Pro is $20 a month and Cursor Premium is $30, though Cursor also has an $8 Plus plan with its own models only. The bigger difference is third-party models. Windsurf Pro includes frontier models from the major labs in its quota. Cursor's plans do not: on Premium and up, third-party models are billed at API list price from the first request. See [Cursor pricing in 2027](/guides/cursor-pricing/).

For teams, the two are not like for like. Windsurf Teams is a flat $80 that goes into shared on-demand credits, with more usage bought as credits. Cursor Teams is $30 or more per seat, and each seat comes with its own weekly usage pool. Compare what your team would actually use, not the headline price.

## Publish what you build

A coding agent can build a site quickly. Putting it online at an address you can share is a separate step. If what you built is static HTML, CSS and JavaScript, these hosts serve it without a server:

| Host | Price | Custom domain | Metered | How an agent publishes |
| --- | --- | --- | --- | --- |
| Static.app | From $6 a month, or $60 a year | Yes | No, unlimited traffic | API, GitHub Action or MCP server |
| Cloudflare Pages | Free plan | Yes | No bandwidth limit listed | Command line or Git |
| GitHub Pages | Free with public repositories | Yes | Soft limit of 100 GB a month | Git push |

### Static.app

[Static.app](https://static.app/) hosts static sites at a flat monthly price. You upload a ZIP or a folder, and the site is live with SSL. It has an API, a GitHub Action and an MCP server, so a coding agent can publish to it directly. Starter is $6 a month, or $60 a year, for 2 sites and 500 MB of storage. Medium is $12 a month for 7 sites and 3 GB. Large is $18 a month for 30 sites and 10 GB. Every paid plan lists unlimited traffic, a custom domain, forms and analytics.

![Static.app's pricing page, with a 7-day free trial, and the Starter plan at $5 a month when billed yearly.](/guides/windsurf-pricing/static-app.jpg "Static.app's pricing page, shown with yearly billing, 18 November 2026")

What it does not do: it runs no server code, so an app with server rendering or an API will not work there. There is no free plan, only a 7-day trial on a free subdomain. It does not build from Git. And 500 MB of storage on Starter is small for an image-heavy site.

**Good for:** landing pages, portfolios and client sites built with an agent that need a fixed bill and a custom domain.

### Cloudflare Pages

[Cloudflare Pages](https://pages.cloudflare.com/) has a free plan with 500 builds a month, 20,000 files per site and 25 MiB per file. Its docs say requests for static files are free and unlimited.

![The Cloudflare Pages home page, headed Build and deploy full-stack applications instantly.](/guides/windsurf-pricing/cloudflare-pages.jpg "Cloudflare Pages, 18 November 2026")

**Good for:** developers who want free static hosting and are at home with Cloudflare's command line. See [Cloudflare Pages and Workers pricing in 2027](/guides/cloudflare-pages-pricing/).

### GitHub Pages

[GitHub Pages](https://pages.github.com/) serves a site from a GitHub repository, free for public repositories, with a soft limit of 100 GB of bandwidth a month. GitHub says it is not for sites mainly for commercial transactions or software as a service.

![The GitHub Pages documentation home page.](/guides/windsurf-pricing/github-pages.jpg "GitHub Pages documentation, 18 November 2026")

**Good for:** documentation and open source projects already on GitHub.

However you publish, check the live page against your design. [Put an agent-built page online, then check the live address](/guides/publish-and-check-live-page/) shows how. For other ways to build with AI, see [v0 alternatives in 2027](/guides/v0-alternatives/).

## Which Windsurf plan should you choose?

- **Trying it, or mostly using Tab completions:** Free.
- **Daily coding with frontier models:** Pro at $20.
- **Heavy agent use, several sessions at once, or Devin Bots:** Max at $200.
- **A team:** Teams at a flat $80 a month, which becomes shared credits, plus any top-ups. Set a cost-control tier before you invite everyone.
- **A company that needs SCIM or its own cloud:** Enterprise.

## FAQ

### Is Windsurf now called Devin Desktop?

Yes. Cognition renamed Windsurf to Devin Desktop on 2 June 2026. It is built on the Windsurf IDE and arrives as an update, and your plan, pricing, extensions and settings carry over. The Windsurf plugin for JetBrains IDEs still exists but is in maintenance mode.

### How much does Windsurf cost?

Free is $0, Pro is $20 a month and Max is $200 a month. Teams is a flat $80 a month for up to 100 members. Enterprise is priced on request.

### Did Windsurf's pricing change with the new name?

No. Devin Desktop's FAQ says your current plan continues to work as it does today, including legacy Windsurf Enterprise plans.

### What happens when I reach my Windsurf usage limit?

On Pro and Max, once the allowance is used up you keep working with on-demand credits, consumed at API pricing. The allowance also refreshes on its own: daily and weekly on Pro, weekly on Max.

### Is Windsurf Teams priced per user?

No. Devin's pricing page describes Teams as a flat $80 a month for up to 100 members, and its FAQ says the $80 is added to the team's shared on-demand credits each month. Usage beyond that draws from credits admins top up.

### Does Windsurf include frontier models?

Pro and higher plans include access to frontier models from the major AI labs and leading open source models, within the plan's usage allowance. The free plan has limited model availability.
