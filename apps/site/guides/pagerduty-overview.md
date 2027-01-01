---
title: "PagerDuty in 2027: on-call, incidents, AI, pricing, limits"
description: What PagerDuty does for on-call, alerting and incident response, its 2026 changes and AI agents, both pricing models, security, outages, user views, and who should skip it.
kind: Explained
date: 2026-12-10
checked: 2027-01-01
author: andrian
---

PagerDuty is an on-call and incident management platform. It takes alerts from your monitoring tools, decides who is on call, and pages that person by phone, SMS, push or email, escalating if nobody answers. Its pricing page no longer shows a Free plan card, though its billing docs still describe free accounts. Professional costs $21 per user a month billed yearly, or $25 monthly. Larger teams buy the PD Reliability Platform, which starts at $2,800 a year.

This guide covers what PagerDuty does, what changed in 2026, its two pricing models, its outage record, its security claims, what users say, and how it compares with a few alternatives. Every fact about PagerDuty comes from its own pages (pricing, security, integrations, status page, engineering blog and investor news), checked on 10 December 2026 and re-read on 1 January 2027, unless another source is named.

## What PagerDuty does, and what changed in 2026

- **On-call schedules and escalation policies:** who gets paged, in what order, and what happens if they do not answer.
- **Notifications** by phone call, SMS, push to the iOS and Android apps, email, and chat in Slack and Microsoft Teams.
- **800+ integrations,** per its integrations page, so alerts can come from most monitoring, logging and cloud tools.
- **Signal Intelligence** (event grouping and noise reduction), **incident workflows**, **post-incident reviews**, **status pages**, **Live Call Routing** (a phone line that pages the on-call person) and **Runbook Automation.** On Professional, most of these are paid add-ons.
- **AI agents:** an SRE agent that investigates incidents, a Scribe agent that writes up what happens during an incident, and a Shift agent.

The changes in 2026:

- **Spring release** (12 March): the SRE agent, with early access for it as a virtual responder in the second quarter and as a fully autonomous responder in the second half, plus agent-to-agent MCP support for the SRE, Scribe and Shift agents.
- **New CEO** (effective 11 May): John DiLullo, formerly CEO of Deepwatch, succeeded Jennifer Tejada, who had led the company since 2016 and became Executive Chair ([PagerDuty investor news](https://investor.pagerduty.com/news/news-details/2026/PagerDuty-Appoints-John-DiLullo-as-Chief-Executive-Officer/default.aspx)).
- **Paige and the PD Reliability Platform** (3 November): its flagship product was renamed the PD Reliability Platform, it launched Paige, an AI agent for site reliability work whose permissions you set team by team, and it opened PD Labs for early features ([SiliconANGLE, 3 November 2026](https://siliconangle.com/2026/11/03/pagerduty-debuts-paige-ai-agent-with-renamed-pd-reliability-platform-and-pd-labs/)). New plan amounts on the pricing page date from the same day.

## Incident history

- **28 August 2025:** a failure in PagerDuty's Kafka message queue disrupted or delayed new incoming events for some customers in its US service regions from 3:53 to 10:10 UTC. Some events were rejected with 502 errors, and notifications, webhooks and chat integrations were degraded. PagerDuty says no accepted events or data were lost, but some customers got delayed notifications and duplicate webhooks during recovery ([PagerDuty engineering blog](https://www.pagerduty.com/eng/august-28-kafka-outages-what-happened-and-how-were-improving/)).
- **20 October 2025:** during the AWS US-EAST-1 outage, PagerDuty detected elevated notification failures just before 3:00 a.m. ET. It says its core incident notifications stayed resilient while it worked around the AWS problems ([PagerDuty engineering blog](https://www.pagerduty.com/eng/when-the-internet-blinked-how-pagerduty-stayed-resilient-during-the-october-20-outage/)).

Its status page at status.pagerduty.com lists each component separately, including notification delivery, the Events API, Live Call Routing and the mobile app, and showed all of them operational on 1 January 2027.

## How much does PagerDuty cost?

PagerDuty sells two kinds of plans, read on its pricing page on 1 January 2027.

**Incident Management plans,** for single teams, priced per user:

| Plan | Price | What it includes |
| --- | --- | --- |
| Professional | $21 per user a month billed yearly, or $25 monthly | On-call schedules, escalation policies, chat, post-incident reviews, and email, push, SMS and phone notifications |

On Professional, Signal Intelligence (sold under the AIOps name before), PagerDuty Advance (its generative AI features), Runbook Automation, Status Pages and Live Call Routing are bought separately.

The pricing page no longer shows a Free plan card, as of 1 January 2027. PagerDuty's billing docs still say free accounts can use 100 SMS and phone notifications a month, so existing free accounts appear to carry on; ask PagerDuty whether a new one can still be opened. Billed yearly, Professional saves $48 per user a year.

**PD Reliability Platform plans,** a yearly platform fee with seats, Signal Intelligence events and AI actions included:

| Plan | Platform fee | Seats | Events | AI actions |
| --- | --- | --- | --- | --- |
| Starter | $2,800 a year | 10, capped at 30 | 5,000 | 1,000 |
| Essential | $12,000 a year | 25, no cap | 25,000 | 5,000 |
| Plus | $48,000 a year | 50, no cap | 150,000 | 16,000 |
| Ultimate | Custom | 500, no cap | 1,500,000 | 160,000 |

Starter includes the GenAI agents, chat in Slack and Teams, several incident workflow types, post-incident reviews, internal and external status pages and up to 3 custom incident types. Essential adds 2,000 incident workflows, 2,000 Analytics API requests a day and 2 Live Call Routing lines. Ultimate adds 100 public and 100 private status pages and two-way ServiceNow sync. Extra seats, events, AI actions and call routing lines are sold as credit packs.

The page says the amounts shown apply from 3 November 2026, so plans bought earlier may include different amounts. It also offers extra AI actions free for the first year on Essential, Plus and Ultimate if you sign by 15 January 2027. Every plan offers a free trial.

## Security

PagerDuty says it has completed SOC 2 Type II examinations, holds ISO 27001 certification, and is FedRAMP authorized at the Low baseline. It runs separate US and EU service regions, so you can keep your data in the EU. Its security page did not mention HIPAA when we read it, so ask PagerDuty directly if you need it.

## What users say about PagerDuty

PagerDuty had no Trustpilot reviews on 10 December 2026, so these come from public Hacker News comments from 2026 that we read, paraphrased. They are a small sample, not a rating.

**Praise**

- Hacker News, June 2026: a former PagerDuty employee said its value is reliable delivery of alerts, and that rebuilding the phone, SMS, push and app side is much harder than rebuilding scheduling ([comment](https://news.ycombinator.com/item?id=48733154)).
- Hacker News, June 2026: a commenter said on-call logic is easy to rebuild, but mobile apps and SMS and email delivery are not, so for a small startup building its own is not worth it ([comment](https://news.ycombinator.com/item?id=48732524)).
- Hacker News, January 2026: a commenter uses PagerDuty on a spare Android phone kept as a dedicated on-call phone ([comment](https://news.ycombinator.com/item?id=46487133)).

**Complaints**

- Hacker News, February 2026: a commenter called per-seat price rises a cash grab and said its APIs are painful, with Terraform drift and identifiers that differ between the web app and the API ([comment](https://news.ycombinator.com/item?id=47090789)).
- Hacker News, February 2026: a commenter warned that switching costs for on-call tools are high once schedules and escalation chains are built, which leaves room for price rises ([comment](https://news.ycombinator.com/item?id=47088882)).
- Hacker News, January 2026: a small company said it moved off PagerDuty because it was too complex for them ([comment](https://news.ycombinator.com/item?id=46740472)).
- Hacker News, February 2026: a commenter said the PagerDuty Android app treated their de-Googled phone as rooted ([comment](https://news.ycombinator.com/item?id=47063626)).

## PagerDuty vs alternatives

- **Pulsetic:** monitoring and status pages without on-call schedules. It checks sites from up to 15 regions, confirms each failure from other regions, and alerts by email on every plan, with SMS, calls and chat on paid plans. The free plan covers 10 monitors and 3 status pages on your own domain, and Team is $19 a month for 50 monitors with 100 SMS or call alerts. It does not do escalation policies or rotations, so it suits teams that need to know a site is down rather than route the page. See the [Pulsetic overview](/guides/pulsetic-overview/).
- **Better Stack:** uptime monitoring, on-call and status pages in one account, priced per responder at $29 a month billed yearly, with unlimited phone and SMS alerts. See the [Better Stack overview](/guides/better-stack-overview/).
- **Opsgenie users:** Atlassian stopped selling Opsgenie on 4 June 2025, and its migration page now says Opsgenie can be used without interruption until end of support on 15 December 2027. Atlassian's own path is Jira Service Management, and its migration tool lets you run Opsgenie in parallel for 120 days ([Atlassian](https://www.atlassian.com/software/opsgenie/migration)). If you are moving anyway, PagerDuty, Better Stack and other on-call tools are the alternatives to compare.

For eight alternatives with prices for a 10-person team, see [PagerDuty alternatives in 2027](/guides/pagerduty-alternatives/).

## Who PagerDuty fits, and who should skip it

- **Fits if** alerts have to reach the right person at 3 a.m. and escalate when they do not answer, across several teams.
- **Fits if** you already use many monitoring tools: 800+ integrations route them all into one place.
- **Fits if** you need FedRAMP Low, or EU data residency.
- **Skip it if** you are one small team: the pricing page shows no Free plan, Professional starts at $21 a user, and add-ons push it higher.
- **Skip it if** you only need to know when your sites are down: an uptime monitor with SMS and call alerts costs less.
- **Skip it if** your budget is fixed: per-seat pricing and add-ons grow with your team.

## FAQ

### Is PagerDuty free?

Not on its pricing page any more. On 1 January 2027 the page showed no Free plan card, only Professional from $21 per user a month billed yearly. PagerDuty's billing docs still mention free accounts with 100 SMS and phone notifications a month, so ask PagerDuty whether you can still open one.

### How much does PagerDuty cost?

Professional is $21 per user a month billed yearly, or $25 monthly, before add-ons. The PD Reliability Platform starts at $2,800 a year for Starter, then $12,000 for Essential and $48,000 for Plus. Ultimate is custom.

### What is the PD Reliability Platform?

It is PagerDuty's flagship product, renamed on 3 November 2026. It bundles seats, event grouping, AI agents, incident workflows and status pages for a yearly platform fee.

### What is PagerDuty Paige?

Paige is PagerDuty's AI agent for site reliability work, launched on 3 November 2026. It helps investigate incidents, and each team sets how much it may do on its own.

### Is PagerDuty secure?

It says it has SOC 2 Type II reports, ISO 27001 certification and FedRAMP Low authorization, with separate US and EU service regions.

### What should Opsgenie users do?

Atlassian's migration page says Opsgenie can be used without interruption until end of support on 15 December 2027. Atlassian offers migration to Jira Service Management; PagerDuty and Better Stack are alternatives if you would rather switch tools.
