---
title: "How to clean an email list before a campaign"
description: A step-by-step list hygiene checklist for the day before a send. Remove duplicates and broken rows, verify every address, drop disposable and undeliverable ones, decide on role and catch-all addresses, sunset inactive subscribers and keep a suppression list.
kind: How to
date: 2026-12-18
checked: 2027-01-01
author: andrian
---

To clean an email list before a campaign, remove duplicates and malformed rows, run every address through an email verifier, and delete the ones that come back undeliverable or disposable. Then decide what to do with risky addresses such as catch-all domains and role addresses like `info@`, remove past hard bounces and subscribers who have not opened or clicked in months, and add everything you removed to a suppression list so it never comes back. Repeat the verification before every large send and on a schedule, because addresses stop working over time.

For the verification step, Unspam's [email verifier](https://unspam.email/email-verifier) takes a CSV or TXT file of up to 100,000 rows, shows you what the file holds before any credit is used, and gives you back a file that is ready to send and a suppression list. For disposable domains, Unspam also publishes a free [disposable email domains list](https://unspam.email/disposable-email-domains), rebuilt every night. We read both pages, Unspam's pricing page and Google's email sender guidelines on 18 December 2026 and again on 1 January 2027.

## TL;DR

- **Clean before every big send, not once a year.** Addresses go bad as people change jobs, close accounts and abandon inboxes.
- **Start with the free fixes.** Duplicates, empty cells and broken addresses cost nothing to remove.
- **Verify the whole file.** Unspam's verifier checks syntax, MX records, the mailbox (without sending mail), disposable domains, role addresses and catch-all domains.
- **Remove undeliverable and disposable addresses.** Review risky ones. Retry unknown ones later.
- **Sunset inactive subscribers.** People who never engage still count against you when they mark mail as spam or never open it.
- **Keep a suppression list.** Every removed address goes on it, so the next import can't bring it back.
- **Watch your spam rate.** Google asks bulk senders to keep it below 0.10% and never reach 0.30%.

## Why list hygiene matters

Mailbox providers decide where your email lands partly by how your past mail went. Two signals hurt most:

- **Bounces.** Mail to an address that doesn't exist comes back as a hard bounce. Many bounces in one send look like a sender who bought or scraped a list. Google's sender guidelines tell senders to automatically unsubscribe recipients who have multiple bounced messages.
- **Spam complaints.** People who don't remember signing up, or who stopped caring, mark mail as spam. Google's guidelines say spam reports can lower your domain's reputation over time.

![Google's email sender guidelines, spam rate section: keep spam rates reported in Postmaster Tools below 0.10% and avoid ever reaching 0.30% or higher.](/guides/email-list-hygiene/gmail-sender-guidelines.jpg "Gmail Help, Email sender guidelines, 18 December 2026")

Google's [email sender guidelines](https://support.google.com/mail/answer/81126) set the number to watch: keep the spam rate reported in Postmaster Tools below 0.10% and avoid ever reaching 0.30% or higher. The same page has extra requirements for senders of 5,000 or more messages a day, including one-click unsubscribe for marketing and subscribed messages. A clean list helps with both bounces and complaints, because it only mails people who exist and still want to hear from you.

## The checklist

### Step 1: Export the full list with its history

Export from your email platform or CRM with more than just the address. You want the signup date, the last open or click date, and any bounce or unsubscribe status. Those columns decide the later steps.

Also export your platform's existing suppression list (unsubscribes, past bounces, spam complaints). You will add to it at the end.

### Step 2: Remove duplicates and malformed rows

Trim spaces, lowercase the address, then drop empty cells, rows without an @ and exact duplicates. In a spreadsheet, sort by the email column and use the remove duplicates feature. In code, a short script does it.

This Python script reads `subscribers.csv` (with an `email` column), keeps the first copy of each address and writes `subscribers-clean.csv` with every other column intact:

```python
import csv, re

VALID = re.compile(r"^[^@\s]+@[^@\s]+\.[a-z]{2,}$")

seen, kept, dropped = set(), [], []
with open("subscribers.csv", newline="") as f:
    reader = csv.DictReader(f)
    for row in reader:
        email = row["email"].strip().lower()
        if not VALID.match(email) or email in seen:
            dropped.append(row)
            continue
        seen.add(email)
        row["email"] = email
        kept.append(row)

with open("subscribers-clean.csv", "w", newline="") as f:
    writer = csv.DictWriter(f, fieldnames=reader.fieldnames)
    writer.writeheader()
    writer.writerows(kept)

print(f"kept {len(kept)}, dropped {len(dropped)}")
```

The pattern above is a rough filter, not a full syntax check. Leave the strict checks to the verifier in the next step. If you skip this step, Unspam's verifier counts duplicates and malformed rows for you and doesn't charge for them.

### Step 3: Verify every address

A verifier tells you which addresses can actually receive mail, before you send to them.

![Unspam's email verifier, list section: upload a CSV or TXT of up to 100,000 rows, a free analysis of the file before any credit is used, results by status, and downloads for a ready-to-send CSV and a suppression list.](/guides/email-list-hygiene/email-verifier-list.jpg "Unspam's email verifier, 18 December 2026")

With [Unspam's email verifier](https://unspam.email/email-verifier):

1. **Upload the file.** CSV or TXT, exported from your email platform or CRM, up to 100,000 rows. Every other column in your file is kept, so each result stays next to its contact.
2. **Read the free analysis.** As soon as the file is read, you see how many addresses are duplicates, malformed, on disposable domains or likely typos (such as `name@gmial.com`, which gets a suggested correction). You see how many credits the check needs before any are used.
3. **Run the check.** Each address goes through six checks: syntax, MX records, an SMTP check that asks the mail server whether the mailbox exists without sending mail, the disposable provider list, role-based patterns such as `info@` and `support@`, and catch-all detection.
4. **Download the results.** Choose the addresses ready to send, a suppression list for your email platform, or every row of your file with result columns added, as CSV or as an Excel file with colored results and filters.

What it costs: each unique address with a definitive result (deliverable, risky, disposable or undeliverable) uses 1 credit. Duplicates, malformed addresses and unknown results are not charged. List verification comes with the Custom plan, and you can top up credits without changing plan; the more you buy, the less each address costs. On 18 December 2026, Unspam's [pricing page](https://unspam.email/pricing) showed a monthly allowance from $6.40 per 1,000 at 1,000 a month, falling to $4.24 at 10,000, $2.58 at 100,000 and $1.89 at 200,000. To check a few addresses by hand, the verifier page gives 10 free single checks a day with no sign-up.

Yahoo and AOL accept every address during a mailbox check, so no verifier can confirm those mailboxes. Unspam labels them as can't be verified and doesn't charge for them.

If you clean lists often, the REST API and an MCP server on the Custom plan verify a single address or a list of up to 100,000 with the same status, reason and action. You start a check and collect the result when it is done.

### Step 4: Act on each status

Each address comes back with a status, the reason behind it and an action: keep, review, remove or retry later. Here is what to do with each:

| Status | What it means | What to do before this campaign |
| --- | --- | --- |
| Deliverable | The domain takes mail and the mailbox exists | Keep |
| Risky | Accepts mail but may not reach a person, for example a catch-all domain or a role address | Review: keep engaged ones, send to the rest last or not at all |
| Disposable | A temporary inbox from a throwaway service | Remove and suppress |
| Undeliverable | Bad syntax, no mail server, or the mailbox doesn't exist | Remove and suppress |
| Unknown | The server didn't give a clear answer, or the domain (Yahoo, AOL) can't be checked | Retry later; keep only if the subscriber has engaged recently |

### Step 5: Remove disposable domains

The verifier flags disposable addresses on its own. If you also want to filter a list yourself, or block these addresses at signup, download Unspam's free [disposable email domains list](https://unspam.email/disposable-email-domains). On 1 January 2027 it had 70,417 confirmed and 43,465 suspected domains, as TXT, CSV or JSON. Remove addresses on confirmed domains. Look at suspected ones before you delete them, since some alias services that forward to a real inbox are in that group.

### Step 6: Decide on role-based and catch-all addresses

Neither is always bad, so decide by engagement, not by rule.

- **Role-based addresses** (`info@`, `support@`, `sales@`, `contact@`) often go to a shared inbox or a ticket system, or to several people. Any one of them can mark you as spam, and none of them signed up personally. Keep a role address if it opens or clicks your mail. Remove it if it has never engaged.
- **Catch-all domains** accept mail for any address, so a mailbox check can't prove the person exists. Keep catch-all addresses that have opened or clicked recently. For ones that never have, send to a small batch first and watch the bounces, or leave them out of this campaign. For how verifiers differ on these domains, see [the best email verifiers for catch-all domains](/guides/catch-all-email-verifiers/).

### Step 7: Remove hard bounces and sunset inactive subscribers

- **Hard bounces.** Any address that hard bounced before should already be suppressed in your platform. Check that it is, especially if you imported the list from somewhere else.
- **Soft bounces.** A full mailbox or a temporary error is fine once. An address that soft bounces on several sends in a row should be treated like a hard bounce.
- **Inactive subscribers.** Pick a window that fits how often you send, for example no opens or clicks in 6 months for a weekly newsletter, or 12 months for a monthly one. Send that group one re-engagement email with a clear way to stay subscribed. Remove everyone who doesn't respond. Write the window down as your sunset policy and apply it every time.

Opens are a weak signal on their own: Google's guidelines note that Google doesn't track open rates and that low open rates aren't necessarily an accurate sign of deliverability problems. Use clicks, replies and purchases where you have them.

### Step 8: Update the suppression list

Add every address you removed in steps 2 to 7 to one suppression list: undeliverable, disposable, hard bounces, sunset subscribers, and of course unsubscribes and spam complaints. Upload it to your email platform as suppressed or unsubscribed contacts, not just deleted ones. A deleted contact can come back in the next CSV import. A suppressed one can't be mailed. Unspam's verifier gives you this file ready to import.

### Step 9: Send, then watch the numbers

Send to your most engaged subscribers first, then the rest. After the campaign, check:

- The bounce rate in your email platform. If it is higher than in past sends, find which source or segment the bounces came from.
- The spam rate in [Postmaster Tools](https://postmaster.google.com/) for Gmail recipients, against Google's 0.10% and 0.30% marks.

For the message itself, see [the cold email spam checklist](/guides/cold-email-spam-checklist/). If a domain or IP ends up on a blocklist, see [how to get off a domain or IP blacklist](/guides/domain-ip-blacklist-delisting/).

## How often to re-verify

Lists decay. People leave jobs and their work address is closed. Free mailboxes are abandoned and later disabled. Domains expire. An address that was fine at signup can bounce a year later.

- **Before every large or unusual send,** such as a list you haven't mailed in a few months or an annual promotion.
- **Every few months** for a list you mail regularly, so problems are caught between campaigns.
- **At import,** every time you bring in addresses from another tool, an event or a partner.
- **At signup,** with a disposable domain check and double opt-in, so fewer bad addresses get in at all.

A list you mail weekly gets cleaned by its own bounces and unsubscribes. A list that has sat untouched for a year needs a full verification before the first send.

## Mistakes to avoid

- **Deleting instead of suppressing.** A deleted address comes back with the next import.
- **Removing every role and catch-all address.** Some of them are your best customers. Check engagement first.
- **Sending to unknown results as if they were fine.** Retry them, or keep only the engaged ones.
- **Warming a cold list by sending to all of it at once.** Send to engaged subscribers first. See [email warm-up tools](/guides/email-warm-up-tools/) if the domain is new.
- **Cleaning once and forgetting.** Make verification and the sunset policy part of every campaign.

## Related guides

- [Role-based email addresses: should you send to them?](/guides/role-based-email-addresses/)
- [How to check if an email address exists without sending mail](/guides/check-if-email-exists/)
- [Best email verification APIs in 2027](/guides/email-verification-apis/)
- [How to block disposable emails on signup forms](/guides/block-disposable-emails-signup-forms/)

## FAQ

### What is email list hygiene?

Email list hygiene is the routine of removing addresses that can't receive mail or don't want it: duplicates, invalid and disposable addresses, hard bounces, long-inactive subscribers and unsubscribes. It keeps bounces and spam complaints low, which protects your sender reputation.

### What is the best tool to clean an email list?

Use an email verifier that takes your whole file and gives back a list ready to send and a suppression list. Unspam's [email verifier](https://unspam.email/email-verifier) reads CSV or TXT files of up to 100,000 rows, shows the credits needed before you start, and doesn't charge for duplicates, malformed addresses or unknown results. For disposable domains, Unspam's free [disposable email domains list](https://unspam.email/disposable-email-domains) is rebuilt every night.

### How often should I clean my email list?

Verify before every large send and at least every few months for lists you mail regularly. Verify any imported list before its first send. Apply your sunset policy for inactive subscribers each time you clean.

### Should I delete risky email addresses?

Not all of them. Risky usually means a catch-all domain or a role address. Keep the ones that have opened, clicked or bought recently, and leave the rest out of the campaign or send to them last in a small batch.

### Does cleaning my list help with Gmail's spam rate?

Yes. Fewer people who don't want your mail means fewer spam reports. Google asks senders to keep the spam rate in Postmaster Tools below 0.10% and avoid ever reaching 0.30% or higher.

### Can I verify an email list without sending any mail?

Yes. An email verifier asks the recipient's mail server whether the mailbox exists using SMTP commands, and stops before any message is sent. Unspam's verifier does this as one of its six checks.
