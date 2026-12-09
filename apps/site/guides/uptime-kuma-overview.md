---
title: "Uptime Kuma in 2027: self-hosted monitor, features, limits"
description: What Uptime Kuma is, its monitor types, notifications and status pages, how to install it, its 2026 security advisories, version 3.0, and who should skip it.
kind: Explained
date: 2026-12-09
checked: 2026-12-09
author: andrian
---

Uptime Kuma is a free, open-source monitoring tool you host yourself, usually in Docker. It has a dashboard, a long list of monitor types, more than 90 notification services and status pages, with no limit on monitors other than your server. It is MIT licensed and has about 95,000 stars on GitHub.

This guide covers what Uptime Kuma monitors, how it is installed, the security advisories published in 2026, the 3.0 beta and how it compares with a few hosted monitors. Every fact about Uptime Kuma comes from its own pages (the GitHub repository, README, wiki, releases and security advisories), checked on 9 December 2026. Prices for the alternatives come from their own pricing pages.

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

## What it costs

Uptime Kuma is free. The cost is the server you run it on and the time you spend keeping it updated.

For a comparison with other self-hosted options, see [Gatus vs Uptime Kuma](/guides/gatus-vs-uptime-kuma/) and [Upptime vs hosted monitoring](/guides/upptime-vs-hosted-monitoring/).

## Version 3.0

Version 3.0 entered beta on 17 November 2026 with breaking changes, a move to a new SQLite driver and support for more monitors. The release notes warn that it is a beta, and that the way to start it without Docker has changed. The stable line on 9 December 2026 was 2.5.13.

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

Yes. It is open source under the MIT license. You pay only for the server you run it on.

### Does Uptime Kuma have a hosted version?

There is no official one. Its wiki lists third-party hosting platforms.

### How often can Uptime Kuma check a site?

As often as every 20 seconds, from the one place where you host it.

### Is Uptime Kuma secure?

It has 2FA, and its maintainers publish and fix security advisories. In 2026 these included several rated high, such as a remote code execution for logged-in users fixed in November. Keep it updated and behind a login you control.
