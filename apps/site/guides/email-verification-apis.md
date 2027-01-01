---
title: "Best email verification APIs in 2027: price per 1,000"
description: Eight email verification APIs compared on what 1,000 and 10,000 checks cost, free checks, real-time and bulk endpoints, what unknown and catch-all results cost, and SDKs.
kind: Roundup
date: 2026-12-18
checked: 2027-01-01
author: andrian
---

The cheapest email verification API at volume is MillionVerifier: $39 for 10,000 checks and $449 for 1 million, with unknown results free. For 1,000 checks, Bouncer and NeverBounce both sell a $8 pack. For a check inside a signup form, pick an API with a real-time (synchronous) endpoint, such as Bouncer, Kickbox, ZeroBounce or Emailable. For cleaning lists and checking signups after the fact, Unspam's [email verifier](https://unspam.email/email-verifier) API costs $6.40 for 1,000 checks a month and $42.40 for 10,000 a month on its Custom plan, but it is asynchronous: you start a check and collect the result.

We read every price, free allowance and API detail below on each vendor's own pricing pages and API docs on 18 December 2026, and re-read them on 1 January 2027. No price changed. MillionVerifier's developer docs did not load on 1 January 2027, so its timeout and code samples are as of 18 December. Prices are in US dollars unless we say otherwise.

## TL;DR

- **Cheapest at volume: MillionVerifier.** $3.90 per 1,000 in its smallest pack (10,000 for $39), down to $0.44 per 1,000 at 1 million. Credits never expire.
- **Cheapest one-time pack of 1,000: Bouncer or NeverBounce.** Both sell 1,000 checks for $8. NeverBounce's credits expire after 12 months; Bouncer's don't. Unspam's one-time top-up of 1,000 is also $8, but needs an active Custom plan, and its monthly allowance of 1,000 is $6.40.
- **For a check inside a signup form: Kickbox, Bouncer, ZeroBounce, NeverBounce or MillionVerifier.** Each has a documented synchronous endpoint with a timeout you set.
- **Best for EU data: Bouncer or ZeroBounce.** Bouncer says it stores data in the EU. ZeroBounce has a separate EU API endpoint.
- **Unknown results are free at almost all of them.** Bouncer, ZeroBounce, Kickbox, Emailable, MillionVerifier and Unspam all say so. NeverBounce and Abstract API don't say on the pages we read.
- **Unspam's API is asynchronous.** It suits list cleaning and checks after signup more than blocking an address while the visitor waits.

## Email verification APIs compared

| API | 1,000 checks | 10,000 checks | Free checks | Real-time endpoint | Bulk endpoint | Unknown results | SDKs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| MillionVerifier | $39 (smallest pack is 10,000) | $39 pack | 100 credits | Yes, timeout 2 to 60 s | Yes, CSV upload | Free | Code samples only |
| Bouncer | $8 pack | $60 pack | 100 credits | Yes, timeout 10 s default | Yes, async batch | Free | None listed |
| ZeroBounce | $39 (smallest pack is 2,000) | $129 pack, or $99 a month on ZeroBounce ONE | 100 a month | Yes, timeout 3 to 60 s | Yes, 200 per batch call, plus file API | Free | 13 languages |
| Kickbox | $10 pack | $70 pack | 100 | Yes, timeout 6 s default | Yes, up to 1 million per batch | Refunded | Node.js, PHP, Python, Ruby |
| Emailable | $38 or €38 (smallest pack is 5,000) | €60 pack (shown to us in euros) | 250 credits | Yes, timeout 5 s default | Yes, up to 50,000 per batch | Refunded | Ruby, Node.js, Python, CLI |
| NeverBounce | $8 pack | $50 pack, or $49 a month on Growth | Free test credits, amount not stated | Yes, timeout you set | Yes, async jobs | Not stated | PHP, Ruby, Node.js, Python, Go, .NET, Java |
| Abstract API | $19 a month (5,000 a month) | $39 a month (15,000 a month) | 100 requests | Yes, 3 to 5 requests a second on Starter | Bulk CSV upload on paid plans | Not stated | None listed |
| Unspam | $6.40 a month on the Custom plan | $42.40 a month on the Custom plan | 10 a day, no sign-up | No, async only | Yes, up to 100,000 per list | Free | None listed, OpenAPI document |

A "pack" is a one-time purchase of credits. "A month" is a subscription allowance. The timeouts are how long the API will wait for a mail server before it answers, not how fast it usually is.

## How we compared them

We looked at what a developer adding verification to an app needs to know:

- **Price for 1,000 and 10,000 checks**, at the cheapest pay-as-you-go pack or plan that covers that number.
- **Free checks** to try the API.
- **A real-time endpoint**: one request in, one result out, while your code waits. This is what you need to check an address before you create an account.
- **A bulk endpoint**: send a list, get the results later.
- **What unknown and catch-all results cost.** An unknown result means the mail server didn't give a clear answer. A catch-all domain accepts mail for any address, so a mailbox check can't confirm it. Our [catch-all email verifiers guide](/guides/catch-all-email-verifiers/) covers that problem in depth.
- **SDKs**, or official client libraries.

## 1. MillionVerifier: cheapest at volume

[MillionVerifier](https://www.millionverifier.com/) sells credits that never expire. Its smallest pack is 10,000 for $39 ($3.90 per 1,000). 25,000 cost $59, 50,000 cost $89, 100,000 cost $149 and 1 million cost $449 ($0.44 per 1,000). A free account gets 100 credits.

**API:** its [developer docs](https://developer.millionverifier.com/) describe a single-check endpoint with a `timeout` you can set from 2 to 60 seconds (20 by default), and a separate bulk API where you upload a CSV file and fetch the report later. Its home page calls the API "sub-second", which is its own claim. The docs show code samples in PHP, Go, Python, Ruby, Java, Node.js and C#, but don't name an official SDK.

**Unknown and catch-all:** its catch-all page says it doesn't charge for "Unknown" or unresolved "Catch-All" results, and that it resolves 30% to 40% of catch-all addresses into valid or invalid.

**What it doesn't do:** there is no pack under 10,000, so a small test costs $39 after the free 100. The docs don't state a rate limit.

## 2. Bouncer: small packs and EU data storage

[Bouncer](https://www.usebouncer.com/pricing/) sells pay-as-you-go credits from 1,000 for $8. 10,000 cost $60, 100,000 cost $400 and 1 million cost $2,000. Credits never expire, and new accounts get 100 free credits. It never charges for duplicates or "unknown" results.

**API:** its [docs](https://docs.usebouncer.com/) list real-time (synchronous), batch (asynchronous) and batch synchronous endpoints. The real-time call waits 10 seconds by default, up to 30, and is limited to 1,000 requests a minute. Its verification page says single checks take "seconds".

**Catch-all:** the response has an `acceptAll` field. Bouncer says it resolves catch-alls on Google and Microsoft infrastructure, "where most tools return unknown".

**EU hosting:** its verification page lists "EU data storage" and its FAQ says data is stored in the EU.

**What it doesn't do:** we found no SDKs in its docs. It also sells a separate form product, Bouncer Shield, for real-time checks on web forms.

## 3. ZeroBounce: most SDKs, and an EU endpoint

[ZeroBounce](https://www.zerobounce.net/email-validation-pricing) sells pay-as-you-go credits from a minimum of 2,000 for $39. 10,000 cost $129. Its ZeroBounce ONE subscription starts at $99 a month for 10,000 credits, so at 10,000 a month the subscription is cheaper. The free plan refills 100 validation credits every month. Unknown results are free.

![ZeroBounce's pricing page with the Pay-As-You-Go tab open, showing 10,000 email validation credits for $129 at $0.0129 per credit, and a minimum of 2,000 credits.](/guides/email-verification-apis/zerobounce-pricing.jpg "ZeroBounce's pricing page, 18 December 2026")

**API:** the validate endpoint takes a `timeout` from 3 to 60 seconds, 30 by default. A batch endpoint takes up to 200 addresses per call, and a bulk file API handles larger lists. There are three base URLs: default, US and EU (`api-eu.zerobounce.net`). ZeroBounce lists official wrappers for Java, JavaScript, Python, PHP, Ruby, Delphi, C, C++, C#, iOS, Android, Go and Rust.

**Catch-all:** `catch-all` is its own status. Scoring an address with its AI Scoring costs one more credit.

**What it doesn't do:** there is no pack smaller than 2,000. Its quick start says the API may not be used inside a third-party product without approval.

## 4. Kickbox: clear real-time API and official libraries

[Kickbox](https://kickbox.com/pricing/) lists 100 verifications free, 1,000 for $10, 10,000 for $70, 100,000 for $500 and 1 million for $2,999. If it can't give a definite result, it refunds the credit.

**API:** the [single verification API](https://docs.kickbox.com/docs/single-verification-api) has a `timeout` in milliseconds, 6,000 by default and up to 30,000. Its docs point to this endpoint for checks "at point-of-capture, such as in a web form." The batch API takes up to 1 million addresses in one asynchronous request, with an optional callback URL. Official libraries cover Node.js, PHP, Python and Ruby.

**Catch-all:** the response has an `accept_all` field.

**EU:** its pricing page says verification and support are based in both the US and the EU.

**What it doesn't do:** it costs more per check than MillionVerifier, Bouncer or NeverBounce at 10,000.

## 5. Emailable: bulk speed and a 250-credit trial

[Emailable](https://emailable.com/pricing/) sells a minimum of 5,000 credits. The currency follows the visitor: one read of the page showed $38 for 5,000, and our browser showed €38 for 5,000 and €60 for 10,000. Its monthly option is 32.30 for 5,000 credits, in the same currency. New accounts get 250 free credits. Credits never expire, and credits spent on unknown results and duplicates come back when a list finishes.

**API:** the [verify endpoint](https://emailable.com/docs/api/emails/) takes a `timeout` from 2 to 10 seconds, 5 by default. A batch endpoint takes up to 50,000 addresses. Its pricing page says it typically processes 10,000 addresses in under 3 minutes. Client libraries cover Ruby, Node.js and Python, plus a command-line tool.

**Catch-all:** the `accept_all` check is off by default on the verify endpoint, and its docs say turning it on "heavily impacts" response time.

**What it doesn't do:** there is no pack under 5,000.

## 6. NeverBounce: $8 to start, $50 for 10,000

[NeverBounce](https://neverbounce.com/pricing) sells pay-as-you-go credits from 1,000 for $8. 10,000 cost $50. Credits expire 12 months after purchase. Its Growth plan is $49 a month for up to 10,000. It offers free test credits but doesn't say how many.

![NeverBounce's pricing page, with Pay as you go at $50 for 10,000 credits, the Growth plan at $49 a month, and a note that credits expire 12 months after purchase.](/guides/email-verification-apis/neverbounce-pricing.jpg "NeverBounce's pricing page, 18 December 2026")

**API:** the [single check endpoint](https://developers.neverbounce.com/reference/single-check) returns `valid`, `invalid`, `disposable`, `catchall` or `unknown`, and takes a `timeout` in seconds. A jobs endpoint verifies lists asynchronously. Its docs link official API wrappers for PHP, Ruby, Node.js, Python, Go, .NET and Java, and a JavaScript widget for forms.

**What it doesn't do:** the pages we read don't say whether unknown results are charged. Pay-as-you-go credits expire.

## 7. Abstract API: monthly plans with a speed claim

[Abstract API](https://www.abstractapi.com/api/email-verification-validation-api) is a subscription. The free plan has 100 requests. Starter costs $19 a month for 5,000 requests, or $39 a month for 15,000. Billed annually, Starter is $17 a month for 60,000 requests a year. Starter allows 3 requests a second at 5,000 a month and 5 at 15,000.

**API:** Abstract says a full validation returns "in under 300ms", which is its own figure. Catch-all domains are flagged with an `is_catchall` field rather than guessed. Paid plans add bulk CSV upload.

**What it doesn't do:** the page doesn't say whether unknown results use a request, and we found no SDKs or EU hosting statement. A limit of 3 to 5 requests a second is low for bulk work through the API.

## 8. Unspam: list cleaning and checks after signup

[Unspam's email verifier](https://unspam.email/email-verifier) checks syntax, MX records, the mailbox (an SMTP probe that sends no mail), disposable providers, role addresses and catch-all domains. Each result is deliverable, risky, disposable, undeliverable or unknown, with a reason and an action: keep, review, remove or retry later. Ten single checks a day are free with no sign-up.

![Unspam's pricing page with the Custom plan set to 10,000 email verifications a month, at $4.24 per 1,000 instead of $6.40, for $42.40 a month.](/guides/email-verification-apis/unspam-pricing.jpg "Unspam's pricing page, 18 December 2026")

**Pricing:** the API and list verification come with the [Custom plan](https://unspam.email/pricing), from a $5 monthly minimum. A monthly allowance costs $6.40 per 1,000 at 1,000 a month, $4.24 per 1,000 at 10,000 a month ($42.40), $2.58 per 1,000 at 100,000 a month ($258), and $1.89 per 1,000 at 200,000 a month. One-time top-up credits cost $8.00 per 1,000 at 1,000 and $5.30 per 1,000 at 10,000; they need an active Custom plan and never expire.

**What you pay for:** each unique address with a definitive result (deliverable, risky, disposable or undeliverable) uses one credit. Duplicates, malformed addresses and unknown results are free. Yahoo and AOL accept every address during a mailbox check, so they come back as "can't be verified" and aren't charged.

**API:** the [verification API](https://unspam.email/email-verification-api) is asynchronous. You start a single check, get an id, and read the result when its status is completed. Lists of up to 100,000 addresses go in as JSON or as a CSV or TXT file of up to 20 MB, and you page through the results when the list finishes. The rate limit is 100 requests a minute. The docs give no typical time for a single check and list no SDKs; parameters are in an OpenAPI document. An MCP server exposes the same checks to AI assistants.

**What it doesn't do:** there is no synchronous endpoint, so it fits a check right after signup (before your first email) better than blocking the form while the visitor waits. It flags catch-alls as risky and charges for them, without trying to resolve them. The pages we read don't state where data is hosted.

## Which should you choose?

- **Real-time check inside a signup form:** Kickbox, Bouncer, ZeroBounce, NeverBounce or MillionVerifier. All document a synchronous endpoint and a timeout you control. Set the timeout low (a few seconds) and let the signup through if the check times out, so a slow mail server doesn't block a real person. Emailable works too, but leave its accept-all check off for speed.
- **Bulk list cleaning:** MillionVerifier for price, Emailable for its stated speed, or Unspam if you already use it for deliverability tests and want verification on the same bill.
- **Checks after signup, before the first send:** Unspam's async API fits here: start a check when the account is created and act on the result before your welcome sequence or first campaign.
- **Cheapest at volume:** MillionVerifier, at $149 for 100,000 and $449 for 1 million. At 100,000 a month, Unspam's allowance is $258 ($2.58 per 1,000), against one-time packs of 100,000 at $400 at Bouncer and NeverBounce, $500 at Kickbox and $649 at ZeroBounce.
- **EU hosting:** Bouncer (EU data storage) or ZeroBounce (EU endpoint). Kickbox says it verifies in both the US and the EU.
- **Just trying it out:** Emailable's 250 free credits are the largest stated one-time free allowance here. ZeroBounce gives 100 a month, and Unspam gives 10 a day without an account.

## Related guides

- [How to check if an email address exists without sending mail](/guides/check-if-email-exists/)
- [How to clean an email list before a campaign](/guides/email-list-hygiene/)
- [How to block disposable emails on signup forms](/guides/block-disposable-emails-signup-forms/)
- [How to fix email typos at signup](/guides/email-typo-correction-signup/)

## FAQ

### What is the cheapest email verification API?

At volume, MillionVerifier: $39 for 10,000, $89 for 50,000 and $449 for 1 million, with credits that never expire. The cheapest one-time pack of 1,000 checks is $8, at Bouncer and NeverBounce. Unspam's monthly allowance on its Custom plan is $6.40 for 1,000 checks and $258 for 100,000 ($2.58 per 1,000), which at 100,000 is cheaper than Bouncer's $400 pack or Kickbox's $500.

### Do email verification APIs charge for unknown results?

Most don't. Bouncer, ZeroBounce, Kickbox, Emailable, MillionVerifier and Unspam all say unknown results are free or refunded. NeverBounce and Abstract API don't say on the pages we read.

### Can I verify emails in real time on a signup form?

Yes, with an API that has a synchronous endpoint: Kickbox, Bouncer, ZeroBounce, Emailable, MillionVerifier, NeverBounce and Abstract API all have one. Call it from your server, not from the browser, so your API key stays private. Unspam's API is asynchronous, so use it right after signup instead.

### How long does a real-time email check take?

It depends on the mail server being checked. The APIs let you cap the wait: Kickbox defaults to 6 seconds, Emailable to 5, Bouncer to 10, MillionVerifier to 20 and ZeroBounce to 30. Abstract API says under 300 milliseconds, and MillionVerifier says sub-second, both by their own figures.

### Which email verification API has EU data hosting?

Bouncer says it stores data in the EU, and ZeroBounce offers an EU endpoint at `api-eu.zerobounce.net`. Kickbox says its verification is based in both the US and the EU.
