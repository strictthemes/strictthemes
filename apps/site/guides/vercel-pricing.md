---
title: "Vercel pricing in 2027: Hobby, Pro and commercial use"
description: What Vercel's Hobby and Pro plans cost in 2027, what Hobby's personal, non-commercial rule means for client sites, and how Pro's seats, credit and CDN tiers add up.
kind: Pricing
date: 2026-11-18
checked: 2027-01-01
author: andrian
---

Vercel has three plans: Hobby is free but only for personal, non-commercial use, Pro is $20 a month for each seat that can deploy, and Enterprise is priced on request. The parts that catch people out are that line in the terms, and the way Pro adds seats, a $20 usage credit and CDN tiers on top of the $20. For what Vercel is and what changed in 2026, see [Vercel in 2027](/guides/vercel-overview/).

This guide is for anyone who deploys to Vercel, including sites built with v0 or a coding agent and pushed from a repository. If you are weighing v0 itself, see [v0 alternatives in 2027](/guides/v0-alternatives/). The screenshots below are dated 18 November 2026. We re-read Vercel's pricing page, its Hobby, Pro and Flat Rate CDN docs and its changelog on 10 December 2026 and again on 1 January 2027. Prices did not change. What changed: Vercel's changelog says Flat Rate CDN is on by default for new Pro teams, the pricing page now lists Pro's CDN requests and transfer as included in Flat Rate CDN, and downgrading no longer means moving stores and domains first.

![Vercel's pricing page, with Hobby at $0, Pro at $20 a month and Enterprise at a custom price.](/guides/vercel-pricing/vercel.jpg "Vercel's pricing page, 18 November 2026")

## TL;DR

- **Hobby is free, but only for personal or non-commercial use.** That is in Vercel's terms of service. A client's site or your company's site does not fit that description.
- **Pro is $20 a month for one deploying seat, with $20 of usage credit.** Each extra seat that can deploy is $20 a month. Viewer seats are free.
- **Pro has two ways to pay for CDN traffic.** On demand, per request and per GB. Or Flat Rate CDN, which Vercel's changelog says is on by default for new Pro teams: its lowest tier, included with Pro, covers 1 million requests and 1 TB of data transfer a month.
- **Hobby has hard caps.** You cannot buy more usage. In most cases, if you go over, you wait 30 days.
- **For a commercial site that is only static files,** a $6 a month flat-price host costs less than Pro. See [the end of this guide](#if-your-site-is-only-static-files).

## Vercel plans and prices in 2027

| Plan | Price | Use allowed | Usage | Team |
| --- | --- | --- | --- | --- |
| Hobby | $0 | Personal or non-commercial only | Fixed monthly caps, no extra usage for sale | One person |
| Pro | $20 a month | Any | $20 credit a month, then billed on demand | 1 deploying seat included, more at $20 a month each, unlimited free viewers |
| Enterprise | Custom | Any | Custom | Custom |

Prices are in US dollars and exclude VAT, GST and other taxes, which Vercel adds based on your billing address.

## The Hobby plan and the commercial-use rule

Section 4 of Vercel's terms of service is short. It says you may use the Hobby plan only "for your personal or non-commercial use". The same section says Vercel may change or end the plan, and may disable or remove a Hobby deployment with or without notice.

The terms we read do not list examples of commercial use. Our reading, not Vercel's: a site that sells something, advertises a business, or is made for a paying client is commercial. A personal portfolio, a side project that earns nothing, or a demo you share with friends fits Hobby. If you are unsure about your case, ask Vercel before you launch, not after.

What Hobby includes each month, from Vercel's Hobby plan docs:

| Resource | Included on Hobby |
| --- | --- |
| Fast data transfer | 100 GB |
| CDN requests | 1,000,000 |
| Function invocations | 1,000,000 |
| Active CPU | 4 hours |
| Image transformations | 5,000 |
| Projects | 200 |
| Deployments | 100 a day |

On Hobby you cannot buy more. Vercel's docs say that in most cases, if you go over a limit, you wait until 30 days have passed before you can use that feature again.

Vercel also has two ways to deploy without an account. Vercel Drop takes a static folder in the browser, and `vercel deploy --temporary` deploys from the terminal. Vercel's pricing page says these temporary deployments expire unless you claim them to a free Hobby account. So they are previews, not hosting.

## What Pro costs once you use it

Pro is $20 a month. That buys one seat that can deploy, and $20 of usage credit to spend across Vercel's metered resources. After the credit is spent, usage is billed on demand. Credit you do not use expires at the end of the month.

**Seats.** Each extra member who deploys or configures projects is $20 a month. Viewer seats, which can see deployments and analytics but not change production, are free. So a team of three developers pays $60 a month before any usage.

**CDN traffic.** Vercel's CDN docs describe two ways for a Pro team to pay for requests and data transfer.

- **On demand.** You pay for what visitors use, per request and per GB, at rates that vary by region. Vercel's regional pricing docs list rates from $2 per million requests and from $0.15 per GB.
- **Flat Rate CDN.** You pay for a capacity tier instead of per unit, so a spike on one day does not change the bill. Vercel's changelog of 8 September 2026 says it is on by default for new Pro teams, and existing teams switch it on from the billing page. Vercel's Flat Rate CDN docs, last updated 16 December 2026, list these tiers:

| Tier | CDN requests a month | Data transfer a month |
| --- | --- | --- |
| Included with Pro | 1 million | 1 TB |
| $20 a month | 10 million | 50 TB |
| $100 a month | 50 million | 50 TB |
| $300 a month | 150 million | 50 TB |

On Flat Rate CDN, if a month's usage goes over your tier, Vercel moves you to a higher tier from the next billing cycle. The docs exclude some uses from the flat rate, such as bulk file downloads and using the CDN as file storage.

The pricing page lists Pro's CDN requests and data transfer as "Included in Flat Rate CDN", and the docs put that included tier at 1 million requests and 1 TB. Check the CDN section of your billing page to see which model your team is on. If a team's usage outgrows the top tier, Vercel moves it to on-demand pricing from the next cycle, and you cannot switch Flat Rate CDN on if your usage already exceeds the top tier.

**Functions and other usage.** Compute is billed on demand once the credit is spent: active CPU from $0.128 an hour, function invocations at $0.60 per million, and image transformations at $0.05 per thousand.

**Add-ons worth knowing.** Password protection for a deployment is $20 a month per protected project. Extra build speed is billed by the minute: the pricing page lists standard build machines at $0.014 a minute and Vercel CI, in beta with 200 CPU minutes a month included, at $0.0035 per CPU minute.

## How to keep a Pro bill under control

Vercel's pricing page says new Pro teams start with an on-demand budget of $200 a month, with email, web and SMS alerts as you approach it. You can change the amount. When the budget is reached, you can choose to have Vercel pause all projects. That is a hard limit: the bill stops, but so does the site.

Two habits help. Set the budget to what you would actually pay, not the default. And look at the usage page in the first week after a launch, when a bad cache setting or a crawler is cheapest to catch.

## If your site is only static files

Vercel is built for apps: Next.js, functions, previews for every branch. If your site uses those, Pro is a fair price for having them in one place.

If your site is a folder of HTML, CSS and images that earns money, Hobby is not allowed and Pro is $20 a month for features you may not use. Three hosts to compare:

| Host | Price | Commercial sites | Metered | Git needed |
| --- | --- | --- | --- | --- |
| Static.app | From $6 a month, or $60 a year | Yes | No, unlimited traffic | No |
| Cloudflare Pages | Free plan | Not restricted on the limits page | No bandwidth limit listed | No, direct upload works |
| GitHub Pages | Free with public repositories | Not for sites mainly for commercial transactions or SaaS | Soft limit of 100 GB a month | Yes |

### Static.app

[Static.app](https://static.app/) hosts static sites at a flat monthly price. You upload a ZIP or a folder, and the site is live with SSL. Starter is $6 a month, or $60 a year, for 2 sites and 500 MB of storage. Medium is $12 a month for 7 sites and 3 GB. Large is $18 a month for 30 sites and 10 GB. Every paid plan lists unlimited traffic, a custom domain, forms and analytics. It has an API, a GitHub Action and an MCP server, so a coding agent can publish to it directly.

![Static.app's pricing page, with a 7-day free trial, and the Starter plan at $5 a month when billed yearly.](/guides/vercel-pricing/static-app.jpg "Static.app's pricing page, shown with yearly billing, 18 November 2026")

What it does not do matters as much. There is no free plan, only a 7-day trial on a free subdomain. It runs no server code, so a Next.js app with server rendering or API routes will not work there. It does not build from Git: you upload the built folder, or deploy it with its API or GitHub Action. And 500 MB of storage on Starter is small for an image-heavy site.

**Good for:** a client site, a landing page or a portfolio that earns money, where a fixed bill matters more than a build pipeline.

### Cloudflare Pages

[Cloudflare Pages](https://pages.cloudflare.com/) has a free plan with 500 builds a month, one build at a time, 20,000 files per site and 100 custom domains per project. Its limits page lists no bandwidth limit for static files. You can connect a Git repository or upload a folder directly. Each file can be at most 25 MiB, and the dashboard is made for developers.

![The Cloudflare Pages home page, headed Build and deploy full-stack applications instantly.](/guides/vercel-pricing/cloudflare-pages.jpg "Cloudflare Pages, 18 November 2026")

**Good for:** developers who are at home in Cloudflare's dashboard and want to pay nothing.

### GitHub Pages

[GitHub Pages](https://pages.github.com/) serves a site from a GitHub repository, free for public repositories. GitHub sets a 1 GB maximum site size and a soft limit of 100 GB of bandwidth a month. Its limits page says Pages is not for a site whose main purpose is commercial transactions or software as a service. So a shop is out, while a company's documentation is a common use.

![The GitHub Pages documentation home page.](/guides/vercel-pricing/github-pages.jpg "GitHub Pages documentation, 18 November 2026")

**Good for:** documentation, open source projects and personal sites that already live on GitHub.

For more hosts, see the Vercel alternatives compared on [bootstrap.build](https://bootstrap.build/articles/vercel-alternatives/) and [WebDesignerHut](https://webdesignerhut.com/vercel-alternatives/), and [Netlify vs Vercel](https://bootstrap.build/articles/netlify-vs-vercel/). For Netlify's credit plans, see [Netlify pricing in 2027](/guides/netlify-pricing/), for Cloudflare's, [Cloudflare Pages pricing in 2027](/guides/cloudflare-pages-pricing/), and for AWS's, [AWS Amplify pricing in 2027](/guides/aws-amplify-pricing/).

## Vercel Hobby vs Pro

| | Hobby | Pro |
| --- | --- | --- |
| Price | $0 | $20 a month per deploying seat |
| Commercial use | Not allowed | Allowed |
| CDN requests | 1 million a month | 1 million a month in the included Flat Rate CDN tier |
| Fast data transfer | 100 GB | 1 TB |
| Deployments a day | 100 | 6,000 |
| Projects | 200 | Unlimited |
| Runtime logs | 1 hour | 1 day |
| Spend management | Not available | Yes, default $200 budget |

Hobby figures are from Vercel's Hobby plan docs, last updated 12 November 2026.

## How do I cancel or downgrade Vercel Pro?

Open Settings, then Billing, then Cancel Pro, then Cancel Pro Now. Vercel's docs say that if the account has no other Hobby team, the team is downgraded in place and keeps its projects, stores and domains, so nothing needs moving first. If a Hobby team already exists, it is merged into the team you downgrade and deleted. Every member except the owner who downgrades is removed. The downgrade steps are also in [Vercel in 2027](/guides/vercel-overview/).

## Vercel or Netlify: which costs less?

Netlify and Vercel both run Git deploys with previews. Compare Pro's $20 per deploying seat with Netlify's credit plans in [Netlify pricing in 2027](/guides/netlify-pricing/), and see [Netlify in 2027](/guides/netlify-overview/) for what the platform is.

## Which Vercel plan should you choose?

- **A personal project or a demo that earns nothing:** Hobby. Know that it has hard caps, and that Vercel can remove Hobby deployments at its discretion.
- **Anything commercial, or a Next.js app with server features:** Pro. Budget $20 a month per developer who deploys, plus any usage beyond the $20 credit.
- **A team where only one or two people deploy:** Pro, with everyone else on free viewer seats.
- **A commercial site that is only static files:** a flat-price host such as Static.app, or Cloudflare Pages if you want free and are fine in its dashboard.

Whichever plan you pick, check the live page as well as the build. [Put an agent-built page online, then check the live address](/guides/publish-and-check-live-page/) shows how.

## FAQ

### How much does Vercel cost in 2027?

Vercel Pro is $20 a month, and Hobby is free for personal or non-commercial use only. Pro includes one deploying seat and $20 of usage credit; extra deploying seats are $20 a month each. Enterprise is priced on request.

### Can I use Vercel's free plan for a commercial site?

No. Vercel's terms of service say the Hobby plan is only for personal or non-commercial use. A client's site or a business site needs Pro or Enterprise.

### What happens if I go over Hobby's limits?

You cannot buy more usage on Hobby. Vercel's docs say that in most cases you have to wait until 30 days have passed before you can use that feature again.

### What does Vercel Pro include?

One seat that can deploy, $20 of monthly usage credit, free viewer seats, team features and email support. CDN traffic is billed on demand or through Flat Rate CDN, which is on by default for new Pro teams. The tier included with Pro covers 1 million CDN requests and 1 TB of data transfer a month in Vercel's docs.

### How do I stop a surprise Vercel bill?

Set the on-demand budget under spend management to the most you would pay. New Pro teams start at $200. You can have Vercel pause all projects when the budget is reached.

### Is there a cheaper way to host a static commercial site?

Yes. A static host with flat pricing, such as Static.app from $6 a month, allows commercial sites and does not meter traffic. Cloudflare Pages has a free plan. Neither runs Next.js server features.
