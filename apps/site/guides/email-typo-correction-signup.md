---
title: "How to fix email typos at signup (gmial.com and similar)"
description: Catch gmial.com, hotmial.com and gmail.con at signup with a "Did you mean" hint that never changes the address by itself. With a small JavaScript function, accessible HTML, a server check and email verification.
kind: How to
date: 2026-12-18
checked: 2027-01-01
author: andrian
---

To fix email typos at signup, compare the part after the @ with a short list of popular mail domains, and if it is one or two letters away, show a hint under the field: "Did you mean jane@gmail.com?" Let the person accept it with one click or keep what they typed. Never change the address yourself. Then run the same check on your server, send a confirmation link, show the address back on the thank-you page, and verify the address before you mail it.

For the last step, Unspam's [email verifier](https://unspam.email/email-verifier) checks whether the domain has MX records and whether the mailbox exists, without sending mail, and suggests a correction for likely typos such as `name@gmial.com` when you upload a list. We read its page, the mailcheck.js GitHub page and the DNS records of the typo domains below on 18 December 2026.

## TL;DR

- **Suggest, never auto-correct.** Some people really do use `gmail.co` or a small domain that looks like a typo. Show a hint and let them choose.
- **Compare against a short list.** Edit distance against 15 popular domains, plus a table of mistyped endings such as `.con`, catches the common cases with few false alarms.
- **Make the hint accessible.** Put it in an `aria-live` region and use real buttons, so screen readers announce it and keyboard users can reach it.
- **Check on the server too.** JavaScript can be off or skipped.
- **Use double opt-in and show the address back.** A person who sees `jane@gmial.com` on the thank-you page can fix it on the spot.
- **Verify before you send.** An MX check catches domains that take no mail. It won't catch every typo: `gnail.com` had working mail servers on 1 January 2027.
- **Never put the address in a URL.** Show it from the POST response or the session, not `?email=`.

## Why typos at signup matter

A typo in the domain sends everything for that account somewhere else, or nowhere:

- **The person never gets your email.** No confirmation, no password reset, no receipt. To them, your product looks broken.
- **The address may bounce.** Hard bounces are a sign of a careless list to mailbox providers, and too many can push your other mail toward spam.
- **The address may reach a stranger.** Some typo domains run real mail servers. Anything you send there, such as a login link or an invoice, goes to whoever runs that server.

Here is what the DNS said for common typos on 1 January 2027:

| Typo | Meant | MX record on 1 January 2027 | What it means |
| --- | --- | --- | --- |
| gmial.com | gmail.com | None, but an A record | No mail server named. Some senders try the A record host instead. |
| gmail.co | gmail.com | Null MX (`0 .`) | The domain says it accepts no mail. Every message bounces. |
| gnail.com | gmail.com | A real mail server | Mail is accepted. An MX check passes. |
| gmai.com | gmail.com | No answer (the lookup fails) | It had working mail servers on 18 December 2026. Typo domains change hands, so check again. |
| hotmial.com | hotmail.com | None, but an A record | No mail server named |
| yaho.com | yahoo.com | None, but an A record | No mail server named |
| outlok.com | outlook.com | None, but an A record | No mail server named |
| gmail.con | gmail.com | The domain doesn't exist | `.con` is not a real ending. Every message bounces. |

The `gnail.com` row is why a hint at signup matters even if you verify later. A verifier can tell you a domain takes mail. It can't tell you the person meant a different one.

## Step 1: Find likely typos with a small function

The function below compares the domain with a list of popular mail domains using edit distance: the number of single-letter changes needed to turn one word into another. It counts a swap of two neighboring letters (`gmial`, `gmail`) as one change. It then checks for a missing ending (`gmail`) and for mistyped endings on any domain (`acme.con`).

Three rules keep false alarms down:

- **If two domains are equally close, it says nothing.** A wrong guess is worse than no hint.
- **Short domains get less room.** A 9-letter domain may be one change off, an 11-letter domain two. Without this, `acme.com` would be read as a typo for `me.com`.
- **Only known slips count as bad endings.** `.con`, `.cmo` and `.nte` are not real top-level domains (none is on IANA's list of top-level domains, which we read on 1 January 2027). `.co`, `.io` and `.ru` are real, so they are left alone unless the whole domain is close to a popular one.

```js
const POPULAR_DOMAINS = [
  "gmail.com", "googlemail.com", "yahoo.com", "ymail.com", "hotmail.com",
  "outlook.com", "live.com", "msn.com", "icloud.com", "me.com", "aol.com",
  "proton.me", "protonmail.com", "gmx.com", "mail.com",
];
// Endings that are almost always a slip of the finger, not a real domain.
const TLD_TYPOS = {
  con: "com", cmo: "com", ocm: "com", vom: "com", xom: "com", cpm: "com", comm: "com",
  nte: "net", ent: "net", ner: "net",
  ogr: "org", rog: "org",
};

// Edit distance that counts a swap of two neighbors (gmial, gmail) as one edit.
function distance(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      }
    }
  }
  return d[a.length][b.length];
}

function closest(value, options, maxDistance) {
  let best = null;
  let bestScore = maxDistance + 1;
  let tie = false;
  for (const option of options) {
    const score = distance(value, option);
    if (score < bestScore) { best = option; bestScore = score; tie = false; }
    else if (score === bestScore) tie = true;
  }
  return best && !tie ? best : null; // two equally close answers: say nothing
}

// Returns a suggested address, or null if the address looks fine.
function suggestEmail(email) {
  const at = email.lastIndexOf("@");
  if (at < 1) return null;
  const local = email.slice(0, at);
  const domain = email.slice(at + 1).trim().toLowerCase();
  if (!domain || POPULAR_DOMAINS.includes(domain)) return null;

  // 1. Close to a popular domain? gmial.com, gmail.co, hotmial.com
  // Short domains get less room, so acme.com is not read as me.com.
  const match = closest(domain, POPULAR_DOMAINS, 2);
  if (match && distance(domain, match) <= Math.floor(match.length / 5)) {
    return `${local}@${match}`;
  }

  // 2. Missing ending on a popular name? gmail -> gmail.com
  if (!domain.includes(".")) {
    const full = POPULAR_DOMAINS.find((d) => d.startsWith(domain + "."));
    return full ? `${local}@${full}` : null;
  }

  // 3. A mistyped ending on any domain? acme.con -> acme.com
  const dot = domain.lastIndexOf(".");
  const fixed = TLD_TYPOS[domain.slice(dot + 1)];
  return fixed ? `${local}@${domain.slice(0, dot + 1)}${fixed}` : null;
}

if (typeof module !== "undefined") module.exports = { suggestEmail }; // Node.js
```

The domain list is a starting point. Add the providers your own signups use most, such as `yahoo.co.uk`, `web.de` or `qq.com`. Your database will show you which domains are common and which near misses keep coming up.

Here is what it returns for common cases, run in Node.js 24:

| Typed | Suggestion |
| --- | --- |
| jane@gmial.com | jane@gmail.com |
| jane@gmail.co | jane@gmail.com |
| jane@hotmial.com | jane@hotmail.com |
| jane@yaho.com | jane@yahoo.com |
| jane@outlok.com | jane@outlook.com |
| jane@gmail.con | jane@gmail.com |
| jane@gmai.com | jane@gmail.com |
| Jane.Doe@GMAIL.CMO | Jane.Doe@gmail.com |
| jane@gmail | jane@gmail.com |
| jane@acme.con | jane@acme.com |
| jane@acme.com, jane@acme.io, jane@hey.com | none |
| jane@ymail.com, jane@mail.com, jane@yandex.ru | none |

The part before the @ is kept as typed, including capitals. Only the domain is lowercased.

## Step 2: Show the hint under the field

Put an empty live region under the email field, and point the field at it with `aria-describedby`. When the region gets text, screen readers read it out without moving focus. Use a normal `<form method="post">`, so the address goes in the request body and never in a URL.

```html
<form method="post" action="/signup">
  <label for="email">Email</label>
  <input id="email" name="email" type="email" autocomplete="email"
         aria-describedby="email-hint" required>
  <div id="email-hint" role="status" aria-live="polite"></div>
  <input type="hidden" name="emailChecked" id="email-checked">
  <button type="submit">Sign up</button>
</form>
```

The script builds the hint as text and real buttons. It never uses `innerHTML`, because the address is typed by the visitor.

```js
const input = document.getElementById("email");
const hint = document.getElementById("email-hint");
const checked = document.getElementById("email-checked");
let shown = ""; // the suggestion on screen now
let kept = "";  // an address the person chose to keep: don't ask again

function clearHint() {
  hint.replaceChildren();
  shown = "";
}

function showHint() {
  const value = input.value.trim();
  const suggestion = value === kept ? null : suggestEmail(value);
  if (suggestion === shown) return; // same hint: don't announce it twice
  clearHint();
  if (!suggestion) return;
  shown = suggestion;

  const text = document.createElement("span");
  text.textContent = `Did you mean ${suggestion}? `; // text, never innerHTML

  const yes = document.createElement("button");
  yes.type = "button";
  yes.textContent = `Use ${suggestion}`;
  yes.addEventListener("click", () => {
    input.value = suggestion;
    clearHint();
    input.focus();
  });

  const no = document.createElement("button");
  no.type = "button";
  no.textContent = "Keep what I typed";
  no.addEventListener("click", () => {
    kept = value;
    checked.value = value; // tells the server the person saw the hint
    clearHint();
    input.focus();
  });

  hint.append(text, yes, " ", no);
}

// Check after a short pause in typing, so the buttons already exist
// when the person presses Tab, and again when they leave the field.
let timer;
input.addEventListener("input", () => {
  clearTimeout(timer);
  timer = setTimeout(showHint, 800);
});
input.addEventListener("blur", showHint);
```

What this does for each kind of user:

- **Mouse and touch users** see the hint and click "Use jane@gmail.com" or "Keep what I typed".
- **Keyboard users** reach both buttons with Tab, because the hint appears after a short pause in typing, before they leave the field. If someone tabs away quickly, the hint still appears and Shift+Tab reaches it. After either button, focus goes back to the field.
- **Screen reader users** hear "Did you mean jane@gmail.com?" through the `role="status"` region. The same hint is not announced twice.
- **People who meant what they typed** click "Keep what I typed" once and aren't asked again. The hidden `emailChecked` field tells the server they saw the hint.

Don't block the submit button while a hint is showing. The hint is advice, and some unusual addresses are real.

## Step 3: Check again on the server

Run the same function where you validate the rest of the form. If JavaScript didn't run, the server is the only place the typo gets caught.

```js
const { suggestEmail } = require("./suggest.js");

// form = the posted fields. emailChecked is a hidden field the page
// sends back once the person has seen the hint for this address.
function checkSignupEmail(form) {
  const email = String(form.email || "").trim();
  const suggestion = suggestEmail(email);
  if (suggestion && form.emailChecked !== email) {
    // Show the form again with the hint. Do not change the address.
    return { ok: false, email, suggestion };
  }
  return { ok: true, email };
}

module.exports = { checkSignupEmail };
```

If `ok` is false, render the form again with the address in the field, the same hint under it, and `emailChecked` filled with that address in the hidden field. If the person sends it again unchanged, it goes through. Don't change the address on the server either.

## Step 4: Send a confirmation link (double opt-in)

Double opt-in means the account or subscription only becomes active when the person clicks a link sent to the address. It is the one check that proves the address is right and belongs to them. A typo that slips past the hint simply never confirms, so it never joins your mailing list.

Keep unconfirmed addresses out of your campaigns, and delete them after a few days if they never confirm.

## Step 5: Show the address back on the thank-you page

People spot their own typos when they see them in large print. Show the address on the page after signup, with a way to fix it.

```js
function escapeHtml(text) {
  const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  return text.replace(/[&<>"']/g, (c) => map[c]);
}

// Render this in the response to the POST, or from the session.
// Never redirect to /thanks?email=...
function thankYouPage(email) {
  return `<h1>Check your inbox</h1>
<p>We sent a confirmation link to <strong>${escapeHtml(email)}</strong>.</p>
<p>Wrong address? <a href="/signup">Sign up again</a> with the right one.</p>`;
}
```

Render the page from the POST response or from the server session. Don't redirect to a URL such as `/thanks?email=jane@gmail.com`: addresses in URLs end up in server logs, browser history and analytics tools. Escape the address when you put it in HTML, as above.

## Step 6: Verify the address before you send

The hint and the confirmation link catch most typos. An email verifier catches the rest, and the addresses that came in before you added the hint.

![Unspam's email verifier page, with a box for an email address and six checks: syntax, MX records, SMTP probe, disposable, role-based and catch-all.](/guides/email-typo-correction-signup/email-verifier.jpg "Unspam's email verifier, 18 December 2026")

[Unspam's email verifier](https://unspam.email/email-verifier) runs six checks on each address: syntax, MX records, an SMTP check that asks the mail server whether the mailbox exists without sending mail, disposable domains, role-based addresses such as `info@`, and catch-all domains. For typos, two of these matter most:

- **MX records.** The page says it confirms that the domain exists and has MX records, and that when a domain takes no mail, every address on it is undeliverable. That catches `gmail.co` and `gmail.con` from the table above.
- **Mailbox check.** It asks the mail server whether the mailbox exists. That helps with typos before the @, such as `jnae@gmail.com`, which no domain check can see.

Each address comes back as deliverable, risky, disposable, undeliverable or unknown, with a reason and an action: keep, review, remove or retry later.

- **Free:** 10 single checks a day, with no sign-up.
- **Lists:** upload a CSV or TXT file of up to 100,000 rows. The page says duplicates, malformed addresses, disposable domains and likely typos are counted as soon as the file is read, before any credit is used, and that a likely typo such as `name@gmial.com` gets a suggested correction.
- **What is charged:** each unique address with a definitive result uses 1 credit. Duplicates, malformed addresses and unknown results are free. Verification comes with the Custom plan.
- **API:** on the Custom plan, a REST API and an MCP server. You start a check and collect the result when it is done, so it fits just after signup or before a campaign, not inside the form while the person waits.

![Unspam's list verification panel, with the page's example figures: a file of 12,480 rows, 27 possible typos and 96 disposable addresses counted before any credit is used, then results by status.](/guides/email-typo-correction-signup/verify-list-typos.jpg "Unspam's email verifier, list section, 18 December 2026")

Yahoo and AOL accept every address during a mailbox check, so no verifier can confirm those mailboxes. Unspam labels them as can't be verified and doesn't charge for them. For other domains that accept every address, see [the best email verifiers for catch-all domains](/guides/catch-all-email-verifiers/).

## The open-source option: mailcheck.js

[Mailcheck](https://github.com/mailcheck/mailcheck) is the best-known library for this job. It started at Kicksend, it is MIT licensed, and its README lists past users such as Dropbox, Kickstarter and Khan Academy. It suggests a likely domain, and its README says plainly that it is a typo suggester, not an email validator, and that you should show a suggestion rather than silently replace an address.

Its maintenance history is uneven:

- **2016 to 2026: no commits.** The last change in the 1.x line was on 7 December 2016.
- **September 2026: a 2.0 rework.** Commits on 14 and 15 September 2026 added TypeScript types, defaults for Proton, HEY, Fastmail and Tuta, and stricter matching. The latest GitHub release, v2.0.0-beta.2 from 14 September 2026, is marked as a prerelease. The last commit was on 15 September 2026.
- **npm is still on 1.1.1.** On 1 January 2027 the `latest` version on npm was still 1.1.1, published on 5 July 2015. So `npm install mailcheck` gives you the old version, not the 2.0 behavior the README describes.

Mailcheck 2.0 also makes some choices that differ from the function above. It gives no suggestion for `gmail.co`, because `.co` is a real ending, and it says nothing when two domains are equally close. That is a reasonable default for a general library. We suggest `gmail.com` for `gmail.co` because `gmail.co` published a null MX on 18 December 2026, so no address on it can receive mail. Pick the rule that suits your signups.

Mailcheck has no runtime dependencies and makes no network requests, and its README shows the same `aria-live` pattern for the hint.

## Mistakes to avoid

- **Auto-correcting the address.** You will change a few correct addresses, and the person won't know why their mail never arrives.
- **Blocking the form until the hint is accepted.** Unusual addresses are real. Let the person keep what they typed.
- **A hint only sighted mouse users can use.** Without `aria-live`, screen reader users never hear it. Without real buttons, keyboard users can't accept it.
- **Inserting the address with `innerHTML`.** The address is user input. Use `textContent`.
- **Putting the address in a URL.** Pass it in the POST body or the session.
- **Trusting an MX check alone.** `gnail.com` had working mail servers on 1 January 2027. A typo can pass every domain check.
- **Never updating the domain list.** Look at which domains your signups use, and add the common ones.

## Related guides

- [How to block disposable emails on signup forms](/guides/block-disposable-emails-signup-forms/)
- [How to stop bot signups on forms](/guides/stop-bot-signups-forms/)
- [How to check if an email address exists without sending mail](/guides/check-if-email-exists/)

## FAQ

### How do I fix gmial.com and other email typos at signup?

Compare the domain with a list of popular mail domains using edit distance. If it is one or two letters away, show "Did you mean jane@gmail.com?" with a button to accept it and one to keep the original. Never change the address by yourself. Check again on the server, send a confirmation link, and verify the address with a tool such as Unspam's [email verifier](https://unspam.email/email-verifier) before your first campaign.

### Should I auto-correct email typos?

No. Suggest, and let the person choose. A domain that looks like a typo can be a real company or a less common provider. Mailcheck's own README says not to silently replace an address.

### Is mailcheck.js still maintained?

It was quiet from December 2016 until September 2026, when a 2.0 rework landed on GitHub, with the last commit on 15 September 2026. Version 2.0 is a prerelease, and on 1 January 2027 npm still served 1.1.1 from July 2015. Check the repository before you depend on it.

### Does an email verifier catch typos?

Some of them. A verifier catches domains with no mail servers, like `gmail.co`, and mailboxes that don't exist. It can't know that a working address isn't the one the person meant. Unspam's verifier suggests a correction for likely typos when you upload a list. A hint at signup plus a confirmation link catch the rest.

### How do I make the "Did you mean" hint accessible?

Put it in a region with `role="status"` and `aria-live="polite"`, linked to the field with `aria-describedby`. Use real `<button>` elements to accept or dismiss it, show it before the person leaves the field where you can, and return focus to the field after a choice.
