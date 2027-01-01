---
title: "SendGrid pricing in 2027: trial, Essentials and Pro"
description: What Twilio SendGrid costs in 2027. The free plan is now a 60-day trial that stops sending, Email API prices from 50,000 to 2.5 million emails, what Pro adds, overages.
kind: Pricing
date: 2026-11-19
checked: 2027-01-01
author: andrian
---

SendGrid has no permanent free plan for new accounts. Twilio SendGrid gives new accounts a 60-day trial with 100 emails a day, and when it ends, sending through the API or SMTP stops until you pay. Paid Email API plans start at $19.95 a month for 50,000 emails on Essentials, and $89.95 a month for 100,000 on Pro. Marketing email is a separate product, Marketing Campaigns, from $15 a month.

This guide is for developers who send email from an app, including apps built with a coding agent. The screenshots below are dated 18 and 19 November 2026. We re-read SendGrid's Email API and Marketing Campaigns pricing pages on twilio.com, and its support articles and changelog, on 10 December 2026. The change in our text: we now say what happens after day 60, which we could not settle in November. On 1 January 2027 the prices and limits were the same. Twilio's pages still do not show a price for each volume tier, so the volume prices in the table below are from our 19 November reading.

![Twilio SendGrid's Email API pricing, with the Free Trial at $0 a month for 60 days and Essentials starting at $19.95 a month.](/guides/sendgrid-pricing/sendgrid.jpg "SendGrid Email API pricing, 19 November 2026")

## TL;DR

- **The free tier is a 60-day trial,** with 100 emails a day and no card. After day 60, API and SMTP sending stops until you upgrade. Twilio retired the old free plans from 27 May 2025.
- **Essentials is $19.95 a month for 50,000 emails,** or $34.95 for 100,000. One teammate, 3 days of searchable email activity.
- **Pro starts at $89.95 a month for 100,000 emails** and goes to $1,099 for 2.5 million. It adds a dedicated IP, subusers, SSO and 1,000 teammates.
- **Overages are billed the month after,** at a rate SendGrid's support page says varies. The pricing page does not list it.
- **Marketing Campaigns is a separate plan,** from $15 a month on Basic and $60 on Advanced.

## SendGrid Email API pricing in 2027

The Email API is SendGrid's transactional product: sign-up links, receipts, password resets, sent through its API or SMTP. The price depends on the plan and the monthly volume you pick.

| Emails a month | Essentials | Pro |
| --- | --- | --- |
| Free trial | $0 for 60 days, 100 a day | $0 for 60 days, 100 a day |
| 50,000 | $19.95 | Not offered |
| 100,000 | $34.95 | $89.95 |
| 300,000 | Not offered | $249 |
| 700,000 | Not offered | $499 |
| 1,500,000 | Not offered | $799 |
| 2,500,000 | Not offered | $1,099 |
| 5,000,000 and up | Premier, custom price | Premier, custom price |

Essentials stops at 100,000 emails a month. Above that you need Pro, so the jump from 100,000 to 300,000 emails is a jump from $34.95 to $249. Prices exclude taxes.

## What each plan includes

| | Free trial | Essentials | Pro | Premier |
| --- | --- | --- | --- | --- |
| Price | $0 for 60 days | From $19.95 a month | From $89.95 a month | Custom |
| Dedicated IP | No | No | 1 included | 1 included |
| Searchable email activity | 3 days | 3 days | 7 days | 7 days |
| Teammates | 1 | 1 | 1,000 | 1,000 |
| Event webhooks | 1 | 2 | 5 | 5 |
| Email address validations | No | No | 2,500 | 5,000 |
| Subusers and single sign-on | No | No | Yes | Yes |

Every plan includes the API and SMTP, domain authentication with SPF and DKIM, link branding and suppression management. Pro and Premier can buy more dedicated IPs. Longer email activity history is for sale on every paid plan.

The teammate limit is the one that pushes small teams up. Essentials allows one teammate, so a second person who needs dashboard access means Pro.

## The free trial, and what happens after

SendGrid's trial is $0 for 60 days, sends 100 emails a day, and needs no card. Its pricing FAQ says the trial includes analytics, deliverability tools and the dynamic template editor.

**What happens on day 61?** Sending stops. SendGrid's Trial Account Plan support article says that for accounts created from 25 March 2025, after the 60 days any active send integration using your API keys stops sending, and you must upgrade to continue. For Marketing Campaigns the console is locked too, and the data is kept but needs at least a Basic plan to reach. You cannot restart the trial, and upgrading ends it at once.

The history explains the mixed signals. Twilio's changelog says it retired its Free Email API and Free Marketing Campaigns plans starting 27 May 2025, with a 60-day transition for existing free accounts, after which sending paused on free plans. Older pages still mention 100 emails a day for free. Treat the 60-day trial as the only free tier for a new account.

During the trial you cannot go over the limit. SendGrid's overage article says the trial covers 100 emails a day for 60 days and "you can't exceed these limitations".

## Overages

On a paid plan, SendGrid sends past your plan's volume and bills the extra on the next month's invoice. Its support article says the amount "varies month-to-month", and the pricing page links to it without a rate. We found no published price per extra email.

Two more rules from that article. Upgrading does not cancel overage charges you have already run up. And accounts created through Heroku or Google Cloud do not allow overages at all; their billing follows the partner's plan.

SendGrid's own FAQ advice: if you regularly go over, upgrading to the next tier usually costs less than overages.

## Marketing Campaigns pricing

Marketing Campaigns is SendGrid's newsletter product, with its own plans priced by contacts stored and emails sent.

| Plan | Price | Up to |
| --- | --- | --- |
| Free trial | $0 for 60 days | 100 contacts, 100 emails a day |
| Basic | From $15 a month | 5,000 contacts and 15,000 emails, up to 100,000 contacts and 300,000 emails |
| Advanced | From $60 a month | 10,000 contacts and 50,000 emails, up to 200,000 contacts and 1,000,000 emails |
| Custom | Custom | Custom |

Advanced adds dedicated IPs and up to 1,000 teammates, against 1 on Basic. Marketing Campaigns overages are priced per extra email or contact: $0.0040 down to $0.0023 on Basic, and $0.0075 down to $0.0050 on Advanced, by tier.

## Is SendGrid expensive?

At 50,000 emails a month, compared with the other developer email services we have priced:

| Service | 50,000 emails a month | Free tier |
| --- | --- | --- |
| SendGrid Essentials | $19.95 | 60-day trial, 100 a day |
| Resend Pro | $20 | 3,000 a month, 100 a day |
| Mailgun Foundation | $35 | 100 a day, 3,000 a month |
| Postmark Basic | $55 | 100 a month |
| Amazon SES | $5 to $8 | Sandbox only, 200 a day to verified addresses |

So SendGrid is cheap at 50,000 and 100,000 emails, and Amazon SES is cheaper still if you can live with AWS's console. Where SendGrid costs more is the step from Essentials to Pro, and its free tier is only a 60-day trial. See [Resend pricing in 2027](/guides/resend-pricing/), [Mailgun pricing in 2027](/guides/mailgun-pricing/), [Postmark pricing in 2027](/guides/postmark-pricing/) and [Amazon SES pricing in 2027](/guides/amazon-ses-pricing/).

## Before you send: check where your email lands

SendGrid's activity feed shows whether an email was delivered, bounced or marked as spam. Delivered means the receiving server accepted it. It does not tell you whether Gmail put it in the inbox, the promotions tab or spam. For that you need an inbox placement test.

[Unspam](https://unspam.email/) runs that test. You send your real email from SendGrid to a seed list of inboxes at Gmail, Outlook, Yahoo and others, and it reports where each copy landed. It also scores the message against spam signals, including your domain's SPF, DKIM and DMARC records, and renders it in 55+ email clients and devices.

![Unspam's pricing page, headed Plans that scale with your sending, with the No account and Free plans.](/guides/sendgrid-pricing/unspam.jpg "Unspam's pricing page, 18 November 2026")

The free plan gives 5 spam tests a day and 3 inbox placements a month. After that, the Custom plan is pay per test from a $5 monthly minimum: $0.50 an inbox placement and $0.18 a spam test. Its API and MCP server, so a test can run from CI or a coding agent, need the Custom plan.

What it does not do: it is not a sandbox for development email, and it does not warm up a domain or fix a blocklisting. It finds the problem; you fix it. For tools that catch email while you build, see [Mailtrap alternatives in 2027](/guides/mailtrap-alternatives/).

**Good for:** a check before launch, and after any change to your domain's DNS or your email's template.

## Which SendGrid plan should you choose?

- **Trying SendGrid out:** the free trial, 60 days, then you pay or sending stops.
- **One app, up to 100,000 emails a month, one person:** Essentials, at $19.95 or $34.95.
- **A team, or more than 100,000 emails:** Pro. It is also the plan with a dedicated IP and SSO.
- **A newsletter:** Marketing Campaigns, priced by contacts, on its own or with the Email API.
- **A side project that should stay free:** a service whose free plan is clearly permanent, such as Resend's 3,000 emails a month.

## FAQ

### Is SendGrid free?

Only as a 60-day trial: 100 emails a day, no card. After 60 days, sending stops until you upgrade. Twilio retired SendGrid's permanent free plans from 27 May 2025. Paid plans start at $19.95 a month for 50,000 emails.

### How much does SendGrid cost?

The Email API's Essentials plan is $19.95 a month for 50,000 emails or $34.95 for 100,000. Pro is $89.95 for 100,000, rising to $1,099 for 2.5 million. Marketing Campaigns starts at $15 a month.

### What is the difference between SendGrid Essentials and Pro?

Pro adds a dedicated IP, subusers, single sign-on, email address validations, 7 days of email activity instead of 3, and up to 1,000 teammates instead of 1. It also covers volumes above 100,000 emails a month, which Essentials does not.

### What happens if I go over my SendGrid plan?

On a paid plan, the extra emails are billed on the next month's invoice, at a rate SendGrid says varies month to month. On the free trial you cannot go over the 100-a-day limit.

### Does SendGrid include a dedicated IP?

Pro and Premier include one, and can buy more. Essentials and the free trial do not.

### Does SendGrid have a free plan for marketing email?

Marketing Campaigns has the same kind of 60-day trial, with 100 contacts and 100 emails a day, and the console locks when it ends. Paid plans start at $15 a month on Basic.
