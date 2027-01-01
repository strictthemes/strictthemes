---
title: "Cursor in 2027: Grok Build features, pricing and limits"
description: Cursor, now called Grok Build, in 2027: what changed in 2026, how the weekly usage pool works, what the plans cost, its security record, and who it fits.
kind: Explained
date: 2026-12-09
checked: 2027-01-01
author: andrian
---

Cursor is an AI coding agent with its own editor, for developers who want an agent working inside their code. It has a free plan with limited usage, and paid plans from $8 a month (Plus) to $200 a month (Ultra). On 30 November 2026 it became **Grok Build**, after SpaceX completed its acquisition of the company in August. The editor, your agent sessions and third-party models work as before, according to the announcement, but plans are now sold as part of The X Subscription, with a weekly usage pool.

This guide covers what Cursor is now, what changed in 2026, how its usage pool and plans work, its security record, what users say and how it compares with other tools. Every fact about Cursor comes from Cursor's and Grok's own pages (pricing, docs, changelog and blog), checked on 10 December 2026 and re-read on 1 January 2027; the section on user opinions is the exception and is labelled.

## What Cursor is now, and what changed in 2026

Cursor started as an AI code editor built on VS Code. In 2026 it became mostly an agent: Cursor's homepage now calls it "your coding agent for building ambitious software". The main changes in 2026, from its changelog and blog:

- **New owner and name.** Cursor's blog announced on 14 August 2026 that it had been acquired by SpaceX. On 30 November it was renamed Grok Build: the editor is now "the Grok Build desktop app", and the Grok Build terminal app gets Cursor's agent harness. Since 7 December, you mention `@Build` instead of `@Cursor` in Slack, GitHub, Linear and Jira.
- **Own models.** The weekly pool covers Grok 4.7, Grok 4.6, Grok 4.5 and Composer 2.5, plus Grok 5 Beta for accounts in its limited beta. Cursor published a technical report on Composer 2 in March.
- **Auto mode by router.** Since July, Auto mode picks models through Cursor Router.
- **Cloud agents grew up.** Cloud agents now start 3 times faster (August), run in their own machines, can use self-hosted machines (September), and since November can build and publish live apps.
- **Code hosting.** Origin, Cursor's own Git hosting with GitHub sync, opened in early beta on paid plans in August, followed by an app marketplace in October.
- **More places to work.** An iPad app (July), remote control of local agents from iOS (October), voice chat with agents (November), and agents in Slack, Teams and GitHub pull requests (December). On 16 December Grok Build added Windows virtual machines for cloud agents and custom role-based access, and on 17 December Mac virtual machines and an Android emulator.

## The weekly usage pool

Every paid plan includes a weekly pool of usage for Cursor's own models, shared with Grok Chat and the rest of The X Subscription. Premium has 4 times Plus's usage, Super 15 times and Ultra 50 times. Unused usage does not roll over. When the pool runs out you wait for the reset, pay from prepaid credit or upgrade.

Third-party models, from Anthropic, OpenAI, Google and others, are never in the pool. On Premium and up they are billed at the model's API list price from the first request. Plus cannot use them at all, and has no Auto mode, Cloud Agents, Bugbot, Origin or own API keys.

## How much does Cursor cost?

Cursor costs $0 on the free plan, then $8 a month for Plus, $30 for Premium, $100 for Super and $200 for Ultra, or $80, $300, $1,000 and $2,000 billed yearly. The monthly prices were re-read on Grok's pricing page on 10 December 2026; that page does not show yearly prices, so treat the yearly figures as from Cursor's earlier pages. Teams seats are $30, $100 or $200 a month per person (Plus is not available for teams), and eligible third-party models on teams and Enterprise carry an extra Grok Build Token Rate of $0.25 per million tokens on top of API pricing. Each plan also includes Grok and X features, and existing Cursor plans, such as Pro and Pro+, continue unless you change them.

The free plan has limited Agent and Chat usage and no third-party models. Plus adds Grok Chat and the Grok Build agent with its own models; Premium adds cloud agents, automations and code hosting, with 4 times Plus's usage.

For every plan and limit, see [Cursor pricing in 2027](/guides/cursor-pricing/).

## How do I cancel Cursor?

You can cancel any time, but at least 24 hours before the renewal date to avoid another charge, according to Grok's pricing page; prices exclude tax and are subject to change. On a free trial, Cancel Trial in Settings, Usage & billing ends it early, which removes the remaining trial credit, and the trial cannot be restarted. Refunds follow the Invoices and refunds policy, and prepaid credit you have already spent is not refundable. To avoid surprise charges, keep Auto Top-up off or set a monthly additional usage limit; a cap does not stop a task that is already running.

## Is Cursor safe? Security and privacy

Cursor holds independent security attestations, but it had one serious breach in autumn 2026. Cursor holds AIUC-1 (since 13 August 2026), ISO/IEC 27001:2022 and ISO/IEC 42001:2023 certifications, and a SOC 2 Type II attestation. Privacy Mode is available on every plan; with it on, Cursor says it does not train on your data and has zero data retention agreements with its model providers. With it off, Cursor may store and use code data to improve its features, so check the setting.

One incident in the autumn is worth knowing about. On 29 October, a maliciously modified copy of Anthropic's coding agent extension was available in Cursor's extension marketplace for about 11 hours, with a backdoor; Cursor says at most 5,000 users may have received it. Cursor's 13 November update says the extension came out of a wider breach. An attacker got a key Cursor had issued to Fireworks and copied coding agent traces from sessions without Privacy Mode, for fewer than 0.05% of users. Less than 0.01% of customers had API credentials exposed. The attacker also reached archived source code repositories, support data and emails, including some credentials users had sent to Cursor's support team. Read the [incident update](https://cursor.com/blog/security-incident-update) if you use Cursor without Privacy Mode or have sent it credentials. If you installed that extension on 29 October, read [Cursor's security notice](https://cursor.com/blog/claude-code-extension-security-notice).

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

## What users say about Cursor

These are public opinions, not our own. We read the 24 reviews visible on the first page of Cursor's [Trustpilot page](https://www.trustpilot.com/review/cursor.com), dated May to December 2026. Trustpilot reviews are individual, unverified opinions and the counts below are of what we read, not a rating. People who write a review tend to have a problem to report, so complaints are likely over-represented.

**What users praise**
- On Trustpilot, 3 of the 24 reviews (August, October and November 2026) say the tool itself is good, even where they criticise billing and support.

**What users complain about**
- Unexpected charges: 14 of the 24 Trustpilot reviews (May to December 2026) describe upgrades they did not request, double billing or invoices after cancelling.
- Support: 13 of 24 (October to December 2026) say replies were automated or slow, or that refunds were refused.
- Usage limits: 5 of 24 (October to December 2026) say the weekly allowance ran out within a day or a few hours.

## FAQ

### Is Cursor still available in 2027?

Yes, as Grok Build. Cursor was renamed on 30 November 2026, after SpaceX bought the company. The editor becomes the Grok Build desktop app, and Grok's announcement says the IDE, agent sessions and third-party models work as before.

### Is Cursor free?

Yes, Cursor has a free plan, but with limited Agent and Chat usage and no third-party models. Paid plans start at $8 a month for Plus, but Plus has no third-party models, Auto mode or cloud agents.

### Is Cursor safe to use?

Cursor holds AIUC-1, ISO/IEC 27001 and 42001, and SOC 2 Type II, and Privacy Mode is available on every plan. It had a breach in autumn 2026, described above: a malicious extension in its marketplace on 29 October, and coding agent traces copied from fewer than 0.05% of users who did not have Privacy Mode on.

### Does Cursor work with other AI models?

Yes, on Premium and above. Third-party models are billed at the model's API list price from prepaid credit and are not part of the weekly pool; Free and Plus cannot use them.

### Do I have to switch my old Cursor Pro plan?

No. Grok's docs say existing Cursor plans continue unless you change or cancel them. If you switch, eligible plans are cancelled with a prorated refund, except subscriptions bought through the App Store.

### Does Cursor train on my code?

Not with Privacy Mode on: Cursor says it does not train on your data then, and has zero data retention agreements with its providers. With Privacy Mode off, it may store and use code data to improve its features.
