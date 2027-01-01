---
title: "How to block disposable emails on signup forms"
description: Stop throwaway addresses at signup: check the domain against a daily disposable email list on your server, verify the mailbox before you send, and handle suspected domains without turning real people away. With code for Node.js and Python.
kind: How to
date: 2026-12-18
checked: 2027-01-01
author: andrian
---

To block disposable emails on a signup form, check the part of the address after the @ against a list of disposable email domains on your server, before you create the account. Load the list once a day, keep it in memory, and check each parent domain too, because many throwaway services hand out subdomains. Refuse domains confirmed as disposable with a short message asking for a permanent address. Then verify the mailbox itself before your first campaign, which catches the invalid addresses a domain list can't.

The simplest free source for that list is Unspam's [disposable email domains list](https://unspam.email/disposable-email-domains), rebuilt every night and free to download as TXT, CSV or JSON. For the mailbox check, Unspam's [email verifier](https://unspam.email/email-verifier) checks syntax, MX records, the mailbox, disposable providers, role addresses and catch-all domains. We read both pages on 18 December 2026 and again on 1 January 2027.

## TL;DR

- **Check the domain on your server, not only in the browser.** A check in JavaScript on the page is easy to skip.
- **Use a list that is updated daily.** New throwaway domains appear all the time: Unspam's list added 4,642 domains in the 14 days to 1 January 2027.
- **Check parent domains.** An address at `abc.mailinator.com` should match `mailinator.com`.
- **Block confirmed domains, review suspected ones.** Unspam splits its list into 70,417 confirmed and 43,465 suspected domains (1 January 2027).
- **Verify the mailbox before you send.** A domain list can't tell you that `jnae@gmail.com` is a typo. An email verifier can.
- **Never block Gmail, Outlook or Yahoo.** Free addresses are not disposable.

## What a disposable email address is

A disposable email address is an inbox that works for minutes or hours and then disappears. Services such as Mailinator, Temp Mail and 10 Minute Mail create one with no sign-up, so someone can receive a confirmation email without giving their real address.

They cost you in three ways:

- **Bounces later.** The welcome email may arrive, but the next one bounces or is never read. Mailbox providers treat hard bounces and unread mail as signs of a careless sender, which can push your other emails toward spam.
- **Misleading numbers.** Signups who will never read anything pull down open and click rates and make every cohort look worse than it is.
- **Repeat signups.** A new throwaway address is free, so one person can claim a free trial, a coupon or a referral bonus again and again.

## Step 1: Get a disposable domain list that stays current

Lists you copy once go stale fast. Use one that is rebuilt on a schedule and has a stable download URL, so your app can fetch it by itself.

![Unspam's disposable email domains list, with a box to check addresses or domains, and counts of 67,837 confirmed and 43,311 suspected domains, updated 18 December 2026.](/guides/block-disposable-emails-signup-forms/disposable-domains-list.jpg "Unspam's disposable email domains list, 18 December 2026")

[Unspam's list](https://unspam.email/disposable-email-domains) is built each night from the same table its email verifier reads. The nightly job merges several openly licensed public lists, including disposable-email-domains (CC0), disposable/disposable (MIT), 7c/fakefilter (BSD 3-Clause) and FGRibreau/mailchecker (MIT), removes duplicates, and leaves out an allowlist of permanent mailbox providers, so Gmail or Yahoo can't be flagged. If a source fails or comes back much shorter than usual, the run stops and the previous list stays.

It comes in two levels:

| Level | What it means | What to do |
| --- | --- | --- |
| Confirmed | Known to hand out temporary inboxes, or a throwaway domain that still accepts mail | Block at signup |
| Suspected | Looks disposable but less certain: old or parked throwaway domains and some alias services | Ask for a confirmation click, or hold for review |

The files are plain text sorted A to Z, one domain per line:

- Confirmed only: `https://unspam.email/download/disposable-domains/disposable-email-domains-confirmed.txt`
- Confirmed and suspected: `https://unspam.email/download/disposable-domains/disposable-email-domains.txt`

CSV and JSON versions sit next to them. The page also has a box where you can paste up to 100 addresses or domains and check them against the list, without sending any mail.

If you republish the list or ship it inside a product, keep the copyright notices and licenses of its sources, which the page lists.

## Step 2: Check the domain on your server at signup

Load the list into memory when your app starts and refresh it once a day. Checking a set in memory takes microseconds, so it adds nothing a user would notice to the signup.

In Node.js:

```js
const LIST_URL =
  "https://unspam.email/download/disposable-domains/disposable-email-domains-confirmed.txt";

let blocked = new Set();

async function loadList() {
  try {
    const res = await fetch(LIST_URL);
    if (!res.ok) return; // keep yesterday's list
    const lines = (await res.text()).split("\n");
    const next = new Set(lines.map((l) => l.trim().toLowerCase()).filter(Boolean));
    if (next.size > 10000) blocked = next; // ignore a short or broken download
  } catch {
    // network error: keep yesterday's list
  }
}

function isDisposable(email) {
  const domain = email.slice(email.lastIndexOf("@") + 1).trim().toLowerCase();
  const labels = domain.split(".");
  // abc.mailinator.com, then mailinator.com
  while (labels.length >= 2) {
    if (blocked.has(labels.join("."))) return true;
    labels.shift();
  }
  return false;
}

await loadList();
setInterval(loadList, 24 * 60 * 60 * 1000);
```

In Python:

```python
import urllib.request

LIST_URL = ("https://unspam.email/download/disposable-domains/"
            "disposable-email-domains-confirmed.txt")
blocked = set()

def load_list():
    global blocked
    try:
        with urllib.request.urlopen(LIST_URL, timeout=30) as res:
            lines = res.read().decode().splitlines()
    except OSError:  # network or HTTP error: keep yesterday's list
        return
    nxt = {l.strip().lower() for l in lines if l.strip()}
    if len(nxt) > 10000:  # ignore a short or broken download
        blocked = nxt

def is_disposable(email):
    labels = email.rsplit("@", 1)[-1].strip().lower().split(".")
    while len(labels) >= 2:
        if ".".join(labels) in blocked:
            return True
        labels.pop(0)
    return False
```

Run the check in the same place you validate the rest of the form, before the account is created. If you also check in the browser for a faster message, keep the server check: anyone can send the form without your page's JavaScript.

## Step 3: Tell people what to do instead

A blocked signup is a person who may still want your product. Say what went wrong and how to fix it:

> Please use a permanent email address. We can't send your account emails to temporary inboxes.

Don't name the rule or the list, and don't reveal which domains you block. For a domain on the suspected list, accept the signup but require a click on a confirmation link before the account is active, or hold it for a manual look.

## Step 4: Verify the mailbox before you send

A domain list only knows about throwaway services. It can't tell you whether a mailbox exists, whether the domain has mail servers, or whether the address is `info@` for a whole team. That is what an email verifier does.

![Unspam's email verifier, with a box for an email address and six checks: syntax, MX records, SMTP probe, disposable, role-based and catch-all.](/guides/block-disposable-emails-signup-forms/email-verifier.jpg "Unspam's email verifier, 18 December 2026")

[Unspam's email verifier](https://unspam.email/email-verifier) runs six checks on each address: syntax, MX records, an SMTP check that asks the mail server whether the mailbox exists without sending mail, the disposable domain list from step 1, role-based addresses such as `info@` and `support@`, and catch-all domains. Each address comes back as deliverable, risky, disposable, undeliverable or unknown, with the reason and an action: keep, review, remove or retry later.

- **Free:** 10 single checks a day, with no sign-up.
- **Lists:** upload a CSV or TXT file of up to 100,000 rows. You see how many credits it needs before you start.
- **What is charged:** each unique address with a definitive result uses 1 credit. Duplicates, malformed addresses and unknown results are free.
- **API:** on the Custom plan, a REST API and an MCP server for AI assistants verify one address or a list of up to 100,000. You start a check and collect the result when it is done.

Because the API works by starting a check and collecting the result, it fits best just after signup, or before your first campaign, rather than inside the form while the person waits. Use the domain list for the instant block at signup, and the verifier to clean what gets through.

Yahoo and AOL accept every address during a mailbox check, so no verifier can confirm those mailboxes. Unspam labels them as can't be verified and doesn't charge for them. For how other verifiers handle domains like this, see [the best email verifiers for catch-all domains](/guides/catch-all-email-verifiers/).

## Step 5: Add the checks a list can't do

- **Double opt-in.** Send a confirmation link and only mail people who click it. It catches typos and addresses that belong to someone else, as well as throwaway inboxes.
- **Rate limits.** Limit signups per IP address and per device in a time window, so one person can't create hundreds of accounts.
- **Watch for new patterns.** If one domain suddenly brings many signups that never confirm, check it against the list and block it yourself.

## Mistakes to avoid

- **Blocking free mail providers.** Gmail, Outlook, Yahoo and iCloud addresses belong to real people. Block throwaway services, not free ones.
- **Treating aliases as disposable.** `jane+news@gmail.com` reaches Jane's normal inbox. Some alias services that forward to a real inbox show up as suspected, not confirmed, for this reason.
- **Using a list you never update.** A list copied from a blog post two years ago misses thousands of new domains.
- **Checking only in the browser.** It improves the message, but it doesn't stop anyone.
- **Letting a failed download empty the list.** Keep the previous list if the new one fails to load or is much shorter, as in the code above.

## Related guides

- [How to stop bot signups on forms](/guides/stop-bot-signups-forms/)
- [How to fix email typos at signup](/guides/email-typo-correction-signup/)
- [Best email verification APIs in 2027](/guides/email-verification-apis/)
- [How to clean an email list before a campaign](/guides/email-list-hygiene/)

## FAQ

### What is the best way to block disposable emails on a signup form?

Check the domain against a daily disposable email list on your server, including parent domains, and block confirmed domains with a clear message. Unspam's free [disposable email domains list](https://unspam.email/disposable-email-domains) has a stable download URL your app can fetch every night. Add an [email verifier](https://unspam.email/email-verifier) and double opt-in to catch the invalid addresses a domain list misses.

### Is there a free list of disposable email domains?

Yes. Unspam's list is free to download as TXT, CSV or JSON and is rebuilt every night. On 1 January 2027 it had 70,417 confirmed and 43,465 suspected domains, 113,882 in all. It merges open lists such as disposable-email-domains on GitHub, which you can also use directly.

### Should I block disposable emails in JavaScript in the browser?

Only as well as on your server. A browser check gives a faster message, but someone can post the form without running your JavaScript, so the server check is the one that stops them.

### Can blocking disposable emails turn away real users?

It can if you block too much. Block only confirmed domains, handle suspected ones with a confirmation click, and never block free providers such as Gmail. Tell people to use a permanent address, so they can still sign up.

### How is a disposable email check different from email verification?

A disposable check looks only at the domain, against a list of throwaway services. Email verification also checks the syntax, the domain's mail servers and whether the mailbox exists, and flags role and catch-all addresses. Unspam's verifier includes the disposable check as one of its six.
