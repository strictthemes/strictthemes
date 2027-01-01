---
title: "Lovable in 2027: features, credits, pricing and limits"
description: What Lovable is in 2027, what changed in 2026, how build credits are charged, what each plan costs, who owns the code, and its April 2026 security incident.
kind: Explained
date: 2026-12-09
checked: 2027-01-01
author: andrian
---

Lovable is an AI app builder for people who want a working web app without writing the code: you describe it in a chat, it builds the front end, database and logins, and hosts the result on a lovable.app address. It has a free plan (5 build credits a day, up to 30 a month), and paid plans from $25 a month. In 2026 it raised a $400 million Series C, moved new projects to server rendering with TanStack Start, added a mobile app, a built-in security scanner and many payment providers, and had a security incident it disclosed in April.

This guide covers what Lovable does, what changed in 2026, how credits are charged, what the plans cost, who owns the code and its security record. Every fact about Lovable comes from Lovable's own pages (pricing, docs, changelog and blog), checked on 10 December 2026 and re-read on 1 January 2027; the section on user opinions is the exception and is labelled.

## What Lovable is, and what changed in 2026

Lovable turns a chat into a full web app: front end, database, logins and hosting. It has three modes: **Plan** to talk through a change, **Build** to make it, and **Chat** for questions. The main changes in 2026, from its blog and changelog:

- **Server rendering by default.** New projects use TanStack Start with server-side rendering since 13 May.
- **One credit balance.** Since June, building and running your apps draw on one balance.
- **Security scanning.** Automatic security checks on every change and a Security view (June, redesigned 8 December).
- **Mobile app.** Lovable for iOS and Android since 27 April.
- **Agent features.** Skills and subagents (May), app connectors (July), Lovable apps inside ChatGPT and other AI assistants (July), memory, drafts and automations (November).
- **Backend and payments.** Drizzle migrations and Postgres extensions for Lovable Cloud, Lovable creating your Supabase project for you (October), and payment providers including PayPal, Mollie, Adyen and Razorpay (October to December).
- **Company.** A $400 million Series C at a $13.3 billion valuation in August, partnerships with Salesforce and Microsoft, and two acquisitions (Sutro and the Radish AI team).

## How credits are charged

Lovable charges Build mode by how complex the request is. Its docs give examples: "Make the button gray" costs 0.50 credits, "Remove the footer" 0.90, "Add authentication" 1.20, and a landing page with images about 2 (the pricing page FAQ says 1.70). Plan mode costs 1 credit a message, plus any research it runs. Chat messages usually cost a fraction of a credit and come from a daily chat allowance first. A Build request you stop is charged for the work done so far.

Every plan, the free one included, gets 5 build credits a day. On Free they are capped at 30 a month. Paid plans add a monthly pack (100 credits on the cheapest Pro tier). Unused monthly credits roll over. On monthly plans they expire 2 months after they were issued; on yearly plans, 1 month after the yearly billing period ends. Top-ups last 12 months.

## How much does Lovable cost?

| Plan | A month | Credits a month | What it adds |
| --- | --- | --- | --- |
| Free | $0 | 5 a day, up to 30 | Git sync, private projects, hosting on lovable.app |
| Pro | From $25 ($21 billed yearly) | From 100, up to 10,000 | Custom domains, no Lovable badge, edit and download code |
| Business | From $50 ($42 billed yearly) | From 100, up to 10,000 | Team workspace, no model training on your content |
| Enterprise | Contact sales | Volume based | SCIM, audit logs |

Prices are from the USD plan tables in Lovable's docs; the pricing page shows the same plans in your local currency. SSO is on every plan, per the docs. Pro and Business are sold in the same credit tiers from 100 to 10,000 credits a month. Up to 800 credits, Business costs twice as much for the same credits: 200 credits are $50 on Pro and $100 on Business. Above that the gap narrows a little: 10,000 credits are $2,250 a month on Pro and $4,300 on Business. Yearly billing gives two months free. Credits cannot be refunded or redeemed for cash; after you cancel, you keep them until the billing period ends and then drop to Free, and unused paid credits return if you resubscribe before they expire. Hosting a published app is free on every plan, and workspaces can have unlimited members. Students and teachers get 50% off Pro for up to 12 months.

## Who owns the code

Lovable says "You own your code". Git sync with GitHub, GitLab, Bitbucket or Azure DevOps works on every plan, the free one included; downloading the code and editing it inside Lovable need Pro or higher. Apps are hosted by Lovable; deploying to your own AWS or Azure account is an Enterprise preview only.

If you take a finished site out of Lovable, you can host it yourself. If your site is plain HTML, CSS and JavaScript with no server code, it can go on [Static.app](https://static.app/), which serves static files only, or another static host; see [how to move a builder site to static HTML](/guides/move-builder-site-to-static-html/) and the [Lovable alternatives](https://bootstrap.build/articles/lovable-alternatives/) on bootstrap.build.

## Security and privacy

Lovable lists SOC 2 Type II, ISO 27001:2022 and AIUC-1. On Business and Enterprise it does not train models on your content; on Free and Pro you opt out in Account Settings.

In April 2026 Lovable disclosed that between 3 February and 20 April, the chat history and source code of **public** projects could be reached by any Lovable user who had the project's link. It says private projects and Lovable Cloud were not affected, and that it fixed the issue within two hours of the report. New projects have been private by default since November 2025. Read [Lovable's incident post](https://lovable.dev/blog/our-response-to-the-april-2026-incident) if you had public projects then.

Independent reporting tells the story differently. [The Next Web](https://thenextweb.com/news/lovable-vibe-coding-security-crisis-exposed) wrote on 21 April 2026 that a researcher had reported the flaw on 3 March, that Lovable fixed new projects but not older ones, and that projects created before November 2025 were affected. Weigh both accounts if you had public projects from that period.

## Lovable vs alternatives

- **Bolt.new:** also builds full apps in the browser; see [Bolt.new pricing](/guides/bolt-new-pricing/) and [Bolt alternatives](/guides/bolt-alternatives/).
- **Replit:** builds apps with its Agent and hosts them with their database; see [Replit in 2027](/guides/replit-overview/).
- **v0:** builds React and Next.js UI; see [v0 alternatives](/guides/v0-alternatives/).
- **Cursor (now Grok Build):** an editor with an agent, for people who want to work in the code; see [Cursor in 2027](/guides/cursor-overview/) and [Cursor pricing](/guides/cursor-pricing/).
- **Siter.io:** for marketing sites and portfolios rather than apps, with a visual editor and per-screen layouts.

Whatever builds it, the result should look like your design, not like every other generated app. A [DESIGN.md file](/guides/what-is-design-md/) and the [tells of generated UI](/guides/ai-slop-ui-tells/) help you check.

## Who Lovable fits, and who should skip it

- **Fits if** you want the front end, database, logins and hosting of a web app in one place.
- **Fits if** you want your code in GitHub, GitLab, Bitbucket or Azure DevOps from the free plan up.
- **Skip it if** you need to deploy to your own cloud: that is an Enterprise preview only.
- **Skip it if** you want a fixed monthly bill: Build mode costs vary with each request.

## What users say about Lovable

These are public opinions, not our own. We read the 23 reviews visible on the first page of Lovable's [Trustpilot page](https://www.trustpilot.com/review/lovable.dev), all dated October to December 2026. Trustpilot reviews are individual, unverified opinions and the counts below are of what we read, not a rating. People who write a review tend to have a problem to report, so complaints are likely over-represented.

**What users praise**
- Ease of use with no coding: 6 of the 23 reviews (November and December 2026).
- Real projects built, such as businesses, portfolios and websites: 5 of 23 (October and December 2026).
- Speed: 3 of 23 (October and December 2026).
- Design output: 2 of 23 (December 2026).

**What users complain about**
- Credits running out quickly or prices feeling high: 5 of 23 (December 2026), including daily limits slowing progress.
- Support and referrals: 2 of 23 (December 2026), one saying replies were only automated and one saying a referral was never credited.
- Content wrongly flagged: 1 of 23 (December 2026), a reviewer who says this blocks building.

## FAQ

### Is Lovable free?

Yes, with limits: 5 build credits a day, up to 30 a month, hosting on a lovable.app address with Lovable's badge, and Git sync. Custom domains, removing the badge and downloading code need Pro, from $25 a month.

### How much does one change cost in Lovable?

It depends on the request. Lovable's docs give examples from 0.50 credits for a small style change to about 2 credits for a landing page with images. Plan mode costs 1 credit a message.

### Do I own the code Lovable writes?

Lovable says you own your code. You can sync it to GitHub, GitLab, Bitbucket or Azure DevOps on any plan, and download it on Pro and up.

### How do I cancel Lovable?

Open Manage on your plan card in Workspace settings, Plans & credit usage, and choose Downgrade to free. You keep your credits until the billing period ends, then drop to Free. Credits are non-refundable.

### How much is Lovable Pro?

Lovable Pro is $25 a month for 100 credits ($21 a month billed yearly), with more credits in tiers up to 10,000 a month. Business starts at $50 a month for the same 100 credits.

### Was Lovable hacked?

In April 2026 Lovable disclosed that, between February and April, public projects' chat history and code could be reached by any Lovable user with the link. It says private projects and Lovable Cloud were not affected and the fix took under two hours.
