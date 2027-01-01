---
title: "AWS Amplify pricing in 2027: Basic, Pro and Pro Plus plans"
description: What AWS Amplify costs in 2027. The new Basic ($0), Pro ($20) and Pro Plus ($45) plans, allowances, overage rates, what happens at the limits, and cheaper ways to host a static site.
kind: Pricing
date: 2026-11-18
checked: 2027-01-01
author: andrian
---

AWS Amplify now costs $0 on the Basic plan, $20 a month on Pro and $45 a month on Pro Plus. Each plan is a flat price with no per-seat charge and includes allowances for hosting, server compute and a Postgres backend. Pro and Pro Plus can bill usage above the allowances, but only if you turn overage on.

This guide is for developers who deploy a front end to Amplify, from a Git repository or a coding agent. It changed a lot in December 2026. We first read the AWS Amplify pricing page on 18 November 2026, when it listed pay-as-you-go rates ($0.01 per build minute, $0.15 per GB served). On 10 December 2026 we re-read it and the Amplify user guide, and they list plans instead. We re-read both, and AWS's separate Amplify Hosting pricing page, on 1 January 2027. The two main pages now disagree on a few points, which we flag below. The screenshot below is the older page, as of its caption date.

![The AWS Amplify pricing page as it was on 18 November 2026, before the plans, with a news note about AWS Free Tier credits for new customers.](/guides/aws-amplify-pricing/amplify.jpg "The AWS Amplify pricing page, 18 November 2026")

## TL;DR

- **Basic is $0, Pro is $20 a month and Pro Plus is $45 a month.** No seat fees: AWS says you can share one plan with your team.
- **Overage is off by default.** On Pro and Pro Plus you can turn it on and set a cap, at $0.0159 per GB-hour of memory (the pricing page rounds it to $0.016) and $0.12 per vCPU-hour of compute.
- **Data transfer has no overage.** Basic includes 100 GB, Pro 1 TB and Pro Plus 50 TB. Past the limits, Basic pauses delivery until the next billing cycle. For Pro and Pro Plus, AWS's pages disagree: the pricing page says delivery may be slowed, the user guide says Amplify stops serving the site.
- **Builds share the compute allowance** with server rendering, so they are no longer billed per minute.
- **Other AWS services are billed separately,** including S3, Bedrock, Route 53 and CloudWatch Logs.

## AWS Amplify plans in 2027

| | Basic | Pro | Pro Plus |
| --- | --- | --- | --- |
| Price | $0 a month | $20 a month | $45 a month |
| Compute duration, including builds | 5 vCPU-hours | 100 vCPU-hours | 150 vCPU-hours |
| Compute memory | 400 GB-hours | 1,000 GB-hours | 1,500 GB-hours |
| CDN requests | 1 million | 1 million | 10 million |
| Data transfer | 100 GB | 1 TB | 50 TB |
| Backend compute | 100 BCU-hours per backend | 300 BCU-hours | 600 BCU-hours |
| Database storage | 2 GB-months for the account (the user guide; the pricing page says 1 GB-month per backend) | 10 GB-months | 20 GB-months |
| Apps | Up to 25 | Up to 50 | Up to 100 |
| Backends | Up to 2 | Up to 10 | Up to 20 |
| Concurrent backend branches | Up to 10 | Up to 40 | Up to 60 |
| Point-in-time recovery | None | 7 days | 14 days |
| Custom firewall rules | None | Up to 5 web ACLs | Up to 10 web ACLs |
| Environments per app | Up to 2 | Up to 5 | Up to 10 |

Pro adds gradual deployment, VPC connectivity and OIDC access control. Pro Plus adds advanced layer 7 DDoS protection and bot and AI-scraper control. An Enterprise plan is listed as coming soon, with no fixed allowances.

On Basic, Amplify pauses backends after 7 days of inactivity. On every plan, a backend goes idle after 5 minutes without traffic, and idle time is not metered.

## What happens when you pass an allowance?

AWS's docs say each allowance is tracked separately, and they behave differently:

- **Server compute and builds:** server-side compute pauses, new builds are blocked and you cannot create apps until the allowance resets, unless overage is on.
- **Backend compute:** Amplify pauses the backend and its API stops serving. It stays paused until you run a resume command, after the allowance resets, you upgrade or you turn on overage.
- **Data transfer and CDN requests:** no overage rate, and the bill does not change. On Basic, delivery pauses until the next billing cycle when usage passes 1 million requests or 100 GB. For Pro and Pro Plus the two AWS pages disagree. The pricing page, read on 1 January 2027, says spikes up to 3 times the allowance are covered for up to three billing cycles, and that after that delivery above the allowance may be slowed. The user guide still says Amplify "doesn't slow your website down" and instead stops serving it past 3 million requests or 3 TB on Pro, or 30 million requests or 150 TB on Pro Plus, or after 3 billing cycles in a row above the allowance.

So a flat plan trades a surprise bill for a possible outage. Watch the usage page in the Amplify console.

## Overage rates

Overage is available only on Pro and Pro Plus, at the same rates:

| Dimension | Rate |
| --- | --- |
| Compute memory | $0.0159 per GB-hour in the user guide, $0.016 on the pricing page |
| Active CPU | $0.12 per vCPU-hour |
| Backend capacity | $0.10 per BCU-hour |
| Backend database storage | $0.125 per GB-month |

AWS's page works one example: a Pro backend awake 730 hours a month at 0.5 BCU uses 365 BCU-hours. That is 65 over the 300 allowance, so $6.50 on top of $20, or $26.50. If you change plan, overage turns off and your cap resets.

## Switching plans

You change plans only in the Amplify console. The billing cycle is the calendar month.

- **Basic to a paid plan:** the first month is prorated. Subscribe to Pro on the 16th of a 30-day month and you pay $10 that day, then $20 on the 1st. You get the full allowances at once.
- **One paid plan to another, after the first paid month:** no proration. Going from Pro to Pro Plus costs the $25 difference, whenever in the month you do it.
- **Downgrades** start on the 1st of the next month, with no refund for the current one. You cannot downgrade while your account uses features or limits the lower plan lacks.
- **There is no cancel button.** Downgrade to Basic, which is free.

## What the plans do not cover

AWS's docs list what is billed on top: AWS resources you connect, such as an S3 bucket or a Bedrock model, Amazon Route 53 if you use it for your domain, and CloudWatch Logs for runtime and access logs (the free tier is 5 GB a month). Premium firewall rule groups on Pro Plus are billed at AWS WAF rates.

You can pay for a plan with AWS credits. New AWS customers get up to $200 in Free Tier credits over 6 months. AWS's Free Tier page says the free account plan closes on its own 6 months after you open it, or when your credits run out.

## What about the old pay-per-use rates?

On 18 November 2026 AWS listed $0.01 a build minute, $0.023 per GB a month of storage, $0.15 per GB served, $0.30 per million server-rendering requests and $0.20 per GB-hour. They no longer appear on the main pricing page. On 1 January 2027 AWS's separate [Amplify Hosting pricing page](https://aws.amazon.com/amplify/amplifyhosting/) still listed the old rates, under a header saying there is a new AWS Amplify with plans from $0 a month: $0.01 per build minute with 1,000 free (Large $0.025, XLarge $0.10), $0.023 per GB a month of storage with 5 GB free, $0.15 per GB served with 15 GB free, $0.30 per million server-rendering requests with 500,000 free, $0.20 per GB-hour with 100 free, and $15 a month for a firewall. InfoQ reported on 7 December 2026 that AWS relaunched Amplify with Postgres and that existing apps "keep running without code changes", and that an AWS commenter said there is no deprecation timeline for Amplify Hosting and Gen 2 apps. The Amplify Hosting user guide still says AWS charges only for what you use and points to the same pricing page. Neither page says which apps those old rates apply to. If you run an older app, check its bill and AWS's notices.

## If your site is only static files

Amplify makes sense when you use the rest of AWS, or render pages on the server. If your site is a folder of HTML, CSS and images, three hosts serve it without a per-GB charge:

| Host | Price | Custom domain | Metered traffic | Git needed |
| --- | --- | --- | --- | --- |
| Cloudflare Pages or Workers | Free for static files | Yes | No | No, direct upload works |
| Static.app | From $6 a month, or $60 a year | Yes, from the first paid plan | No, unlimited traffic | No |
| GitHub Pages | Free with public repositories | Yes | Soft limit of 100 GB a month | Yes |

At 439 GB a month of static files, the example AWS used on its old pricing page, the new Amplify Pro plan at $20 covers the traffic (it includes 1 TB). Cloudflare charges nothing for those requests, and Static.app lists unlimited traffic on its $6 plan. The difference is that Amplify now pauses or slows a site that passes its limits instead of billing for the extra.

### Cloudflare Pages and Workers

[Cloudflare](https://www.cloudflare.com/products/pages/) serves static files free and without a bandwidth limit, on Pages or on Workers, which Cloudflare now recommends for new projects. The free plan allows 20,000 files per site and 25 MiB per file. Server code is billed separately, from a $5 monthly minimum. [Cloudflare Pages pricing in 2027](/guides/cloudflare-pages-pricing/) has the details.

![The Cloudflare Pages home page, headed Build and deploy full-stack applications instantly.](/guides/aws-amplify-pricing/cloudflare-pages.jpg "Cloudflare Pages, 18 November 2026")

**Good for:** developers who want to pay nothing for static traffic and are fine in Cloudflare's dashboard.

### Static.app

[Static.app](https://static.app/) hosts static sites at a flat monthly price. You upload a ZIP or a folder, or publish with its API, its GitHub Action or its MCP server from a coding agent, and the site is live with SSL. Starter is $6 a month, or $60 a year, for 2 sites and 500 MB of storage. Medium is $12 a month for 7 sites and 3 GB. Large is $18 a month for 30 sites and 10 GB. Every paid plan lists unlimited traffic, a custom domain, forms and analytics.

![Static.app's pricing page, with a 7-day free trial, and the Starter plan at $5 a month when billed yearly.](/guides/aws-amplify-pricing/static-app.jpg "Static.app's pricing page, shown with yearly billing, 18 November 2026")

It has real limits. There is no free plan, only a 7-day trial on a free subdomain. It runs no server code, so server-rendered pages will not work there. It does not build from Git. And 500 MB on Starter is small for an image-heavy site.

**Good for:** a static site with real traffic, where a fixed bill matters more than the rest of AWS.

### GitHub Pages

[GitHub Pages](https://pages.github.com/) serves a site from a GitHub repository, free for public repositories. GitHub sets a 1 GB maximum site size and a soft limit of 100 GB of bandwidth a month, and says Pages is not for sites mainly for commercial transactions or software as a service.

![The GitHub Pages documentation home page.](/guides/aws-amplify-pricing/github-pages.jpg "GitHub Pages documentation, 18 November 2026")

**Good for:** documentation and open source projects that already live on GitHub.

For more hosts, see the AWS Amplify alternatives on [bootstrap.build](https://bootstrap.build/articles/aws-amplify-alternatives/). To compare with other developer hosts, see [Netlify pricing in 2027](/guides/netlify-pricing/), [Vercel pricing in 2027](/guides/vercel-pricing/), [Firebase Hosting pricing in 2027](/guides/firebase-hosting-pricing/) and [Azure Static Web Apps pricing in 2027](/guides/azure-static-web-apps-pricing/).

## Which Amplify plan should you choose?

- **A prototype or a first app:** Basic, at $0. It pauses at its allowances instead of billing you.
- **A production app with a database, sign-in or server rendering:** Pro at $20 a month. Leave overage off to cap the bill at the plan price, or turn it on with a cap.
- **A revenue-generating app with heavy traffic:** Pro Plus at $45 a month, with 50 TB of transfer and 10 million CDN requests.
- **A static site you do not want paused or slowed at a traffic limit:** a host without a traffic limit, such as Cloudflare or Static.app.
- **A new AWS account:** AWS Free Tier credits can pay for an Amplify plan, so check your credit balance before upgrading.

## FAQ

### How much does AWS Amplify cost?

Amplify has three flat monthly plans: Basic at $0, Pro at $20 and Pro Plus at $45, with no per-seat charge. Each plan includes allowances for compute, backend capacity and data transfer. Usage above them is billed only if you turn on overage on Pro or Pro Plus.

### Is AWS Amplify free?

Yes, the Basic plan is free: up to 25 apps, 2 backends, 100 GB of data transfer and 1 million CDN requests a month. Amplify pauses what runs out instead of billing you. AWS limits an organization to 10 Basic plans.

### Does Amplify charge per user?

No. AWS's docs say you can share a single plan with your team and the price does not change when you add team members.

### What happens if I go over my Amplify allowance?

It depends on the allowance. Compute and backend usage is billed at overage rates if you turned overage on, and otherwise server compute pauses, new builds are blocked or the backend stops until you resume it. Data transfer and CDN requests have no overage rate. On Basic, delivery pauses until the next billing cycle. On Pro and Pro Plus the pricing page says delivery may be slowed, while the user guide says Amplify stops serving the site.

### What are the Amplify overage rates?

On Pro and Pro Plus: $0.0159 per GB-hour of compute memory ($0.016 on the pricing page), $0.12 per vCPU-hour of active CPU, $0.10 per BCU-hour of backend capacity and $0.125 per GB-month of database storage. Overage is off by default and you set a cap.

### Can I cancel an Amplify plan?

Plans have no cancel button. To stop paying, downgrade to Basic, which is free. A downgrade takes effect on the 1st of the next month, and AWS does not refund part of the current month.

### What happened to the old pay-per-use Amplify pricing?

AWS's main pricing page lists only the plans. Its separate Amplify Hosting pricing page, on 1 January 2027, still listed the earlier $0.01 per build minute and $0.15 per GB rates, but neither page says which apps they apply to. InfoQ reported on 7 December 2026 that existing apps keep running without code changes. Check your bill and AWS's notices if you run an older app.

### What is cheaper than AWS Amplify for a static site?

Cloudflare serves static files free on Pages or Workers. Static.app charges a flat price from $6 a month with unlimited traffic. GitHub Pages is free for public repositories, with a soft limit of 100 GB of bandwidth a month.
