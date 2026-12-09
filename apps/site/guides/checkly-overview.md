---
title: "Checkly in 2027: Playwright monitoring as code and pricing"
description: Checkly in 2027 from its own pages: API and Playwright checks as code, uptime monitors, what changed in 2026, run-based pricing, overage and security.
kind: Explained
date: 2026-12-09
checked: 2026-12-09
author: andrian
---

Checkly is monitoring for developers. You write API checks and Playwright browser checks in TypeScript or JavaScript, keep them in Git, and deploy them with a CLI, Terraform or Pulumi, and Checkly runs them from up to 21 locations. It also has simpler uptime monitors, status pages and an AI root-cause tool called Rocky. The free Hobby plan includes 10 uptime monitors and a monthly allowance of check runs, and paid plans start at $24 a month billed yearly.

This guide covers what Checkly does, what changed in 2026, what each plan includes, how overage works and what Checkly says about security. Every fact comes from Checkly's own pages (pricing, docs, changelog and security page), checked on 9 December 2026.

## What Checkly does

- **API checks** that send requests and assert on the response, including multistep flows.
- **Browser checks and Playwright Check Suites,** your Playwright tests run on a schedule. A suite run is billed as one browser run per 30 seconds.
- **Uptime monitors:** URL, TCP, DNS, ICMP, SSL, gRPC and traceroute, plus heartbeats for jobs.
- **Monitoring as code:** a CLI with `test` and `deploy`, Terraform and Pulumi providers, and a GitHub Action.
- **21 public locations,** plus private locations you run in Docker or Kubernetes on Team and Enterprise. Failed runs can be retried, for example twice, 30 seconds apart, in another region.
- **Alerts** by email, SMS, phone call, Slack, Microsoft Teams, PagerDuty, OpsGenie, incident.io, webhooks and more.
- **Status pages and dashboards,** and **Rocky AI,** which analyses every failed run and says what broke.
- **An MCP server** that can create, update and delete checks, listed in AI assistants' plugin directories, ChatGPT's included.

## What changed in 2026

According to Checkly's changelog, in 2026 it shipped:

- an MCP server, with write access added in September;
- the GitHub Action, generally available from July;
- CLI 10, with deploy previews, in October;
- new Terraform and Pulumi providers;
- visual regression checks;
- a spending limit on overage for Starter and Team, in November.

## Pricing

| | Hobby | Starter | Team |
| --- | --- | --- | --- |
| A month, billed yearly | $0 | $24 | $64 |
| Uptime monitors | 10 | 50 | 75 |
| Browser runs a month | 1,000 | 3,000 | 12,000 |
| API runs a month | 10,000 | 25,000 | 100,000 |
| Users | 1 | 3 | 10 |
| Locations | 6, up to 3 per check | 6, up to 3 per check | All 21, plus private |
| Fastest check | 2 minutes | 1 minute | 30 seconds |
| Raw data kept | 7 days | 7 days | 30 days |

Over the allowance, Starter pays $6.50 per 1,000 browser runs and $2.60 per 10,000 API runs; Team pays $6.25 and $2.50. Hobby is capped. Retries count as runs. Since November 2026, Starter and Team can set a spending limit on overage. Startups under two years old get 30% off and non-profits 50%. Enterprise is custom.

The thing to model is runs: a browser check every 5 minutes from 2 locations is about 17,000 runs a month, more than Team includes.

## Security

Checkly says it is SOC 2 Type 2 compliant and stores data in the EU, on AWS in Ireland, except check results, which may be stored in the region where a check ran.

## Checkly vs alternatives

- **Pulsetic:** for teams that do not want to write test code. Uptime, SSL, heartbeats and status pages from a dashboard, flat prices from $9 a month, and browser checks you describe in plain English instead of Playwright, from Solo. No CLI or Terraform workflow, and AI browser checks run at most every 30 minutes.
- **Better Stack:** Playwright checks billed by the minute, with on-call, incidents and logs, priced per responder. See [Better Stack uptime pricing](/guides/better-stack-uptime-pricing/).
- **Pingdom:** transaction checks in a real browser from a recorder rather than code, from €14.33 a month billed yearly. See [Pingdom in 2027](/guides/pingdom-overview/).

For a longer list, see the [synthetic monitoring tools](https://bootstrap.build/articles/synthetic-monitoring-tools/) on bootstrap.build.

## Who Checkly fits, and who should skip it

- **Fits if** your team already writes Playwright tests and wants them to run against production on a schedule.
- **Fits if** you want monitors to live in Git and deploy from CI with a CLI, Terraform, Pulumi or a GitHub Action.
- **Skip it if** nobody on the team writes Playwright or TypeScript.
- **Skip it if** you need a fixed monthly bill: frequent browser checks from several locations add overage fast.

## FAQ

### Is Checkly free?

Yes. The Hobby plan includes 10 uptime monitors, 1,000 browser runs and 10,000 API runs a month, for one user, capped at that allowance.

### How much does Checkly cost?

Starter is $24 a month and Team $64, billed yearly, with overage per 1,000 browser runs or 10,000 API runs. Enterprise is custom.

### What is monitoring as code?

Writing your checks as code, keeping them in Git and deploying them with a CLI, Terraform or Pulumi, so monitors change through the same code review as the app. Checkly is built around it.

### Does Checkly have an MCP server?

Yes. Its MCP server can create, update and delete checks, monitors and groups, and is listed in AI assistants' plugin directories, ChatGPT's included.
