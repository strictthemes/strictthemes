---
title: "Uptime Kuma in 2027: self-hosted monitor, features, limits"
description: What Uptime Kuma is, its monitor types, notifications and status pages, how to install it, its 2026 security advisories, version 3.0, and who should skip it.
kind: Explained
date: 2026-12-09
checked: 2027-01-01
author: andrian
---

Uptime Kuma is a free, open-source monitoring tool you host yourself, usually in Docker, for people who already run a server and want unlimited monitors without a subscription. It costs nothing beyond that server. It has a dashboard, a long list of monitor types, more than 90 notification services and status pages, with no limit on monitors other than your server. It is MIT licensed and has about 96,000 stars on GitHub.

This guide covers what Uptime Kuma monitors, how it is installed, the security advisories published in 2026, the 3.0 beta and how it compares with a few hosted monitors. Every fact about Uptime Kuma comes from its own pages (the GitHub repository, README, wiki, releases and security advisories), checked on 10 December 2026. Prices for the alternatives come from their own pricing pages.

## What Uptime Kuma does

- **Monitor types:** HTTP(S), keyword, JSON query, TCP, WebSocket, ping, DNS record, push (for cron jobs), Steam game servers and Docker containers, with certificate information on HTTPS monitors.
- **Checks every 20 seconds** at the fastest.
- **Notifications** through Telegram, Discord, Slack, email over SMTP, Pushover, Gotify and 90+ other services. SMS goes through those providers, not a built-in service.
- **Status pages,** more than one, on your own domain behind a reverse proxy. They cache results and refresh every 5 minutes.
- **2FA** for the login.

It runs from one place: wherever you host it. There is no second location to confirm a failure, and if that server goes down, so does your monitoring. There is no official hosted version; the wiki lists third-party hosts.

## Setup and upkeep

The wiki's Docker command starts it in one line, on port 3001. Without Docker it needs Node.js 20.4 or later and Git. It runs on major Linux distributions and Windows 10 or later; FreeBSD is listed as unsupported in the README. SQLite is the default database, and the wiki warns that the file system must support POSIX file locks to avoid corruption, so a network share is a bad idea.

Self-hosting also means patching. In 2026 the project published security advisories including a high-severity denial of service on the ping badge endpoint (9 October), a high-severity privilege escalation (27 October) and a high-severity remote code execution for logged-in users through Apprise arguments (2 November), each fixed in a release.

## How much does Uptime Kuma cost?

Uptime Kuma costs nothing: it is free under the MIT license. The cost is the server you run it on and the time you spend keeping it updated.

For a comparison with other self-hosted options, see [Gatus vs Uptime Kuma](/guides/gatus-vs-uptime-kuma/) and [Upptime vs hosted monitoring](/guides/upptime-vs-hosted-monitoring/).

## Version 3.0

Version 3.0 is still a beta. It entered beta on 17 November 2026 with breaking changes, a move to a new SQLite driver and support for more monitors, and 3.0.0-beta.4 was released on 1 December. The release notes warn that it is a beta, and that the way to start it without Docker has changed. The stable line on 1 January 2027 was 2.5.14, released on 30 December 2026.

## What users say about Uptime Kuma

These come from public Hacker News comments and GitHub issues we read, paraphrased. They are a small sample, not a rating.

**Praise**

- Hacker News, April 2026: a commenter called it a good way to self-host a status page on a cheap VPS ([thread comment](https://news.ycombinator.com/item?id=47754252)).
- Hacker News, May 2026: a commenter running about 200 cloud machines chose it over hosted monitors priced per probe, and relies on it for Slack alerts ([thread comment](https://news.ycombinator.com/item?id=48265359)).
- Hacker News, October 2026: a commenter said it has more features than the pay-per-use Updown.io ([thread comment](https://news.ycombinator.com/item?id=50016587)).

**Complaints**

- GitHub, issue opened July 2021 and still open on 10 December 2026: a request for basic user management without full permissions, with 385 reactions ([issue 128](https://github.com/louislam/uptime-kuma/issues/128)).
- Hacker News, October 2026: the same commenter who praised its features noted it supports only one user ([thread comment](https://news.ycombinator.com/item?id=50016587)).
- GitHub, issue opened March 2022 and still open: a request to configure monitors from a config file, with 106 reactions ([issue 1354](https://github.com/louislam/uptime-kuma/issues/1354)).
- Hacker News, May 2026: the commenter above said their dashboard looked healthy while critical services were broken and it took four hours to notice, so they added log and metric alerts on top of its uptime checks ([thread comment](https://news.ycombinator.com/item?id=48265359)).

## Uptime Kuma vs alternatives

- **Pulsetic:** a hosted monitor with a free plan of 10 monitors and 3 status pages on your own domain, and checks from up to 15 regions, each failure confirmed from a second region. Nothing to install or patch, and it keeps working when your own server is down. Paid plans start at $9 a month, where Uptime Kuma is free.
- **UptimeRobot:** hosted, with a free plan of 50 monitors at 5-minute checks. See the [UptimeRobot overview](/guides/uptimerobot-overview/).
- **Better Stack:** hosted, with on-call and logs, priced per responder. See [Better Stack uptime pricing](/guides/better-stack-uptime-pricing/) and the [Better Stack overview](/guides/better-stack-overview/).

You can also run both: Uptime Kuma for internal checks, and a hosted monitor watching the public sites and the Uptime Kuma server itself.

## Who Uptime Kuma fits, and who should skip it

- **Fits if** you already run a server and want unlimited monitors without a subscription.
- **Fits if** you need monitor types such as Docker containers, Steam game servers or WebSocket checks.
- **Skip it if** you have no server you already keep patched.
- **Skip it if** you need checks from several countries, or alerts that still work when your own infrastructure is down.

## FAQ

### Is Uptime Kuma free?

Yes, Uptime Kuma is free and open source under the MIT license. You pay only for the server you run it on.

### Does Uptime Kuma have a hosted version?

No, there is no official hosted version. Its wiki lists third-party hosting platforms.

### How often can Uptime Kuma check a site?

As often as every 20 seconds, from the one place where you host it.

### Is Uptime Kuma secure?

It is reasonably maintained but needs patching. It has 2FA, and its maintainers publish and fix security advisories. In 2026 these included several rated high, such as a remote code execution for logged-in users fixed in November. Keep it updated and behind a login you control.
