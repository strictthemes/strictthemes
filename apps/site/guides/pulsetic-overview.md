---
title: "Pulsetic in 2027: uptime, status pages, pricing, limits"
description: What Pulsetic does for uptime checks, status pages on your own domain, alerts, dependency and real-user monitoring, its plans and limits, and who should skip it.
kind: Explained
date: 2026-12-09
checked: 2027-01-01
author: andrian
---

Pulsetic is a hosted monitoring service for websites, APIs and scheduled jobs. It checks your sites from up to 15 regions, confirms every failure from another region before it alerts you, publishes status pages on your own domain, and adds real-user speed data, third-party dependency alerts and browser checks written in plain English. There is a free plan with 10 monitors, and paid plans run from $9 to $49 a month.

This guide covers what Pulsetic monitors, how its alerts and status pages work, its plans and limits, and how it compares with a few alternatives. Every fact about Pulsetic comes from its own pages (pricing, home, status pages, dependency monitoring, AI monitoring, API and MCP), checked on 9 December 2026. We found no changelog, security page, SOC 2 report or company address on pulsetic.com, so this guide makes no claim about them.

## What Pulsetic does

- **Uptime checks** for websites, API endpoints and IPv4 or IPv6 hosts, with keyword, SSL, port, TCP and ICMP ping monitoring on every plan, including Free.
- **Domain and SSL expiry.** Reminders come in the last 14 days before a domain or certificate expires, the last one the day before.
- **Heartbeats** for cron jobs and scheduled tasks: the job checks in, and you hear about it when it goes quiet.
- **Dependency monitoring.** You pick services from a catalogue of 4,300+, and Pulsetic emails you when a provider opens, updates or resolves an incident.
- **Real-user monitoring.** One script measures LCP, CLS, INP and FCP on real visitors, with no cookies and nothing stored on the visitor's device.
- **AI browser checks.** You describe a journey such as a login or a checkout in plain English, and Pulsetic runs it on a schedule.
- **Status pages** on your own domain, in one of 50 languages, with subscribers, incident updates and scheduled maintenance on paid plans.
- **An API and an MCP server** with 17 tools, so AI assistants and coding tools such as ChatGPT, Cursor and Windsurf can list monitors, open incidents and schedule maintenance. Both need a paid plan.

## Alerts

Pulsetic checks from up to 15 regions: New York, Ashburn, Toronto, Los Angeles, São Paulo, London, Paris, Nuremberg, Helsinki, Stockholm, Johannesburg, Bangalore, Singapore, Tokyo and Sydney. Free uses 3 of them and Solo 5. When a check fails, Pulsetic confirms it from other regions before any alert goes out. Email alerts are on every plan. Paid plans add SMS and phone calls, WhatsApp, Slack, Microsoft Teams, Discord, Telegram, Mattermost, SIGNL4, Zapier and webhooks.

## Status pages

Every plan, the free one included, can put a status page on your own domain with a CNAME record. Paid plans add your logo and colours, incident updates, scheduled maintenance, password protection and email subscribers, sent through your own SMTP or a provider such as Postmark, SES or Resend. Removing Pulsetic's branding needs Team or Organization, and single sign-on for private pages needs Organization.

## Pricing

| | Free | Solo | Team | Organization |
| --- | --- | --- | --- | --- |
| A month, billed monthly | $0 | $9 | $19 | $49 |
| A year, billed yearly | $0 | $90 | $190 | $490 |
| Monitors | 10 | 10 | 50 | 300 |
| Fastest check | 5 minutes | 60 seconds | 30 seconds | 30 seconds |
| Regions | 3 | 5 | 15 | 15 |
| Status pages | 3 | Unlimited | Unlimited | Unlimited |
| SMS and call alerts included | None | 30 | 100 | 200 |
| Teammates included | None | None | 2 | 3 |
| History | 3 months | 1 year | 1 year | 5 years |

Extra monitors are $0.20 each, extra SMS or call alerts $0.10 each, extra teammates $8 each, and extra real-user page views $5 per 100,000. Pulsetic refunds the first payment if you ask within 20 days.

## Pulsetic vs alternatives

- **UptimeRobot:** a free plan with 50 monitors at 5-minute checks, and a hosted MCP server on every plan. Paid plans are priced per monitor tier. See the [UptimeRobot overview](/guides/uptimerobot-overview/).
- **Better Stack:** uptime, on-call, incidents, logs and status pages in one platform, priced per responder at $29 a month billed yearly. See the [Better Stack overview](/guides/better-stack-overview/) and [Better Stack uptime pricing](/guides/better-stack-uptime-pricing/).
- **Pingdom:** SolarWinds' monitor with transaction checks from 100+ probe servers, from €14.33 a month billed yearly (shown in euros on its pricing page). See the [Pingdom overview](/guides/pingdom-overview/).
- **Uptime Kuma:** free and open source if you host it yourself, but it checks from one place and you run the server. See the [Uptime Kuma overview](/guides/uptime-kuma-overview/) and [Gatus vs Uptime Kuma](/guides/gatus-vs-uptime-kuma/).

## Who Pulsetic fits, and who should skip it

- **Fits if** you want status pages on your own domain without paying: every plan, Free included, supports a custom domain.
- **Fits if** you want checks every 30 seconds from 15 regions: Team is $19 a month and includes both.
- **Skip it if** you need on-call schedules, escalation policies and logs in the same tool.
- **Skip it if** you need checks faster than every 30 seconds.

## FAQ

### Is Pulsetic free?

Yes. The free plan has 10 monitors checked every 5 minutes from 3 regions, 3 status pages on your own domain, email alerts and 1,000 real-user page views a month, with no card and no time limit.

### How much does Pulsetic cost?

Solo is $9 a month, Team $19 and Organization $49, or $90, $190 and $490 a year. Extra monitors are $0.20 each.

### Does Pulsetic send SMS and phone call alerts?

Yes, on paid plans. Solo includes 30 SMS or call alerts, Team 100 and Organization 200, and extra alerts are $0.10 each.

### Can I use Pulsetic with an AI assistant?

Yes, on paid plans. Its MCP server gives AI assistants and coding tools such as ChatGPT, Cursor and Windsurf 17 monitoring tools, and its REST API covers monitors, status pages, incidents and maintenance.
