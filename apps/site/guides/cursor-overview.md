---
title: "Cursor in 2027: Grok Build features, pricing and limits"
description: Cursor, now called Grok Build, in 2027: what changed in 2026, how the weekly usage pool works, what the plans cost, its security record, and who it fits.
kind: Explained
date: 2026-12-09
checked: 2026-12-09
author: andrian
---

Cursor is a coding agent with its own editor. On 30 November 2026 it became **Grok Build**, after SpaceX completed its acquisition of the company in August. The editor, your agent sessions and third-party models work as before, according to the announcement, but plans are now sold as part of The X Subscription, with a weekly usage pool.

This guide covers what Cursor is now, what changed in 2026, how its usage pool and plans work, its security record and how it compares with other tools. Every fact about Cursor comes from Cursor's and Grok's own pages (pricing, docs, changelog and blog), checked on 9 December 2026.

## What Cursor is now, and what changed in 2026

Cursor started as an AI code editor built on VS Code. In 2026 it became mostly an agent: Cursor's homepage now calls it "your coding agent for building ambitious software". The main changes this year, from its changelog and blog:

- **New owner and name.** Cursor's blog announced on 14 August 2026 that it had been acquired by SpaceX. On 30 November it was renamed Grok Build: the editor is now "the Grok Build desktop app", and the Grok Build terminal app gets Cursor's agent harness. From 7 December, you mention `@Build` instead of `@Cursor` in Slack, GitHub, Linear and Jira.
- **Own models.** The weekly pool covers Grok 4.7, Grok 4.6, Grok 4.5 and Composer 2.5. Cursor published a technical report on Composer 2 in March.
- **Auto mode by router.** Since July, Auto mode picks models through Cursor Router.
- **Cloud agents grew up.** Cloud agents now start 3 times faster (August), run in their own machines, can use self-hosted machines (September), and since November can build and publish live apps.
- **Code hosting.** Origin, Cursor's own Git hosting with GitHub sync, opened in early beta on paid plans in August, followed by an app marketplace in October.
- **More places to work.** An iPad app (July), remote control of local agents from iOS (October), voice chat with agents (November), and agents in Slack, Teams and GitHub pull requests (December).

## The weekly usage pool

Every paid plan includes a weekly pool of usage for Cursor's own models, shared with Grok Chat and the rest of The X Subscription. Premium has 4 times Plus's usage, Super 15 times and Ultra 50 times. Unused usage does not roll over. When the pool runs out you wait for the reset, pay from prepaid credit or upgrade.

Third-party models, from Anthropic, OpenAI, Google and others, are never in the pool. On Premium and up they are billed at the model's API list price from the first request. Plus cannot use them at all, and has no Auto mode, Cloud Agents, Bugbot, Origin or own API keys.

## Pricing

Cursor has a free plan with limited usage, then Plus at $8 a month, Premium at $30, Super at $100 and Ultra at $200, or $80, $300, $1,000 and $2,000 billed yearly. Teams seats are $30, $100 or $200 a month per person, and third-party models on teams carry an extra Grok Build Token Rate of $0.25 per million tokens. Each plan also includes Grok and X features, and existing Cursor plans, such as Pro and Pro+, continue unless you change them.

For every plan and limit, see [Cursor pricing in 2027](/guides/cursor-pricing/).

## Security and privacy

Cursor holds a SOC 2 Type II attestation and ISO/IEC 27001 and 42001 certifications. Privacy Mode is available on every plan; with it on, Cursor says it does not train on your data and has zero data retention agreements with its model providers. With it off, Cursor may store and use code data to improve its features, so check the setting.

One incident in the autumn is worth knowing about. On 29 October, a maliciously modified copy of Anthropic's coding agent extension was available in Cursor's extension marketplace for about 11 hours, with a backdoor; Cursor says at most 5,000 users may have received it. Cursor's 13 November update says Privacy Mode prompts and code were not affected. If you installed that extension on 29 October, read [Cursor's security notice](https://cursor.com/blog/claude-code-extension-security-notice).

## Cursor vs alternatives

- **Windsurf:** another agent-first editor; see [Windsurf pricing in 2027](/guides/windsurf-pricing/).
- **Bolt.new:** builds and runs full apps in the browser, no editor to install; see [Bolt.new pricing in 2027](/guides/bolt-new-pricing/) and [Bolt alternatives](/guides/bolt-alternatives/).
- **v0:** builds React and Next.js UI; see [v0 alternatives in 2027](/guides/v0-alternatives/).
- **Lovable** and **Replit:** build and host full apps from a chat; see [Lovable in 2027](/guides/lovable-overview/) and [Replit in 2027](/guides/replit-overview/).

Whatever you build it with, the result still has to look like your design. A [DESIGN.md file](/guides/what-is-design-md/) and [rules for your agent](/guides/design-md-agents-md-rules/) keep Cursor's output on your colors, type and spacing. When a static site is done, [Static.app](https://static.app/) can publish it from the agent through its MCP server, but it serves static files only; see [Cursor pricing](/guides/cursor-pricing/#publish-what-you-build) for that and other hosts.

## Who Cursor fits, and who should skip it

- **Fits if** you mostly use Cursor's own models, which are the ones the weekly pool covers.
- **Skip it if** you mostly want third-party models: you pay $30 a month for Premium and then every request at API list price.
- **Skip it if** you do not want a subscription bundled with Grok and X features.

## FAQ

### Is Cursor still available in 2027?

Yes, as Grok Build. Cursor was renamed on 30 November 2026, after SpaceX bought the company. The editor becomes the Grok Build desktop app, and Grok's announcement says the IDE, agent sessions and third-party models work as before.

### Is Cursor free?

There is a free plan with limited usage. Paid plans start at $8 a month for Plus, but Plus has no third-party models, Auto mode or cloud agents.

### Do I have to switch my old Cursor Pro plan?

No. Grok's docs say existing Cursor plans continue unless you change or cancel them. If you switch, eligible plans are cancelled with a prorated refund, except subscriptions bought through the App Store.

### Does Cursor train on my code?

Not with Privacy Mode on: Cursor says it does not train on your data then, and has zero data retention agreements with its providers. With Privacy Mode off, it may store and use code data to improve its features.
