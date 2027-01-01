---
title: "Cursor pricing in 2027: now Grok Build, weekly usage"
description: What Cursor costs in 2027, now that it is called Grok Build and sold as part of The X Subscription. Free, Plus, Premium, Super, Ultra and Teams, the weekly usage pool, and how third-party models are billed.
kind: Pricing
date: 2026-11-19
checked: 2027-01-01
author: andrian
---

Cursor is now called Grok Build. SpaceX completed its acquisition of Cursor in August 2026, and on 30 November the editor was renamed the Grok Build desktop app. Grok's announcement says the editor, your agent sessions and third-party models work as before. Plans are sold as part of The X Subscription, one subscription for Grok, Grok Build and X, and cursor.com/pricing now redirects to Grok's pricing page. There are five individual plans: Free, Plus at $8 a month, Premium at $30, Super at $100 and Ultra at $200. Each paid plan includes a weekly pool of usage for Cursor's own models. Third-party models, from OpenAI, Anthropic, Google and others, are not in the pool: on Premium and up you pay their API list price from prepaid credit.

This guide is for developers who use Cursor or are choosing a coding agent. We read every number below on Grok's pricing page and in the Grok Build docs on 9 December 2026, and read the pricing page again on 10 December 2026 and 1 January 2027: the monthly prices and individual usage multiples are unchanged. That page shows monthly prices only, so the yearly prices below are not confirmed there, and its Teams tab shows seat prices of $30, $100 and $200 a month for Premium, Super and Ultra, as of 10 December 2026. For what Cursor is now and its security record, see [Cursor in 2027](/guides/cursor-overview/). If you are on an older Cursor plan, such as Pro or Pro+, it keeps working: see [the section on legacy plans](#if-you-are-on-a-legacy-cursor-plan).

![Grok's pricing page, where cursor.com/pricing now leads, with Free at $0, Plus at $8 and Premium at $30 a month.](/guides/cursor-pricing/grok-pricing.jpg "Grok's pricing page, 9 December 2026")

## TL;DR

- **Cursor is now Grok Build,** sold as part of The X Subscription, which also covers Grok and X features. Old Cursor plans keep working unless you switch.
- **How much is Cursor? $0 to $200 a month,** with Free, Plus, Premium, Super and Ultra tiers.
- **Plus is $8 a month,** with Cursor's own models only: no third-party models, no Cloud Agents, no own API keys.
- **Premium is $30 a month,** with 4 times Plus's usage, Cloud Agents, code review, and third-party models at API list price.
- **Super is $100 and Ultra $200,** with 15 and 50 times Plus's usage.
- **Usage refreshes weekly,** not monthly. When the pool runs out, you wait, pay from prepaid credit, or upgrade.
- **Third-party models are never in the pool.** On Premium and up they are billed at API list price from the first request.

## Cursor plans in 2027

| Plan | A month | A year | Usage pool | Third-party models |
| --- | --- | --- | --- | --- |
| Free | $0 | $0 | Limited | Not available |
| Plus | $8 | $80 | Base | Not available |
| Premium | $30 | $300 | 4 × Plus | API list price, from prepaid credit |
| Super | $100 | $1,000 | 15 × Plus | API list price, from prepaid credit |
| Ultra | $200 | $2,000 | 50 × Plus | API list price, from prepaid credit |
| Teams | $30, $100 or $200 per seat | Not listed | Matches the seat's tier | API list price, plus the Grok Build Token Rate |
| Enterprise | Custom | Custom | Pooled | API list price, plus the Grok Build Token Rate |

Prices exclude tax. Grok's pricing page shows monthly prices only; the yearly prices here are from earlier pricing pages and were not visible on 10 December. Annual billing is $80 a year for Plus, $300 for Premium, $1,000 for Super and $2,000 for Ultra, which saves up to two months a year.

**What each plan adds.** Plus runs Agent with Cursor's own models at fixed settings, with no Auto mode: medium effort, with Fast mode off. Premium adds Cloud Agents and Automations, code hosting on Cursor's Origin, code review with Bugbot, third-party models and Grok Bot. Super adds priority model access at peak times. Ultra adds the earliest access to new products and models.

**The X part.** Each plan also includes X and Grok features, such as Grok Chat, image generation and, from Plus up, a premium checkmark and fewer ads on X. If you only want a coding agent, you pay for these anyway.

## How Cursor's usage pool works

The Grok Build docs describe one pool of usage per paid plan. It covers Cursor's own models, named in its docs as Grok 4.7, Grok 4.6, Grok 4.5 and Composer 2.5, plus Grok 5 Beta for accounts in its limited beta. The pool is shared across everything on the subscription: Agent in the editor, the `grok` terminal app (formerly the Cursor CLI), Cloud Agents, Grok Bot and the Grok apps.

- **It refreshes weekly.** The docs say this means one heavy day does not use up your month. Unused usage does not roll over.
- **Models draw at different rates.** Your remaining usage and next reset date are shown in your editor settings and in the Grok dashboard.
- **When it runs out,** you can wait for the reset, keep going on prepaid credit at per-model rates, or upgrade. Cursor says requests are never downgraded in quality or speed.

**Prepaid credit** pays for two things: third-party models, and Cursor's own models beyond your weekly pool. You can top up by hand or turn on Auto Top-up. A monthly additional usage limit caps what you can spend, however much credit you hold. Cursor's help page says each top-up expires 365 days after purchase.

## Third-party models

Models from OpenAI, Anthropic, Google and others are not in the weekly pool on any plan. On Premium, Super and Ultra they are billed at the model's API list price from the first request, out of prepaid credit. Free and Plus cannot use them at all.

On individual plans, requests made with your own API key go to your provider's bill and do not touch your pool or credit.

So a developer who mostly uses Anthropic's or OpenAI's models in Cursor pays $30 a month for Premium, plus every request at list price. The pool only helps if you use Cursor's own models.

## Teams and Enterprise

Teams is priced per seat. Each member gets a Premium, Super or Ultra seat, at $30, $100 or $200 a month. Grok's Teams pricing says a Super seat has 3.5 times a Premium seat's usage, and an Ultra seat 12 times. You can mix tiers on one team. Plus is not available for teams. Teams adds centralized billing, usage analytics, team-wide privacy mode, SAML or OIDC single sign-on and a team marketplace for rules, skills and plugins.

**The Grok Build Token Rate** (called the Cursor Token Rate before the rename). On Teams and Enterprise, eligible third-party model requests carry an extra $0.25 per million tokens on top of the model's API price, including requests made with your own API key. It applies to input, output and cached tokens. It does not apply to Cursor's own models, to Cost mode, or to third-party models whose cache-read price is under $0.10 per million tokens on every pricing tier. Individual plans do not pay it.

Enterprise adds pooled usage across the organization, invoicing, SCIM, granular spend controls, audit logs and priority support.

## If you are on a legacy Cursor plan

The Grok Build docs call Hobby, Start, Pro, Pro+, Ultra, and Teams Standard and Premium seats legacy plans. They continue for existing customers, and switching to The X Subscription is optional. If you switch, eligible monthly and annual plans are cancelled with a prorated refund for unused time; a subscription bought through Apple's App Store is not cancelled or refunded that way. Legacy Teams seats were $40 a month for Standard and $120 for Premium. Their usage is split into two monthly pools: one for Cursor's models and one for third-party models at the provider's price. When you hit the limit, you turn on on-demand usage or upgrade. Usage resets monthly with your billing cycle, not weekly.

## Which Cursor plan should you choose?

- **Trying Cursor:** Free, with limited agent and chat requests.
- **Light use with Cursor's own models:** Plus at $8. Know that it has no third-party models, cloud agents or own keys.
- **Most developers:** Premium at $30, which Cursor itself recommends for new users. Budget extra if you prefer third-party models.
- **All-day agent use:** Super at $100, which Cursor recommends for daily agent users.
- **A team:** Teams seats at the tier each person needs. Count the $0.25 per million token rate on third-party models.
- **On an old Pro or Pro+ plan:** you do not have to move. Compare your monthly pools with the weekly ones before you switch.

## Publish what you build

A coding agent can build a site in minutes. Putting it online, at an address you can share, is a separate step. If what you built is static HTML, CSS and JavaScript, these hosts serve it without a server:

| Host | Price | Custom domain | Metered | How an agent publishes |
| --- | --- | --- | --- | --- |
| Static.app | From $6 a month, or $60 a year | Yes | No, unlimited traffic | API, GitHub Action or MCP server |
| Cloudflare Pages | Free plan | Yes | No bandwidth limit listed | Command line or Git |
| GitHub Pages | Free with public repositories | Yes | Soft limit of 100 GB a month | Git push |

### Static.app

[Static.app](https://static.app/) hosts static sites at a flat monthly price. You upload a ZIP or a folder, and the site is live with SSL. It has an API, a GitHub Action and an MCP server, so a coding agent in Cursor can publish to it directly; Static.app has [a page on hosting sites built with Cursor](https://static.app/cursor-hosting). Starter is $6 a month, or $60 a year, for 2 sites and 500 MB of storage. Medium is $12 a month for 7 sites and 3 GB. Large is $18 a month for 30 sites and 10 GB. Every paid plan lists unlimited traffic, a custom domain, forms and analytics.

![Static.app's pricing page, with a 7-day free trial, and the Starter plan at $5 a month when billed yearly.](/guides/cursor-pricing/static-app.jpg "Static.app's pricing page, shown with yearly billing, 18 November 2026")

What it does not do: it runs no server code, so a Next.js app with server rendering or an API will not work there. There is no free plan, only a 7-day trial on a free subdomain. It does not build from Git. And 500 MB of storage on Starter is small for an image-heavy site.

**Good for:** landing pages, portfolios and client sites built in Cursor that need a fixed bill and a custom domain.

### Cloudflare Pages

[Cloudflare Pages](https://pages.cloudflare.com/) has a free plan with 500 builds a month, 20,000 files per site and 25 MiB per file. Its docs say requests for static files are free and unlimited.

![The Cloudflare Pages home page, headed Build and deploy full-stack applications instantly.](/guides/cursor-pricing/cloudflare-pages.jpg "Cloudflare Pages, 18 November 2026")

**Good for:** developers who want free static hosting and are at home with Cloudflare's command line. See [Cloudflare Pages and Workers pricing in 2027](/guides/cloudflare-pages-pricing/).

### GitHub Pages

[GitHub Pages](https://pages.github.com/) serves a site from a GitHub repository, free for public repositories, with a soft limit of 100 GB of bandwidth a month. GitHub says it is not for sites mainly for commercial transactions or software as a service.

![The GitHub Pages documentation home page.](/guides/cursor-pricing/github-pages.jpg "GitHub Pages documentation, 18 November 2026")

**Good for:** documentation and open source projects already on GitHub.

However you publish, check the live page against your design. [Put an agent-built page online, then check the live address](/guides/publish-and-check-live-page/) shows how. For other coding tools, see [Windsurf pricing in 2027](/guides/windsurf-pricing/) and [Bolt.new pricing in 2027](/guides/bolt-new-pricing/), or compare them in [v0 alternatives in 2027](/guides/v0-alternatives/).

## FAQ

### How do I cancel Cursor?

Cancel at least 24 hours before the renewal date to avoid another charge, according to Grok's pricing page. Spent prepaid credit is not refundable; the trial and refund details are in [Cursor in 2027](/guides/cursor-overview/#how-do-i-cancel-cursor).

### Is Cursor free?

Yes, there is a Free plan with limited agent and chat requests, and no third-party models. Paid plans start at $8 a month.

### How much does Cursor cost?

Cursor has a free plan, then Plus at $8 a month, Premium at $30, Super at $100 and Ultra at $200. Teams seats are $30, $100 or $200 a month. Yearly billing is $80, $300, $1,000 or $2,000.

### Is Cursor now Grok Build?

Yes. SpaceX completed its acquisition of Cursor in August 2026, and on 30 November Cursor was renamed Grok Build. The editor is now the Grok Build desktop app, and in Slack, GitHub, Linear and Jira you mention @Build instead of @Cursor since 7 December.

### Why is Cursor part of The X Subscription?

The Grok Build docs say it is sold as part of The X Subscription, one subscription for Grok, Grok Build and X. Each plan includes X and Grok features alongside the coding tools.

### Does Cursor Plus include third-party models?

No. Plus includes Cursor's own models only. Premium and higher plans can use third-party models at the model's API list price, paid from prepaid credit.

### How often does Cursor's usage reset?

Weekly, on The X Subscription plans. Legacy Cursor plans such as Pro and Pro+ reset monthly with the billing cycle. Unused usage does not roll over on either.

### What happens when I hit Cursor's usage limit?

You can wait for the weekly reset, keep working from prepaid credit at per-model rates, or upgrade to a plan with a larger pool. Cursor says requests are not downgraded in quality or speed.

### What is the Cursor Token Rate?

It is now called the Grok Build Token Rate: an extra $0.25 per million tokens on eligible third-party model requests on Teams and Enterprise plans, on top of the model's API price, including requests with your own API key. Individual plans do not pay it.
