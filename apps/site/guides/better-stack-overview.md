---
title: "Better Stack in 2027: uptime, on-call, logs, pricing, limits"
description: What Better Stack, formerly Better Uptime, does for uptime, on-call, status pages and logs, 2026 changes, a pricing summary, security, and who should skip it.
kind: Explained
date: 2026-12-09
checked: 2027-01-01
author: andrian
---

Better Stack, formerly Better Uptime, is an uptime, on-call and incident platform for teams that want alerts and escalation as well as monitoring, with logs, metrics and error tracking in the same account. The free plan costs $0 and covers 10 monitors and heartbeats and a status page. Paid uptime is priced per responder, at $29 a month billed yearly or $34 monthly, with unlimited phone and SMS alerts.

This guide covers the uptime and incident side: what Better Stack monitors, what changed in 2026, a summary of its pricing, its security claims and how it compares with a few alternatives. Every fact about Better Stack comes from its own pages (pricing, uptime, docs, changelog, security and status pages), checked on 1 January 2027. Prices for the alternatives come from their own pricing pages.

## What Better Stack does, and what changed in 2026

- **Monitors:** HTTP and keyword, TCP and UDP ports, POP3, IMAP and SMTP, SSL, domain expiry, DNS, ping, heartbeats and Playwright checks in a real Chrome browser. By default each monitor is checked from at least 4 locations, and an incident opens only after a check fails from at least 3.
- **Check frequency:** as often as every 30 seconds on paid accounts, and every 3 minutes on the free plan.
- **On-call and alerts:** schedules, escalation, and unlimited phone call and SMS alerts on paid plans.
- **Status pages** on a custom subdomain, with subscribers and paid add-ons for branding removal, passwords and SSO.
- **Logs, metrics and errors** in the same account, billed by volume. Logs start with 3 GB a month included, then $0.15 per GB ingested in the US.

The changes in 2026, from its changelog:

- **AI SRE** investigates every incident as it opens (1 October) and can open a fix on GitHub or GitLab (9 September).
- **Plugins for AI coding assistants,** one in October and one for Codex on 19 November.
- **Native iOS and Android apps** (15 October).
- **Better Stack Cloud** (1 December), managed Kubernetes and databases.
- **A command-line tool** (18 December) that manages servers, telemetry, incidents and on-call from a terminal.

## Incident history

Better Stack's own status page lists these incidents from August 2026 to 1 January 2027:

- **27 December:** status pages degraded for about 20 minutes. Better Stack said it would revisit its DDoS protection.
- **2 November:** the dashboard was unavailable at times for some users, for under 10 minutes.
- **21 October:** a false alarm. It sent incorrect downtime notifications for single-region monitors for about 40 minutes.
- **3 to 6 September:** logs and metrics in the Europe region were delayed after a migration. Better Stack said no data was lost.
- **20 August:** telemetry performance was degraded.

## How much does Better Stack cost?

The uptime free plan costs $0 and covers 10 monitors and heartbeats, 1 status page, and Slack and email alerts. A responder license is $29 a month billed yearly, or $34 monthly, with unlimited phone and SMS alerts, 10 monitors and 10 heartbeats included. Extra monitors, heartbeats, status pages and status page features such as white-labelling ($208 a page a month billed yearly) are add-ons. Playwright browser checks are $1 per 100 minutes, and Better Stack says most products carry a 60-day risk-free guarantee. For every plan, add-on and worked example, see [Better Uptime pricing in 2027](/guides/better-stack-uptime-pricing/).

## Security

Better Stack says it is SOC 2 Type 2 compliant, stores data in EU data centres by default that are ISO 27001-certified, and is not HIPAA compliant.

## Better Stack vs alternatives

- **Pulsetic:** monitoring and status pages without the platform. Team is $19 a month for 50 monitors at 30-second checks, 100 SMS or call alerts and a white-label status page, where Better Stack charges $208 a page a month, billed yearly, for white-label. It has no on-call schedules or logs.
- **UptimeRobot:** a free plan with 50 monitors, and Team at €35 a month with 3 seats (shown in euros on its pricing page). See the [UptimeRobot overview](/guides/uptimerobot-overview/).
- **Pingdom:** transaction checks and real-user monitoring from 100+ probe servers, from €14.33 a month billed yearly (shown in euros on its pricing page). See the [Pingdom overview](/guides/pingdom-overview/).

## Who Better Stack fits, and who should skip it

- **Fits if** you run on-call rotations and want unlimited phone and SMS alerts: that is what the responder license includes.
- **Fits if** you want uptime checks, incidents and logs in one account.
- **Skip it if** you need a white-label status page on a small budget: it is $208 a page a month billed yearly, or $250 monthly.
- **Skip it if** you only watch a few client sites and never need on-call rotations.
- **Skip it if** you need HIPAA compliance.

## FAQ

### Is Better Stack free?

Yes, for 10 monitors and heartbeats, one status page and Slack and email alerts, checked every 3 minutes. Phone and SMS alerts need a paid responder license.

### How much does Better Stack cost?

A responder license is $29 a month billed yearly or $34 monthly, with unlimited phone and SMS alerts. Extra monitors, heartbeats and status page features are add-ons.

### Is Better Stack the same as Better Uptime?

Yes. Better Uptime was renamed Better Stack, and its uptime monitoring is now part of a wider platform with logs, metrics and incident management.

### Is Better Stack secure?

It says it is SOC 2 Type 2 compliant, with EU data centres that are ISO 27001-certified by default, but it is not HIPAA compliant.

### Does Better Stack have AI features?

Yes. Its AI SRE investigates incidents as they open, using your logs, metrics and traces, and is billed by usage. It also has plugins for AI coding assistants, Codex among them.
