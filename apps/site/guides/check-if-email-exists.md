---
title: "How to check if an email address exists without sending mail"
description: The layers of an email check, from syntax and MX records to the SMTP RCPT TO question, why doing it yourself from a home or cloud server often fails, and the catch-all, Yahoo and greylisting cases no check can settle.
kind: How to
date: 2026-12-18
checked: 2027-01-01
author: andrian
---

You can check whether an email address exists without sending mail by asking the domain's mail server. Look up the domain's MX records, connect to the mail server on port 25, and start a normal SMTP conversation: `HELO`, `MAIL FROM`, then `RCPT TO` with the address. A `250` reply means the server will accept mail for it; a `550` reply usually means the mailbox doesn't exist. Then hang up with `QUIT` before any message is sent.

In practice, that last step is the hard part. Most cloud servers can't open port 25, many home connections can't either, some servers say yes to every address, and probing many addresses can get your IP blocked. The easy way is an email verifier that runs these checks for you, such as Unspam's free [email verifier](https://unspam.email/email-verifier), with 10 checks a day and no sign-up. We read the vendor pages, cloud provider documentation and RFCs cited here on 18 December 2026, and re-read them on 1 January 2027.

## TL;DR

- **A check has four layers:** syntax, domain and MX records, the SMTP mailbox question, and the special cases (catch-all, disposable, role addresses).
- **You can do the first two yourself** with `dig MX` or `nslookup -type=mx`, or a few lines of code.
- **The SMTP step usually fails from your own machine.** AWS and Google Cloud block outbound port 25 by default, and many home providers do too.
- **Some answers are never certain.** Catch-all domains accept every address, Yahoo and AOL accept every address during a check, and greylisting returns "try later".
- **Probing many addresses from one IP looks like spam.** It can get that IP blocked or listed.
- **For more than a handful of checks, use a verifier.** Unspam's checks syntax, MX, the mailbox, disposable, role and catch-all, and doesn't charge for unknown results.

## Layer 1: Check the syntax

Start with the cheap check. An address needs one `@`, a local part before it and a domain after it. The domain needs at least one dot and only valid characters. Length limits apply too: RFC 5321 limits the part before the @ to 64 characters and the whole path to 256, which leaves 254 for the address itself.

Don't write a long regular expression that tries to follow every rule in the standard. A simple test for `something@something.something` catches typing mistakes, and the next layers catch the rest. Do trim spaces and lowercase the domain before you go on.

Syntax tells you an address could exist. It says nothing about whether it does.

## Layer 2: Look up the domain's MX records

A domain that receives mail publishes MX (mail exchanger) records in DNS. Each record names a mail server and a priority; lower numbers are tried first. If a domain has no MX records, mail to it will usually fail.

On macOS or Linux, use `dig`:

```
dig MX gmail.com
```

This is the answer section we got on 18 December 2026:

```
;; ANSWER SECTION:
gmail.com.		3167	IN	MX	40 alt4.gmail-smtp-in.l.google.com.
gmail.com.		3167	IN	MX	10 alt1.gmail-smtp-in.l.google.com.
gmail.com.		3167	IN	MX	20 alt2.gmail-smtp-in.l.google.com.
gmail.com.		3167	IN	MX	5 gmail-smtp-in.l.google.com.
gmail.com.		3167	IN	MX	30 alt3.gmail-smtp-in.l.google.com.
```

Gmail has five mail servers. The one with priority 5, `gmail-smtp-in.l.google.com`, is tried first.

On Windows, or anywhere `dig` isn't installed, use `nslookup`:

```
nslookup -type=mx gmail.com
```

```
Non-authoritative answer:
gmail.com	mail exchanger = 30 alt3.gmail-smtp-in.l.google.com.
gmail.com	mail exchanger = 10 alt1.gmail-smtp-in.l.google.com.
gmail.com	mail exchanger = 5 gmail-smtp-in.l.google.com.
gmail.com	mail exchanger = 20 alt2.gmail-smtp-in.l.google.com.
gmail.com	mail exchanger = 40 alt4.gmail-smtp-in.l.google.com.
```

Two other answers are worth knowing:

- **`dig +short MX example.com` returns `0 .`** This is a "null MX" (RFC 7505): the domain says outright that it accepts no mail. Any address there is undeliverable.
- **A domain that doesn't exist returns `status: NXDOMAIN`.** No mail can reach it.

A domain with no MX records at all but an A record is a grey area. RFC 5321 lets senders fall back to the A record, so mail may still arrive, but most verifiers treat it as risky.

To do the same lookup in code, Node.js has it built in:

```js
import { resolveMx } from "node:dns/promises";

async function mxFor(domain) {
  try {
    const records = await resolveMx(domain);
    // Null MX (RFC 7505): one record pointing to "." means "no mail here"
    if (records.length === 1 && records[0].exchange === "") return [];
    return records.sort((a, b) => a.priority - b.priority);
  } catch (err) {
    if (err.code === "ENOTFOUND" || err.code === "ENODATA") return [];
    throw err;
  }
}

for (const d of ["gmail.com", "example.com", "nosuchdomain-zz9q.com"]) {
  const mx = await mxFor(d);
  console.log(d, mx.length ? mx.map((r) => `${r.priority} ${r.exchange}`).join(", ") : "no mail servers");
}
```

Run with Node.js 24, it printed:

```
gmail.com 5 gmail-smtp-in.l.google.com, 10 alt1.gmail-smtp-in.l.google.com, 20 alt2.gmail-smtp-in.l.google.com, 30 alt3.gmail-smtp-in.l.google.com, 40 alt4.gmail-smtp-in.l.google.com
example.com no mail servers
nosuchdomain-zz9q.com no mail servers
```

MX records prove the domain takes mail. They don't prove the mailbox exists: `jane@gmail.com` and `zz9q-not-real@gmail.com` have the same MX records.

## Layer 3: Ask the mail server with SMTP

The only way to ask about one mailbox without sending mail is to start sending and stop halfway. SMTP, the protocol mail servers use, is defined in [RFC 5321](https://www.rfc-editor.org/rfc/rfc5321). The steps:

1. Connect to the first MX host on port 25. The server greets you with a `220` line.
2. Say who you are with `HELO` (or `EHLO`) and your server's host name.
3. Give a sender with `MAIL FROM`.
4. Give the address you want to check with `RCPT TO`. **This reply is the answer.**
5. Send `QUIT`. Because you never sent `DATA`, no message is delivered.

Here is what that conversation looks like. **This is an illustrative example with made-up names, not a real server's output:**

```
S: 220 mx.example.net ESMTP ready
C: HELO verify.example.org
S: 250 mx.example.net
C: MAIL FROM:<check@example.org>
S: 250 2.1.0 Sender OK
C: RCPT TO:<jane@example.net>
S: 250 2.1.5 Recipient OK
C: RCPT TO:<nobody-here@example.net>
S: 550 5.1.1 No such user
C: QUIT
S: 221 2.0.0 Bye
```

(`S:` is the server, `C:` is the client doing the check.)

### What the reply codes mean

RFC 5321 (section 4.2.1) groups replies by their first digit: 2 means the action worked, 4 means a temporary failure you can retry, and 5 means a permanent failure you shouldn't repeat. The codes you'll see after `RCPT TO`:

| Code | RFC 5321 meaning | What it tells you |
| --- | --- | --- |
| 250 | Requested mail action okay, completed | The server will take mail for this address. Usually it exists, unless the domain is catch-all |
| 550 | Mailbox unavailable (for example, not found, no access, or rejected for policy reasons) | Usually the mailbox doesn't exist. Read the text: some servers use 550 to block you, not the address |
| 551 | User not local | The address isn't hosted here |
| 552 | Exceeded storage allocation | The mailbox exists but is full |
| 553 | Mailbox name not allowed | The address is malformed |
| 450, 451, 452 | Mailbox unavailable, local error, or insufficient storage, for now | Temporary. Often greylisting or rate limiting. Try later |
| 421 | Service not available, closing transmission channel | The server is busy or has cut you off |

The extra numbers after the code, such as `5.1.1`, are enhanced status codes (RFC 3463). `5.1.1` means a bad destination mailbox, which is the clearest "doesn't exist" you'll get.

What about the `VRFY` command, which was made for asking whether a user exists? Most public mail servers disable it, or answer `252` ("Cannot VRFY user, but will accept message and attempt delivery"), which tells you nothing. That is why checks use `RCPT TO`.

## Why doing it yourself often fails

The SMTP check is simple on paper. These are the reasons it goes wrong in practice.

### Port 25 is blocked on most cloud servers

Mail servers listen on port 25, and cloud providers block it to stop spam from rented machines:

- **AWS:** [Amazon EC2 documentation](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-resource-limits.html) says outbound traffic over port 25 is allowed only to private IPv4 addresses by default, and blocked to public IPv4 and IPv6 addresses. You can ask AWS to remove the restriction.
- **Google Cloud:** [Compute Engine documentation](https://docs.cloud.google.com/compute/docs/tutorials/sending-mail) says connections to port 25 are blocked when the destination is outside your VPC network, though it notes some projects don't have this restriction.

Many home and mobile internet providers block port 25 too. If your connection to an MX host on port 25 just times out, this is usually why.

### The server doesn't trust your IP

Even with port 25 open, big mailbox providers look at who is asking. A home IP address, an IP without a reverse DNS name, or one with no mail history may get a refusal or a `550` that has nothing to do with the mailbox. Read the reply text: "blocked", "policy" or a blocklist name means the server rejected you, not the address.

### Greylisting says "try later"

Some servers turn away every unknown sender the first time with a temporary error. [RFC 6647](https://www.rfc-editor.org/rfc/rfc6647) describes this as greylisting. It names a `450` reply, or `421` to close the connection, as the only reasonable choices. A real mail server retries later and gets through. A quick check doesn't retry, so it gets no answer. The honest result is "unknown, retry later", not "invalid".

### Catch-all domains say yes to everything

Some domains accept mail for any address, real or not. Ask about `jane@` or `zz9q123@` and both get `250`. The server may then drop the message or send a bounce hours later. You can spot a catch-all by testing an address that can't exist on the same domain: if it also gets `250`, the first `250` means nothing. Catch-alls are common on company domains. For verifiers that try to resolve them, see [the best email verifiers for catch-all domains](/guides/catch-all-email-verifiers/).

### Yahoo and AOL say yes during a check

Yahoo and AOL accept every address during a mailbox check, including addresses that don't exist. Unspam's verifier page says no verifier can confirm these mailboxes, and labels them as can't be verified. Treat any "valid" result for a Yahoo or AOL address from a do-it-yourself check as unknown.

### Probing many addresses can get your IP listed

A server that sees one IP connect again and again, run `RCPT TO` for many addresses and never send a message learns what that IP is doing. This is how address harvesters work, so servers respond by rate limiting, blocking the IP, or reporting it. If your probe runs from the same IP or domain that sends your real email, you can damage the reputation your campaigns depend on. If an IP of yours does land on a blocklist, see [how to get off a domain or IP blacklist](/guides/domain-ip-blacklist-delisting/).

## The easy way: use an email verifier

An email verifier runs all of the layers above from servers set up for it, and handles the cases a single probe gets wrong.

![Unspam's free email verifier, with a box for an email address and six checks: syntax, MX records, SMTP probe, disposable, role-based and catch-all.](/guides/check-if-email-exists/email-verifier.jpg "Unspam's email verifier, 18 December 2026")

[Unspam's email verifier](https://unspam.email/email-verifier) runs six checks on each address: syntax, MX records, an SMTP probe that asks whether the mailbox exists without sending mail, a list of disposable providers, role-based addresses such as `info@` and `support@`, and catch-all detection. Each address comes back as deliverable, risky, disposable, undeliverable or unknown, with the reason and an action: keep, review, remove or retry later. Catch-all domains are flagged as risky.

- **Single checks:** 10 a day free, with no sign-up. You can paste up to 5 addresses at a time.
- **Lists:** with an account, upload a CSV or TXT file of up to 100,000 rows. Duplicates, malformed addresses, disposable domains and likely typos are counted before any credit is used.
- **What is charged:** each unique address with a definitive result (deliverable, risky, disposable or undeliverable) uses 1 credit. Duplicates, malformed addresses and unknown results are free. Yahoo and AOL addresses come back as can't be verified and aren't charged.
- **Price:** list verification comes with the Custom plan. On the pricing page, a monthly allowance starts at $6.40 per 1,000 and falls with volume: $2.58 per 1,000 at 100,000 a month ($258), and $1.89 per 1,000 at 200,000 a month, on monthly billing.
- **API:** on the Custom plan, a REST API and an MCP server verify one address or a list of up to 100,000. You start a check and collect the result when it is done.

What it does not do: it doesn't try to resolve catch-all addresses into valid or invalid, and a catch-all result uses a credit. The FAQ on the page also says it does not flag spam traps, because a trap accepts mail like any ordinary mailbox.

To keep throwaway addresses out at signup, before you ever need to verify them, Unspam also publishes a free [list of disposable email domains](https://unspam.email/disposable-email-domains), rebuilt every night.

## Which method to use

| Situation | What to do |
| --- | --- |
| One address, right now | Check it in a free verifier |
| Signup form | Check syntax and MX instantly, block disposable domains, then send a confirmation link |
| A list before a campaign | Upload it to a verifier and remove undeliverable addresses |
| Learning how SMTP works | Run the conversation from a server where port 25 is open, against a domain you control |
| Many addresses from your own server | Don't. It is slow, often blocked, and risks your sending IP |

## Related guides

- [Best email verification APIs in 2027](/guides/email-verification-apis/)
- [How to clean an email list before a campaign](/guides/email-list-hygiene/)
- [Role-based email addresses: should you send to them?](/guides/role-based-email-addresses/)

## FAQ

### Can I check if an email exists without sending an email?

Yes. Look up the domain's MX records, connect to the mail server and send `RCPT TO` with the address, then quit before `DATA`. A `250` reply usually means the mailbox exists, and `550` usually means it doesn't. An email verifier such as [Unspam's](https://unspam.email/email-verifier) does this for you, 10 times a day for free.

### What does a 550 error mean when checking an email?

RFC 5321 defines 550 as "mailbox unavailable", for example because it wasn't found or the command was rejected for policy reasons. After `RCPT TO` it usually means the address doesn't exist. Read the text that follows: if it mentions a block or policy, the server refused you, not the address.

### Why does every address on a domain come back as valid?

The domain is probably catch-all: its server accepts mail for any address. Test a made-up address on the same domain. If it also gets `250`, no SMTP check can confirm the real one. Yahoo and AOL behave the same way during checks.

### Why can't I connect to port 25 from my server?

Most cloud providers block outbound port 25 by default. AWS blocks it to public addresses unless you ask for the restriction to be removed, and Google Cloud blocks it to destinations outside your VPC network. Many home internet providers block it too.

### Is it legal or safe to probe email addresses?

Checking an address someone gave you is common practice. The risk is technical: probing many addresses from one IP looks like address harvesting, and servers may block or list that IP. Never probe from the IP or domain you send your real email from.

### How accurate are email verifiers?

They are reliable for clear answers: a domain with no mail servers, or a server that says the mailbox doesn't exist. They can't be certain for catch-all domains, Yahoo and AOL, greylisted servers, or servers that are down. A good verifier labels those as risky or unknown instead of guessing.
