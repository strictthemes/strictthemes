---
title: "Oh Dear in 2027: every check on every plan, and pricing"
description: Oh Dear in 2027 from its own pages: uptime, SSL, broken links, Lighthouse, cron and DNS checks, status pages, the MCP server, per-site pricing and limits.
kind: Explained
date: 2026-12-09
checked: 2027-01-01
author: andrian
---

Oh Dear is a website monitor made by two developers in Belgium. One plan covers every check for every site: uptime, SSL certificates, broken links and mixed content, Lighthouse and Core Web Vitals, DNS changes, domain expiry, scheduled tasks, application health, AI browser checks and status pages. Plans differ only in how many sites you monitor, from €15 a month for 2. There is no free plan, but every plan has a 10-day trial.

This guide covers what Oh Dear checks, what changed in 2026, what each plan costs, and how the company handles data and security. Every fact comes from Oh Dear's own pages (pricing, features, docs, security, GDPR, terms and changelog), checked on 10 December 2026. Oh Dear's pricing page showed prices in euros, so we quote them as shown.

## What Oh Dear does

- **Uptime** every minute by default, settable from 1 to 60 minutes per site, from 33 checker servers in 16 cities. A failure is verified from a different city and provider, after 2 minutes of downtime by default.
- **Site checks:** SSL and certificate chains, broken links and mixed content, Lighthouse and Core Web Vitals, sitemaps, DNS record changes and blocklists, domain expiry, ping, TCP ports and a port scanner. Crawls and Lighthouse run daily.
- **Scheduled tasks** (cron heartbeats) and **application health** endpoints, with first-class Laravel support.
- **AI browser checks,** with the first five runs free and then your own OpenAI, Anthropic, Gemini or xAI key.
- **Unlimited status pages** on your own domain, with email, Slack and RSS subscribers.
- **About 21 notification channels** (email plus 20 destinations in its docs), including Slack, Teams, Discord, Telegram, PagerDuty, Opsgenie and webhooks. SMS goes through your own Vonage or Twilio account, and phone calls through Twilio.
- **An API and an MCP server** with OAuth, read access by default and write access opt-in.

## What changed in 2026

According to Oh Dear's changelog:

- **24 July:** pricing moved to agency-focused plans.
- **4 September:** the MCP server added ChatGPT support. It now works with ChatGPT, Cursor and other AI assistants.
- **2 October:** up to 90 days of uptime history on status pages.
- **6 November:** free standalone checking tools.
- **13 November:** Core Web Vitals.
- **20 November:** MCP security and access controls.
- **27 November:** a higher scheduled task limit.
- **4 December:** SMS and phone call alerts through Twilio, plus Spike and incident.io as notification destinations.
- **11 December:** ilert, Matrix, Mattermost and Rocket.Chat destinations, and SC-081 certificate checks.
- **18 December:** Jira Service Management alerts, plus Raycast, Ansible, WordPress and Statamic integrations.
- **25 December:** a new crawler, redesigned OAuth consent screens and faster status pages.

## Pricing

| Plan | Sites | A month, billed monthly |
| --- | --- | --- |
| Solo | 2 | €15 |
| Solo Plus | 5 | €29 |
| Freelance | 10 | €49 |
| Studio | 25 | €99 |
| Agency | 50 | €149 |
| Agency Plus | 75 | €199 |
| Portfolio | 100 | €249 |
| Portfolio Plus | 150 | €329 |
| Scale | 200 | €399 |

Every plan has every feature, unlimited users, SSO and unlimited status pages. The pricing page lists Enterprise for more than 200 sites at a custom price, and says yearly billing on Freelance, Studio and Agency gets two months free. You can upgrade or downgrade at any time with prorated billing, and pay by card, wire transfer, iDEAL, Bancontact or SEPA Direct Debit. There are no bundled SMS credits, because SMS goes through your own provider. There is a 10-day trial with no card, a 30-day money-back guarantee for new customers, and the page says you can cancel anytime. The pricing page says prices exclude VAT, while the terms say they include Belgian VAT where required.

For cheaper options and what each one does not check, see [Oh Dear alternatives in 2027](/guides/oh-dear-alternatives/).

## Company and data

Oh Dear is run by Immutable VOF in Belgium, and its founders are Freek Van der Herten and Mattias Geniar. Monitoring data is hosted in Belgium, and a signed DPA is public. Its security page says plainly that it holds no SOC 2 or ISO 27001 certification of its own, and that data is not currently encrypted at rest.

## Oh Dear vs alternatives

- **Pulsetic:** a free plan with 10 monitors and 3 status pages on your own domain, then $9 a month for 60-second checks, SSL, domain expiry, heartbeats and real-user Core Web Vitals, with SMS and call alerts included instead of through your own Twilio account. It does not crawl your site for broken links or mixed content.
- **UptimeRobot:** a free plan with 50 monitors at 5-minute checks. See [UptimeRobot in 2027](/guides/uptimerobot-overview/).
- **StatusCake:** uptime, page speed, SSL and domain checks, from €16.66 a month billed yearly for 100 monitors. See [StatusCake in 2027](/guides/statuscake-overview/).

For a longer list, see [Oh Dear alternatives in 2027](/guides/oh-dear-alternatives/).

## Who Oh Dear fits, and who should skip it

- **Fits if** you want broken link, mixed content and Lighthouse checks alongside uptime, on every site you monitor.
- **Fits if** you run Laravel apps and want scheduled task and application health checks.
- **Skip it if** you want a free plan.
- **Skip it if** you need a vendor with SOC 2 or ISO 27001 certification.
- **Skip it if** you only need uptime checks for many sites: you pay for checks you will not use.

## FAQ

### Does Oh Dear have a free plan?

No, there is no free plan, only a trial. Every plan starts with a 10-day free trial with no card needed. It also offers free standalone tools for cron, SSL, redirects and DNS.

### How much does Oh Dear cost?

From €15 a month for 2 sites, €49 for 10, €99 for 25 and €149 for 50. Every plan includes every feature.

### How often does Oh Dear check my site?

Every minute by default, and you can set it from 1 to 60 minutes per site. Broken links and Lighthouse run daily.

### Can I get SMS alerts on Oh Dear?

Yes, through your own Vonage or Twilio account. Twilio is also the only provider for phone call alerts, which Oh Dear sends for problems only.

### Does Oh Dear have an MCP server?

Yes. Oh Dear's MCP server uses OAuth, gives read access by default with write access opt-in, and works with ChatGPT, Cursor and other AI assistants.

### How do I cancel Oh Dear?

The pricing page says you can cancel anytime. New customers also get a 30-day money-back guarantee.
