---
title: "How to stop bot signups: honeypots, rate limits, CAPTCHAs"
description: Stop fake signups with cheap checks first (a honeypot field, a time-to-submit check, rate limits, a disposable domain list and double opt-in), then add an invisible challenge such as Cloudflare Turnstile, hCaptcha, reCAPTCHA, Friendly Captcha or ALTCHA. With Node.js code and a price comparison.
kind: How to
date: 2026-12-18
checked: 2027-01-01
author: andrian
---

To stop bot signups on a form, stack several cheap checks on your server before you reach for a CAPTCHA. Add a hidden honeypot field that people never fill in, reject forms sent back faster than a person can type, limit signups per IP address and per email domain, block disposable email domains, and only add people to your list after they click a confirmation link. Most simple bots fail the first two checks. If bots still get through, add an invisible challenge such as Cloudflare Turnstile, which is free, or a privacy-focused option such as Friendly Captcha or ALTCHA.

For the disposable domain check, Unspam's free [disposable email domains list](https://unspam.email/disposable-email-domains) is rebuilt every night and can be downloaded by a script. We read every price and limit below on each vendor's own page on 18 December 2026, and re-read them on 1 January 2027.

## TL;DR

- **Start with free checks on your server.** A honeypot field and a time-to-submit check stop most form-filling scripts, cost nothing and don't bother real people.
- **Rate limit by IP and by email domain.** One person or one bot shouldn't be able to create hundreds of accounts in an hour.
- **Block disposable domains.** Unspam's free list had 70,417 confirmed and 43,465 suspected domains on 1 January 2027.
- **Use double opt-in.** It is the main defence against signup bombing, where bots sign up other people's addresses to flood their inboxes.
- **Add an invisible challenge if bots still get through.** Cloudflare Turnstile is free with unlimited challenges. reCAPTCHA and hCaptcha are free up to 10,000 a month. Friendly Captcha focuses on privacy and starts at €9 a month, with a free plan for non-commercial sites. ALTCHA's open-source widget is free to self-host, and its Cloud starts at €47 a month.
- **Always check on the server.** Anything that only runs in the browser can be skipped.

## What bot signups cost you

Bots fill in signup forms for many reasons: to plant spam links in profiles, to test stolen card numbers, to claim free trials, or to flood someone else's inbox. Each fake signup costs you something:

- **Bounces and spam complaints.** You send a welcome email to an address that doesn't exist, or to a person who never signed up. Mailbox providers count both against you.
- **Wrong numbers.** Fake accounts inflate signups and pull down every conversion and open rate you track.
- **Real costs.** Free trials, SMS codes and API credits all cost money when a bot claims them.

## Signup bombing: why your form can hurt strangers

Signup bombing, also called list bombing or subscription bombing, is when a bot submits one victim's email address to thousands of forms. The victim gets a flood of "Welcome" and "Confirm your subscription" emails. Attackers often do this to bury an important email, such as a bank's alert about a payment they just made, under the noise.

Your form can be part of the attack even if nothing about it looks broken. Every message it sends goes to a person who didn't ask for it, and some of them mark it as spam. That hurts your sender reputation.

Double opt-in limits the damage. The form sends one confirmation email and nothing else until the person clicks the link. The victim gets one message from you, not a weekly newsletter. To make your form useless for this attack:

- **Send at most one confirmation email per address in a time window,** for example once a day, however many times the address is submitted.
- **Keep the confirmation email plain.** No marketing content, so the message can't be used to deliver spam.
- **Don't add unconfirmed addresses to any list.** Delete them after a few days if nobody clicks.

## Layer 1: Add a honeypot field

A honeypot is an extra form field that real people never see. Simple bots fill in every field they find, so if this one has a value, the signup came from a script.

Hide it so that screen readers and keyboard users skip it too, not only sighted users:

```html
<form method="post" action="/signup">
  <label for="email">Email</label>
  <input id="email" name="email" type="email" required>

  <!-- Honeypot: hidden from people, screen readers and the Tab key -->
  <div class="hp" aria-hidden="true">
    <label for="website">Leave this field empty</label>
    <input id="website" name="website" type="text"
           tabindex="-1" autocomplete="off">
  </div>

  <input type="hidden" name="form_token" value="{{ formToken }}">
  <button type="submit">Sign up</button>
</form>

<style>
  .hp { position: absolute; left: -10000px; width: 1px; height: 1px; overflow: hidden; }
</style>
```

- `aria-hidden="true"` keeps screen readers from reading the field.
- `tabindex="-1"` keeps the Tab key from landing on it.
- `autocomplete="off"` asks the browser not to fill it in. Some password managers ignore this, so check your form with the common ones, and pick a field name they don't fill, if they do.
- Moving the field off screen with CSS works better than `type="hidden"`, which many bots know to skip.

## Layer 2: Check the time to submit

A person needs at least a few seconds to type an email address and press a button. Many bots send the form back in under a second. When you render the form, put the current time in a hidden field, signed with a secret so a bot can't change it. When the form comes back, reject it if it was too fast, too old, or the signature doesn't match.

This Node.js module does the honeypot and timing checks. It uses only built-in modules:

```js
// signup-guard.mjs
import { createHmac, timingSafeEqual } from "node:crypto";

const SECRET = process.env.FORM_SECRET || "change-me";
const MIN_SECONDS = 3;        // faster than this is not a person
const MAX_SECONDS = 60 * 60;  // older forms must be reloaded

// 1. When you render the form, sign the time it was shown.
export function formToken(now = Date.now()) {
  const sig = createHmac("sha256", SECRET).update(String(now)).digest("hex");
  return `${now}.${sig}`;
}

// 2. When the form comes back, run the cheap checks.
export function checkForm(body, now = Date.now()) {
  // Honeypot: real people never see this field, so it stays empty.
  if (body.website) return "honeypot";

  // Time to submit: the token must be ours, and not too fast or too old.
  const [ts, sig] = String(body.form_token || "").split(".");
  const expected = createHmac("sha256", SECRET).update(ts).digest("hex");
  if (!sig || sig.length !== expected.length ||
      !timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return "bad-token";
  const seconds = (now - Number(ts)) / 1000;
  if (seconds < MIN_SECONDS) return "too-fast";
  if (seconds > MAX_SECONDS) return "expired";

  return "ok";
}
```

Given five sample submissions, `checkForm` returns:

```
person:   ok
honeypot: honeypot
too fast: too-fast
forged:   bad-token
no token: bad-token
```

Password managers and autofill can fill a form in under a second, so keep the minimum low: 2 or 3 seconds. When a form fails, show a neutral message such as "Something went wrong, please try again", and don't say which check failed.

## Layer 3: Rate limit by IP and by email domain

Honeypots stop simple scripts. A more careful bot fills only the visible fields and waits a few seconds. Rate limits cap how much damage it can do.

- **Per IP address:** a few signups an hour is plenty for one home or office connection.
- **Per email domain:** many signups from one small domain in an hour usually means someone is generating addresses. Leave out the big free providers such as Gmail and Outlook, or real users will hit the limit.
- **Per email address:** at most one confirmation email a day, as in the signup bombing section above.

```js
// rate-limit.mjs
// Fixed-window counters in memory. Use Redis or your database
// if you run more than one server.
const windows = new Map();
const HOUR = 60 * 60 * 1000;
const BIG_PROVIDERS = new Set(["gmail.com", "outlook.com", "hotmail.com", "yahoo.com", "icloud.com"]);

export function overLimit(key, limit, windowMs, now = Date.now()) {
  const w = windows.get(key);
  if (!w || now - w.start >= windowMs) {
    windows.set(key, { start: now, count: 1 });
    return false;
  }
  w.count += 1;
  return w.count > limit;
}

export function checkRates(ip, email, now = Date.now()) {
  const domain = email.split("@").pop().toLowerCase();
  if (overLimit(`ip:${ip}`, 5, HOUR, now)) return "ip-limit";
  if (!BIG_PROVIDERS.has(domain) &&
      overLimit(`domain:${domain}`, 20, HOUR, now)) return "domain-limit";
  return "ok";
}
```

With a limit of 5 an hour per IP, seven signups from one address return `ok` five times, then `ip-limit` twice. With 20 an hour per domain, the 21st signup from `newdomain.test` returns `domain-limit`. Pick limits from your own traffic: a school or a large office can share one IP address.

## Layer 4: Block disposable email domains

Some bots, and some people, sign up with throwaway inboxes from services such as Mailinator. Check the domain against a list that is updated often, and include parent domains, because many of these services hand out subdomains.

![Unspam's disposable email domains list, with a box to check up to 100 addresses or domains, and counts of 67,837 confirmed and 43,311 suspected domains, updated 18 December 2026.](/guides/stop-bot-signups-forms/disposable-domains-list.jpg "Unspam's disposable email domains list, 18 December 2026")

[Unspam's disposable email domains list](https://unspam.email/disposable-email-domains) is free, rebuilt every night, and comes as TXT, CSV or JSON at stable URLs. On 1 January 2027 it had 70,417 confirmed and 43,465 suspected domains, with 4,642 added in the previous 14 days. Block confirmed domains, and ask for a confirmation click for suspected ones.

This handler puts all four layers together. It loads the confirmed list when the app starts:

```js
// handler.mjs
import { checkForm } from "./signup-guard.mjs";
import { checkRates } from "./rate-limit.mjs";

const LIST_URL =
  "https://unspam.email/download/disposable-domains/disposable-email-domains-confirmed.txt";
let disposable = new Set();

export async function loadDisposable() {
  try {
    const res = await fetch(LIST_URL);
    if (!res.ok) return; // keep the old list
    const next = new Set((await res.text()).split("\n").map((d) => d.trim()).filter(Boolean));
    if (next.size > 10000) disposable = next;
  } catch {
    // network error: keep the old list
  }
}

function isDisposable(email) {
  const labels = email.split("@").pop().toLowerCase().split(".");
  while (labels.length >= 2) {
    if (disposable.has(labels.join("."))) return true;
    labels.shift();
  }
  return false;
}

// Returns null to accept, or a reason to reject.
export function screenSignup(body, ip) {
  const form = checkForm(body);
  if (form !== "ok") return form;
  const email = String(body.email || "").trim();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return "bad-email";
  const rate = checkRates(ip, email);
  if (rate !== "ok") return rate;
  if (isDisposable(email)) return "disposable";
  return null;
}
```

Call `loadDisposable()` once at startup and once a day after that. With the list loaded, `jane@example.com` is accepted, and both `x@mailinator.com` and `x@abc.mailinator.com` return `disposable`.

A domain list can't tell you whether a mailbox exists. To check that before your first campaign, Unspam's [email verifier](https://unspam.email/email-verifier) checks syntax, MX records and the mailbox itself without sending mail, and flags disposable, role-based and catch-all addresses. It gives 10 free single checks a day with no sign-up, and takes lists of up to 100,000 rows. For how verifiers deal with domains that accept every address, see [the best email verifiers for catch-all domains](/guides/catch-all-email-verifiers/).

## Layer 5: Use double opt-in

Double opt-in means you send one email with a confirmation link, and only add the address to your list when someone clicks it. It stops:

- Bots that type made-up addresses, because nobody clicks.
- Signup bombing, because the victim gets one email, not a series.
- Typos such as `gmial.com`, because the email never arrives.

The cost is that some real people never click. Keep the email short, send it at once, and put the button near the top.

## Layer 6: Add an invisible challenge

If bots still get through, add a challenge service. Its script runs in the visitor's browser, decides whether the visitor looks like a person, and adds a token to the form. Your server then sends that token to the service to check it. Without the server check, the challenge does nothing, because a bot can send the form without running the script.

### Cloudflare Turnstile

![Cloudflare Turnstile's product page, titled Verify Visitors Without CAPTCHA, with a Start building for free button.](/guides/stop-bot-signups-forms/cloudflare-turnstile.jpg "Cloudflare Turnstile, 18 December 2026")

[Turnstile](https://www.cloudflare.com/products/turnstile/) is free. Its [plans page](https://developers.cloudflare.com/turnstile/plans/) lists the Free plan with unlimited challenges, up to 20 widgets and 10 hostnames per widget, and 7 days of analytics. Enterprise, priced through sales, adds unlimited widgets, up to 200 hostnames per widget, removing the Cloudflare branding and use in China. Both plans list WCAG 2.2 AAA compliance.

It has three [widget modes](https://developers.cloudflare.com/turnstile/concepts/widget/): Managed, which shows a checkbox only to visitors it finds risky; Non-interactive, which shows a small widget but never asks for a click; and Invisible, which shows nothing. Cloudflare says Turnstile never harvests data for ad retargeting.

Checking the token on your server:

```js
export async function verifyTurnstile(token, ip) {
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      secret: process.env.TURNSTILE_SECRET,
      response: token,
      remoteip: ip,
    }),
  });
  const data = await res.json();
  return data.success === true;
}
```

### Google reCAPTCHA

![The reCAPTCHA pricing table on Google Cloud, showing Essentials free up to 10,000 assessments, Premium with an $8 flat fee from 10,001 to 100,000 assessments, and Enterprise at $1 per 1,000.](/guides/stop-bot-signups-forms/recaptcha-pricing.jpg "reCAPTCHA pricing on Google Cloud, 18 December 2026")

reCAPTCHA is now sold as part of Google Cloud Fraud Defense, and only the first 10,000 checks a month are free. Google's [pricing table](https://cloud.google.com/security/products/recaptcha) lists three tiers:

- **Essentials:** free up to 10,000 assessments a month.
- **Premium:** needs a billing account in Google Cloud. The first 10,000 assessments are free, 10,001 to 100,000 cost a flat $8, and above 100,000 it is $1 per 1,000.
- **Enterprise:** a fixed monthly commitment at $1 per 1,000 assessments, with a 12-month minimum.

The 10,000 free assessments count across your whole organization, all sites and accounts together.

[reCAPTCHA v3](https://developers.google.com/recaptcha/docs/v3) never shows a challenge. It returns a score from 0.0 (very likely a bot) to 1.0 (very likely a person), and Google suggests a threshold of 0.5 to start. You decide what to do with a low score, such as asking for email confirmation instead of blocking. Google marks that v3 page as deprecated and points to its Google Cloud Fraud Defense documentation.

### hCaptcha

[hCaptcha's plans](https://www.hcaptcha.com/plans) start with Basic, free up to 10,000 requests a month. [Pro](https://www.hcaptcha.com/pro) costs $99 a month billed yearly, or $139 billed monthly, with 100,000 evaluations a month included and $0.99 per 1,000 after that. Pro adds a 99.9% passive mode, in which hCaptcha says fewer than 0.1% of real users see a challenge, and custom themes. Invisible mode, with no checkbox, works on every plan, Basic included, by hCaptcha's docs, though its Pro page also lists it. Enterprise, priced through sales, adds risk scores and a fully passive mode.

### Friendly Captcha

[Friendly Captcha](https://friendlycaptcha.com/) is fully automated for the visitor and has no image labeling tasks. It says it uses no cookies and doesn't store personal data. Plans start at €9 a month for 1 domain and 1,000 requests, then €39 for 5 domains and 5,000 requests, and €200 for 50 domains and 50,000 requests, each with a 30-day free trial. A free plan for non-commercial sites with low traffic covers 1 domain and 1,000 requests a month.

### ALTCHA

[ALTCHA](https://altcha.org/) uses a proof-of-work puzzle that runs in the background, and says it uses no cookies or tracking. Its widget is open source under the MIT license on [GitHub](https://github.com/altcha-org/altcha), so you can run it on your own server for free. The hosted [ALTCHA Cloud](https://altcha.org/pricing/) adds risk signals that show an accessible check only to visitors who look automated. It costs €47 a month for 3 sites, €137 for 10 sites and €187 for 50 sites, billed monthly, each with a 30-day free trial.

## Challenge services compared

| Service | Free tier | Paid price | Privacy notes | Asks the user to do something? |
| --- | --- | --- | --- | --- |
| Cloudflare Turnstile | Unlimited challenges, up to 20 widgets | Enterprise, through sales | Says it never harvests data for ad retargeting | Only in Managed mode, and only for risky visitors |
| Google reCAPTCHA | 10,000 assessments a month per organization | $8 flat to 100,000, then $1 per 1,000 | Google script on your page. Premium needs a Google Cloud billing account | v3: never, it returns a score |
| hCaptcha | 10,000 requests a month | Pro $99 a month yearly, $139 monthly | Says it complies with GDPR, CCPA, LGPD and PIPL | Invisible mode on all plans. In Pro's 99.9% passive mode, under 0.1% of users see a challenge |
| Friendly Captcha | Non-commercial, 1,000 requests a month | From €9 a month | No cookies, no personal data stored, by its own description | No image tasks, fully automated |
| ALTCHA | Open-source widget, self-hosted | Cloud from €47 a month | No cookies or tracking, self-hosting possible | No, except a check for visitors that look automated on Cloud |

## Which layers you need

- **A small newsletter form:** honeypot, time check, double opt-in. That is often enough.
- **A SaaS signup with a free trial:** all of the above, plus rate limits, the disposable domain list and Turnstile or another invisible challenge.
- **A form under active attack:** turn on a challenge service first, then add the free layers so you rely on it less.

Watch what you block. Log each rejection with its reason, and look at the numbers each week. If the time check rejects many signups, your minimum may be too high. If many signups come in but few confirm, bots are getting past your other layers.

## Related guides

- [How to block disposable emails on signup forms](/guides/block-disposable-emails-signup-forms/)
- [How to fix email typos at signup](/guides/email-typo-correction-signup/)
- [Best email verification APIs in 2027](/guides/email-verification-apis/)

## FAQ

### What is the best way to stop bot signups without a CAPTCHA?

Combine a honeypot field, a signed time-to-submit check, rate limits per IP and per email domain, a disposable domain list such as [Unspam's](https://unspam.email/disposable-email-domains), and double opt-in. All of them run on your server, cost nothing and don't ask real people to do anything.

### Do honeypot fields hurt accessibility?

Not if you hide them properly. Put the field in a container with `aria-hidden="true"`, give the input `tabindex="-1"` and `autocomplete="off"`, and move it off screen with CSS. Screen readers then skip it, the Tab key never lands on it, and the browser shouldn't fill it in.

### Is Cloudflare Turnstile really free?

Yes. On 1 January 2027, Cloudflare's plans page listed the Free plan with unlimited challenges, up to 20 widgets and 10 hostnames per widget. Enterprise, priced through sales, adds more widgets and hostnames and removes the branding.

### Is reCAPTCHA still free?

Up to 10,000 assessments a month for your whole Google Cloud organization. Above that, the Premium tier costs a flat $8 up to 100,000 assessments, then $1 per 1,000.

### What is signup bombing?

It is when bots submit one person's email address to thousands of signup forms, so their inbox fills with welcome and confirmation emails. It is often used to hide an important email, such as a bank alert. Double opt-in and a limit of one confirmation email per address per day keep your form from being used this way.

### Will a disposable email check stop bots?

It stops bots and people who use throwaway inboxes, but not bots that use real or made-up addresses at ordinary domains. Use it as one layer, together with a honeypot, rate limits and double opt-in.
