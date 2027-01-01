---
title: "Role-based email addresses: should you send to them?"
description: What role-based addresses like info@ and support@ are, why Mailchimp and Klaviyo block some of them, when sending to them is fine, and a decision table for flagging, segmenting or removing them.
kind: Explained
date: 2026-12-18
checked: 2027-01-01
author: andrian
---

You can send to role-based addresses such as `info@` or `support@`, but only when the inbox asked for your email or is the right contact for what you send. A role-based address belongs to a job or a team, not a person, so several people may read it and none of them may have agreed to your newsletter. That is why some email platforms block the riskiest ones. Keep role addresses that signed up themselves or that you need for orders and business contact, put them in their own segment, and don't import them in bulk from a list you bought or scraped.

We read the role-based address policies of Mailchimp and Klaviyo, and Unspam's [email verifier](https://unspam.email/email-verifier) page, on 18 December 2026, and re-read them on 1 January 2027: nothing had changed.

## TL;DR

- **A role-based address is a shared inbox for a function:** `info@`, `support@`, `sales@`, `admin@`, `billing@`.
- **Some platforms block them.** Mailchimp blocks a list of role addresses when you import contacts. Klaviyo blocks a list of them from marketing emails and says the block can't be lifted.
- **Neither list covers everything.** On 1 January 2027, neither Mailchimp's nor Klaviyo's list included `info@`, `sales@` or `contact@`.
- **The risks:** more readers, more spam complaints, nobody who personally opted in, and sometimes a distribution list behind the address.
- **Sending is fine** for transactional mail, for B2B contact where the role inbox is the right one, and when someone signed up with it.
- **Flag, don't delete.** Mark role addresses with a verifier, keep them in a separate segment, and use double opt-in for new ones.

## What a role-based email address is

A role-based address names a job, a team or a system, not a person. Mail to it lands in a shared inbox, a ticket queue or a forwarding list. Whoever has that job this month reads it.

Common examples:

| Type | Examples |
| --- | --- |
| General contact | `info@`, `contact@`, `hello@`, `office@` |
| Teams | `sales@`, `support@`, `help@`, `marketing@`, `team@` |
| Money and legal | `billing@`, `accounts@`, `compliance@`, `privacy@` |
| Technical | `admin@`, `webmaster@`, `postmaster@`, `hostmaster@`, `abuse@`, `security@` |
| Not meant for replies | `noreply@`, `no-reply@` |

Some of these exist by standard. `postmaster@` is expected on every mail domain, and `abuse@` is where complaints about spam go. Mailing a newsletter to `abuse@` is a reliable way to reach the person whose job is reporting senders.

## What email platforms do with them

Platforms don't agree on one list or one rule. Two examples, read on 1 January 2027:

![Mailchimp's help page "Limits on Role-Based Addresses", explaining that some role addresses are blocked from imports, followed by the start of the blocked list: abuse@, admin@, billing@ and others.](/guides/role-based-email-addresses/mailchimp-role-based-limits.jpg "Mailchimp, Limits on Role-Based Addresses, 18 December 2026")

**Mailchimp** ([Limits on Role-Based Addresses](https://mailchimp.com/help/limits-on-role-based-addresses/)) gives three reasons: these inboxes belong to a function, they are shared or end up abandoned, and some of them bounce or draw complaints often. So it blocks a fixed list of 35 role addresses from imports, including `admin@`, `billing@`, `support@`, `tech@`, `webmaster@` and `noreply@`. The block applies only to imports. Someone with a role address can still join your audience through your signup form, and you can add one as a single contact if you have their express permission. Role addresses also can't be used to sign up for a Mailchimp account.

**Klaviyo** ([Understand role-based email addresses and their impact on deliverability](https://help.klaviyo.com/hc/en-us/articles/17976334449947)) explains that people behind shared inboxes rarely signed up, complain often and bounce more, which hurts your sender reputation. It blocks a fixed list from campaigns and from marketing emails in flows, and skips those recipients with the reason `Skipped: Invalid Email Address`. Flow emails approved as transactional are exempt. The article is firm on one point: "Klaviyo cannot remove blocks for any role-based email addresses." Its list includes `abuse@`, `postmaster@`, `noreply@`, `privacy@` and `unsubscribe@`, but not `support@` or `admin@`.

The gap matters. `info@`, `sales@` and `contact@` were on neither list on 1 January 2027, so both platforms will send to them. Whether you should is your decision, not your platform's.

## Why role-based addresses are risky

- **Nobody in particular agreed.** One person may have typed `info@` into your form two years ago. The four people who read it now never chose your emails.
- **More readers, more complaints.** Every reader can press "Report spam". Each report counts against your sending domain.
- **Distribution lists.** Some role addresses forward to a whole department. One send becomes twenty inboxes, and twenty chances of a complaint.
- **Bounces and dead inboxes.** Role inboxes get closed when a team changes or a tool is replaced. Mailchimp gives abandoned inboxes as one of its reasons.
- **Abuse desks.** Technical addresses like `abuse@` and `postmaster@` are read by people who handle spam for a living.
- **Poor numbers.** Shared inboxes often have filters and auto-replies. Opens and clicks from them say little about real interest.

If you send cold email to companies, these risks add up quickly. For the rest of that list, see the [cold email spam checklist](/guides/cold-email-spam-checklist/).

## When sending to a role address is fine

- **Transactional mail.** Receipts, invoices, password resets and order updates should go to whatever address the customer gave you. If the account owner chose `billing@`, that is where the invoice belongs. Klaviyo exempts approved transactional flows for this reason.
- **B2B where the role inbox is the right contact.** Suppliers, partners and customers often want order or account mail at `orders@` or `accounts@`, not at one person who might leave.
- **The person signed up with it.** A small business owner who uses `hello@` for everything and filled in your form is a real subscriber. Mailchimp's own advice is to let role addresses join through your signup form.
- **Replies to someone who wrote to you.** If `support@` at a customer emailed you, answering it is normal correspondence.

What is not fine: importing a list of `info@` addresses collected from websites and sending them a newsletter.

## What to do with role addresses on your list

### 1. Flag them, don't delete them

Some role addresses are your customers. Deleting every `info@` can cut off invoices and real subscribers. Mark them instead, then decide per group.

An email verifier does the marking. Unspam's email verifier runs six checks on each address, and one of them is role-based, which catches addresses such as `info@`, `support@` and `contact@`.

![Unspam's email verifier page, with a box for an email address and six checks: syntax, MX records, SMTP probe, disposable, role-based (catches info@, support@, contact@) and catch-all.](/guides/role-based-email-addresses/email-verifier.jpg "Unspam's email verifier, 18 December 2026")

On [Unspam's email verifier](https://unspam.email/email-verifier), as we read it on 1 January 2027:

- **Six checks per address:** syntax, MX records, an SMTP probe that asks whether the mailbox exists without sending mail, disposable domains, role-based patterns and catch-all domains.
- **Results:** each address comes back as deliverable, risky, disposable, undeliverable or unknown, with the reason and an action: keep, review, remove or retry later.
- **Free:** 10 single checks a day, with no sign-up.
- **Lists:** upload a CSV or TXT file of up to 100,000 rows with an account. You see how many credits it needs before you start. Each unique address with a definitive result uses 1 credit; duplicates, malformed addresses and unknown results are free.
- **API:** a REST API and an MCP server on the Custom plan. You start a check and collect the result when it is done.

Role addresses often sit on company domains that accept every address, so you may see role-based and catch-all on the same row. For how verifiers deal with those domains, see [the best email verifiers for catch-all domains](/guides/catch-all-email-verifiers/).

If you only want a quick flag in your own code, a short list of prefixes is enough to start with:

```js
const ROLE = new Set([
  "abuse", "admin", "billing", "compliance", "contact", "hello", "help",
  "hostmaster", "info", "marketing", "no-reply", "noreply", "office",
  "postmaster", "privacy", "sales", "security", "support", "team", "webmaster",
]);

function isRoleBased(email) {
  const local = email.slice(0, email.lastIndexOf("@")).toLowerCase();
  const base = local.split("+")[0]; // support+eu@ is still support@
  return ROLE.has(base);
}

console.log(isRoleBased("Support@acme.com")); // true
console.log(isRoleBased("info+news@acme.com")); // true
console.log(isRoleBased("jane.doe@acme.com")); // false
```

A prefix list only finds role addresses. It doesn't tell you if the mailbox exists, so use it to flag and a verifier to clean.

### 2. Put them in a separate segment

Keep role addresses in their own segment and send them less: product news and important updates, not every promotion. Watch that segment's complaint and bounce rates on their own. If they climb, you can stop sending to the segment without touching the rest of your list.

### 3. Use double opt-in for new role signups

When someone signs up with a role address, send a confirmation link and only add them once someone clicks it. It proves that at least one reader of the inbox wants your email. You can also ask, on the confirmation page, for a personal address as an alternative. Mailchimp suggests the same: if the subscriber will share an address that isn't role-based, update their profile with it.

### 4. Remove the ones that should never get marketing

Take `abuse@`, `postmaster@`, `noreply@`, `no-reply@`, `unsubscribe@` and similar technical addresses out of marketing sends altogether. Nobody subscribes from them, and some platforms will skip them anyway.

## Decision table

| Situation | Example | What to do |
| --- | --- | --- |
| Receipt, invoice or password reset | `billing@customer.com` is the account email | Send. It is transactional. |
| Customer or partner asked for mail at a team inbox | `orders@partner.com` | Send account and order mail. Keep it in a B2B segment. |
| Someone signed up on your form with a role address | `hello@smallshop.com` | Keep, after double opt-in. Separate segment. |
| Role address in an old list, no record of consent | `info@` from a 2022 import | Send a re-permission email once, or remove. |
| Role address from a bought or scraped list | `sales@` from a lead database | Don't send marketing. Remove. |
| Technical or system address | `abuse@`, `postmaster@`, `noreply@` | Remove from marketing. |
| Role segment has high complaints or bounces | Complaints rise after each send | Pause the segment, re-confirm, then remove the ones that don't reply. |
| Verifier says role-based and catch-all | `info@` on an accept-all domain | Review. Keep only if there is consent. |

## Related guides

- [How to clean an email list before a campaign](/guides/email-list-hygiene/)
- [How to check if an email address exists without sending mail](/guides/check-if-email-exists/)
- [Best email verification APIs in 2027](/guides/email-verification-apis/)

## FAQ

### Are role-based email addresses bad for deliverability?

They can be. Several people read them, nobody in particular opted in, and some forward to whole teams, so they bring more complaints and bounces than personal addresses. Mailchimp and Klaviyo both give this as the reason they block some of them. A role address that signed up and confirms by double opt-in is far less risky.

### Does Mailchimp block info@ addresses?

Not on 1 January 2027. Mailchimp's list of blocked role addresses for imports includes `support@`, `admin@` and `billing@`, but not `info@`, `sales@` or `contact@`. Even blocked addresses can still join through your signup form.

### Should I delete all role-based addresses from my list?

No. Flag them with an [email verifier](https://unspam.email/email-verifier), keep the ones that signed up or that you need for orders and invoices, and remove technical addresses such as `abuse@` and `noreply@`. Delete only the ones with no consent and no business reason.

### Can I send cold email to info@ addresses?

You can, but it is risky. A shared inbox is read by people who never agreed to hear from you, and each of them can report you. A named contact who fits what you sell is a better target.

### How do I find role-based addresses on my list?

Run the list through an email verifier that has a role-based check. Unspam's verifier checks for role-based addresses as one of six checks, with 10 free single checks a day and list uploads of up to 100,000 rows. For a quick check in your own code, compare the part before the @ with a list of common role prefixes.
