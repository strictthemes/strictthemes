---
title: "GitHub Pages in 2027: features, limits and pricing"
description: What GitHub Pages is in 2027, how publishing from a branch or Actions works, custom domains and HTTPS, its limits and rules, and what it costs on each plan.
kind: Explained
date: 2026-12-09
checked: 2026-12-10
author: andrian
---

GitHub Pages turns a GitHub repository into a free static website, meant for portfolios, project pages and documentation. It serves static files, builds Jekyll sites by default, and can publish the output of any build through GitHub Actions. It costs nothing on GitHub Free for public repositories, and publishing from a private repository needs a paid plan: Team is $4 per user a month.

This guide covers what GitHub Pages is, how publishing works, custom domains and HTTPS, its limits and rules, what it costs on each GitHub plan, and the main alternatives. Every fact below comes from GitHub's own pages: its docs, pricing page and changelog, which we read on 10 December 2026.

## What GitHub Pages is

You pick a branch and folder, or a GitHub Actions workflow, as the publishing source. If you publish from a branch, GitHub builds the site with Jekyll unless you add an empty `.nojekyll` file. With an Actions workflow you can build with any generator and upload the result, using GitHub's own `configure-pages`, `upload-pages-artifact` and `deploy-pages` actions.

Each account gets one user or organisation site at `username.github.io`, plus a project site for each repository. GitHub's docs say Pages does not support server-side languages such as PHP, Ruby or Python, so everything it serves is static.

## Custom domains and HTTPS

GitHub Pages supports your own domain, apex or subdomain. GitHub recommends always using a `www` subdomain, even if you also use the apex domain, and verifying the domain on your account first to avoid takeover attacks. When you set a custom domain, GitHub checks your DNS and requests a certificate from Let's Encrypt. Once it is in place you can turn on **Enforce HTTPS**, which redirects all HTTP requests to HTTPS.

For the full setup, see [GitHub Pages custom domain](https://bootstrap.build/articles/github-pages-custom-domain/) on bootstrap.build.

## What are the GitHub Pages limits and rules?

From GitHub's Pages limits page:

| Limit | Value |
| --- | --- |
| Published site size | 1 GB |
| Source repository | 1 GB recommended |
| Bandwidth | 100 GB a month, soft limit |
| Builds | 10 an hour, soft limit; does not apply to custom Actions workflows |
| Deployment time | Times out after 10 minutes |
| Too many requests | May get HTTP status 429 |

The limits are soft: GitHub says rate limits may apply, and a rate-limited request gets a 429 response with an HTML explanation. The rule that matters most is about use. GitHub's docs say Pages is not intended for or allowed to be used as free hosting for an online business, an e-commerce site, or any site primarily directed at commercial transactions or commercial software as a service. Handling sensitive transactions such as passwords or credit card numbers is also not allowed. A portfolio, a project page or documentation is fine. A shop is not.

## How much does GitHub Pages cost?

Nothing on GitHub Free for public repositories, and nothing extra on paid plans.

| | GitHub Free | Paid GitHub plans (Pro, Team, Enterprise) |
| --- | --- | --- |
| Pages from public repositories | Yes | Yes |
| Pages from private repositories | No | Yes |
| Private Pages, visible only to signed-in members | No | Only on GitHub Enterprise Cloud, for organisations |
| Builds on standard runners | Free | Free |

GitHub's pricing page lists Team at $4 per user a month and Enterprise at $21 per user a month. GitHub's billing docs say standard GitHub-hosted runners are free for GitHub Pages, so building a site does not use your Actions allowance.

Even when the repository is private, the published site is public on the internet, unless your organisation is on Enterprise Cloud and turns on private visibility.

## GitHub Pages vs alternatives

- **Static.app:** for people who do not want Git at all. Upload a folder or ZIP in the browser, from $6 a month, with unlimited traffic, a custom domain, forms and analytics. It costs money where GitHub Pages is free and runs no server code.
- **Cloudflare Pages:** also free for static files, with no bandwidth limit, direct uploads without Git, and Workers for server code. See [Cloudflare Pages in 2027](/guides/cloudflare-pages-overview/) and [Cloudflare Pages pricing](/guides/cloudflare-pages-pricing/).
- **Netlify:** builds from Git with previews for every pull request and built-in forms, but bills in credits. See [Netlify in 2027](/guides/netlify-overview/) and [Netlify pricing](/guides/netlify-pricing/).

For a longer list, see the [GitHub Pages alternatives](https://bootstrap.build/articles/github-pages-alternatives/) on bootstrap.build. However you host, [check the live page against your design](/guides/publish-and-check-live-page/) after each deploy.

## Who GitHub Pages fits, and who should skip it

- **Fits if** the site is a portfolio, project page or documentation kept in a public GitHub repository: on GitHub Free it costs nothing.
- **Skip it if** the site sells something or runs a SaaS: GitHub's rules do not allow it.
- **Skip it if** you do not use Git and do not want to learn it.
- **Skip it if** you need server code, built-in forms or analytics.

## FAQ

### Is GitHub Pages free?

Yes, for public repositories on GitHub Free. Publishing from a private repository needs a paid GitHub plan. Builds on GitHub's standard runners are free for Pages.

### Can I use GitHub Pages for a business website?

A site about your business, such as a portfolio or a company page, is common. GitHub's docs rule out using Pages as free hosting for an online business, an e-commerce site, or a site primarily for commercial transactions or software as a service.

### What are the GitHub Pages limits?

A published site can be up to 1 GB, with a soft limit of 100 GB of bandwidth a month and 10 builds an hour when publishing from a branch. Deployments time out after 10 minutes.

### Does GitHub Pages support a custom domain with HTTPS?

Yes. GitHub gets a Let's Encrypt certificate for your domain, and you can turn on Enforce HTTPS in the Pages settings.
