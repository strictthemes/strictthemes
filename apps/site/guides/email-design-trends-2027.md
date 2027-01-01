---
title: "Email design trends for 2027: what inboxes actually support"
description: Ten email design trends for 2027, each checked against caniemail.com data and the mail providers' own pages. Dark mode, the new Outlook, inbox summaries, BIMI, one-click unsubscribe and what to skip.
kind: Explained
date: 2026-11-26
checked: 2027-01-01
author: andrian
---

The email design trends worth adopting in 2027 are dark-mode-safe design, summary-first copy, live text with accessible markup, a fluid single column and a visible one-click unsubscribe. Flexbox and grid need a table fallback, and AMP and CSS-only interactivity are not worth it for most senders. This guide checks each of ten trends against [caniemail.com](https://www.caniemail.com/) and the providers' own help pages.

We first read these sources on 26 November 2026 and read them again on 10 December 2026. On 1 January 2027 we re-read caniemail's data, Microsoft's Outlook pages, Google's sender guidelines and BIMI page, and Unspam's pricing. caniemail's data file still carried its 16 September 2026 date. What changed in the text: Microsoft's new Outlook timeline (opt-out is now recommended from March 2027, and the 12 months' notice applies to the cutover stage), the Gmail AI features of 2026, the BIMI and Outlook.com sender requirements, and the client count on Unspam's pages. Image captions keep their 26 November date, because a caption is true as of its date.

A note on the data. caniemail tests each feature client by client and publishes the results. Each feature has its own test date, and some tests are several years old. We give the date when it matters. Its "estimated support" figure is caniemail's own score across the clients it tests. It is not a share of your readers.

## TL;DR

- **Design for dark mode, but don't rely on dark mode CSS.** `prefers-color-scheme` works in Apple Mail and most Outlook apps, but not in Gmail or Yahoo Mail.
- **Classic Outlook for Windows is not going away in 2027.** Microsoft's page, updated on 4 December 2026, says existing installs are supported until at least 2029. It recommends the opt-out stage from March 2027. Keep table layouts and fallbacks.
- **Inbox summaries are now a design input.** Apple Mail can show a summary in place of your preview text, and Gmail has shown AI summaries of long threads since January 2026. Put the point of the email in the first lines of live text.
- **Live text beats image-only emails,** for summaries, for screen readers and, if you sell online in the EU, for the European Accessibility Act.
- **BIMI puts your logo next to the From name,** but it needs a strict DMARC policy and a VMC or CMC certificate.
- **One-click unsubscribe is a requirement at volume,** not a design choice. Gmail requires it above 5,000 messages a day, and Outlook.com asks the same volume of senders for SPF, DKIM and DMARC.
- **Skip AMP and CSS-only interactivity** for most campaigns. Support is narrow. A GIF still plays almost everywhere.

## The trends at a glance

| Trend | Client support today | Effort | Adopt in 2027? |
| --- | --- | --- | --- |
| Dark-mode-safe design | `prefers-color-scheme` about 42% on caniemail. No Gmail, Yahoo Mail or classic Outlook for Windows | Medium | Yes |
| Planning for classic and new Outlook | Classic Outlook supported until at least 2029. Opt-out recommended from March 2027 | Low, if you keep tables | Yes |
| Summary-first copy | Apple Intelligence in Mail, Gemini summaries in Gmail | Low | Yes |
| Live text and accessible markup | `lang` and `role` widely supported. EAA applies since 28 June 2025 | Medium | Yes |
| Mobile-first single column | `@media` about 80%, partial in most clients, none in classic Outlook | Low | Yes |
| Flexbox and grid layouts | About 83%. None in classic Outlook for Windows | Medium | Only with a table fallback |
| BIMI logo and checkmark | Gmail, Apple, Yahoo and others show logos. Checkmark in Gmail needs a VMC | High | If you already have DMARC at enforcement |
| Visible one-click unsubscribe | Required by Gmail above 5,000 messages a day. Outlook.com sets authentication rules at the same volume | Low | Yes |
| Custom web fonts | `@font-face` about 24%. Not Gmail | Low | Only with a good fallback stack |
| Interactive email (AMP, CSS) | AMP about 16%. `:checked` about 41%, not Gmail | High | Mostly no |

### Which clients support what

The same caniemail data, for the five clients most senders ask about. "Partial" means caniemail lists a condition, such as Gmail apps working only with Google accounts. Outlook for Windows is the classic desktop client.

| Feature (caniemail test date) | Apple Mail | Gmail | Outlook for Windows | Outlook.com | Yahoo Mail |
| --- | --- | --- | --- | --- | --- |
| `prefers-color-scheme` (2023) | Yes | No | No | Yes | No |
| `@font-face` (2023) | Yes | No | Partial | No | No |
| `display:flex` (2021) | Yes | Yes on web, partial in apps | No | Yes | Yes |
| `display:grid` (2019) | Yes | Yes on web, partial in apps | No | Yes | Yes |
| CSS variables (2020) | Yes | No | No | No | No |
| `:checked` (2020) | Yes | No | No | Partial | Yes |
| CSS `animation` (April 2026) | Yes | No | No | No | No |
| AMP for Email (2020) | No | Yes on web and apps | No | No | Yes |
| `border-radius` (2021) | Yes | Yes | No | Yes | Partial |

## 1. Dark-mode-safe design

Readers open email in dark mode, and clients handle it in three ways. Some leave your colours alone, some invert them, and some let you write your own dark styles.

![caniemail's page for the prefers-color-scheme media query, with an estimated support of 41.86%.](/guides/email-design-trends-2027/caniemail-dark-mode.jpg "caniemail, @media (prefers-color-scheme), 26 November 2026")

**Support today.** caniemail lists `@media (prefers-color-scheme)` as supported in Apple Mail on macOS and iOS, Outlook for Mac, Outlook.com, the Outlook iOS and Android apps, and Samsung Email. It is not supported in Gmail (web and apps), Yahoo Mail or classic Outlook for Windows. Estimated support is 41.86%. The feature's last test date is 8 March 2023. Fastmail also supports it.

The newer tools are weaker. The `color-scheme` property scores 16.28%, and caniemail lists the `light-dark()` function as working in Apple Mail, Thunderbird and Proton Mail on iOS, with partial support in Samsung Email (its test date is August 2024). It does not work in Gmail, Outlook or Yahoo Mail.

**What to do.** Write dark styles for the clients that read them, then design so the email still works when a client inverts it:

- Use logos with a transparent background and a light outline or padding, so they don't vanish on dark grey.
- Avoid text inside images. An inverted background behind a fixed image looks broken.
- Don't use pure black on pure white. Inverted, it becomes harsh.
- Check contrast in both modes. [Contrast for non-designers](/guides/contrast-for-non-designers/) explains the ratios.

**Verdict:** adopt. It is the trend with the widest reach, because every client shows dark mode somehow.

## 2. Planning for classic and new Outlook

Microsoft is moving Windows users from classic Outlook to the new Outlook for Windows. That shift matters for email design, because classic Outlook for Windows is the client most likely to break modern CSS.

![Microsoft Learn's product availability guide for the new Outlook for Windows, showing the general availability milestone and Stage 2, opt-out.](/guides/email-design-trends-2027/new-outlook-timeline.jpg "Microsoft Learn, new Outlook for Windows product availability, 26 November 2026")

**The timeline.** Microsoft's [stages of migration guide](https://learn.microsoft.com/en-us/microsoft-365-apps/outlook/get-started/guide-product-availability), which carries an update stamp of 4 December 2026, sets out three stages:

- **Opt-in,** the current stage on that page. New Outlook is off by default, and users can try it with a toggle. Microsoft's page set general availability for 1 August 2024.
- **Opt-out.** From March 2027, Microsoft recommends that administrators use its admin-controlled migration policy to make new Outlook the default, with users able to opt out. Microsoft says it will not migrate anyone automatically in this phase, and users can still switch back.
- **Cutover.** Users can no longer switch back. Administrators get at least 12 months' notice before cutover reaches production rings.

The same page says existing installs of classic Outlook "will continue to be supported until at least 2029."

**Support today.** In caniemail's tests, classic Outlook for Windows (versions 2007 to 2019) doesn't support `display:flex`, `display:grid`, `@media` queries or `prefers-color-scheme`.

**What to do.** Keep the table-based skeleton and the Outlook-only fallbacks for 2027. Classic Outlook will still be on many work desktops. Use modern CSS as an extra layer for clients that read it, not as the base.

**Verdict:** adopt the plan, not a rewrite. Nothing in Microsoft's timeline lets you drop classic Outlook in 2027. Expect more of your Outlook readers to move to new Outlook after March 2027, and preview your email in both.

## 3. Summary-first copy for AI inbox summaries

Both Apple and Google now summarize email for the reader. This changes which part of your email gets seen first. Write the first two lines of live text so that they stand as the summary.

![Apple's iPhone User Guide page Use Apple Intelligence in Mail on iPhone, describing Priority Messages and email summaries.](/guides/email-design-trends-2027/apple-mail-summaries.jpg "Apple iPhone User Guide, Use Apple Intelligence in Mail, iOS 26, 26 November 2026")

**Apple Mail.** Apple's [iPhone User Guide](https://support.apple.com/guide/iphone/use-apple-intelligence-in-mail-iph9ae667055/26/ios/26) says that with Apple Intelligence, "a short summary automatically appears under each email in your inbox." On the Mac, the guide says this happens under each unread email. Readers can turn the summary previews off and see the first lines of the message instead. Apple Intelligence isn't available on every device, language or region.

**Gmail, 2026.** Google's [post of 8 January 2026](https://blog.google/products-and-platforms/products/gmail/gmail-is-entering-the-gemini-era/) said AI Overviews that summarize long conversations were rolling out to everyone at no cost, starting in the US and in English. A report from [Android Authority of 16 June 2026](https://www.androidauthority.com/google-gmail-ai-summaries-global-turn-off-3677798/) says the summaries reached free and paid accounts worldwide on Android, iOS and the web, in English, French, German, Italian, Japanese, Korean, Portuguese and Spanish. A reader can turn them off with the smart features setting. Google's [Workspace Updates post of 15 October 2026](https://workspaceupdates.googleblog.com/2026/10/gmails-ai-inbox-is-rolling-out-to-paid-Workspace-users.html) says AI Inbox, which lists suggested to-dos and topics to catch up on, was rolling out to paid Workspace editions, for US users with English (US) as their language.

**Gmail, 2025.** Google's [Workspace Updates post of 29 May 2025](https://workspaceupdates.googleblog.com/2025/05/gemini-summary-cards-gmail-app.html) introduced Gemini summary cards in the Gmail app on Android and iOS. The cards appear at the top of emails "where a summary is helpful, such as longer email threads." The post says the feature is available for emails in English only, and that it needs smart features turned on.

![Google Workspace Updates post New Gemini summary cards now available, dated 29 May 2025.](/guides/email-design-trends-2027/gmail-summary-cards.jpg "Google Workspace Updates, Gemini summary cards in the Gmail app, 26 November 2026")

**What to do.**

- Say the one thing that matters in the first two lines of live text. A summary can only work with the text it can read.
- Don't hide the offer, the date or the action inside an image.
- State dates, amounts and deadlines in plain text, such as "Order ships 14 December". These are the facts a to-do list or summary pulls out.
- Keep writing preview text, but don't count on it being shown. In Apple Mail, a summary can take its place.
- Use one clear call to action. A summary of three competing asks helps no one.

**Verdict:** adopt. It costs nothing, and it also helps readers who skim.

## 4. Live text and accessible markup

Image-only emails, one big picture with the text baked in, fail screen readers, fail summaries and fail when images are blocked. The fix is live HTML text with a few accessibility attributes.

**Support today.** On caniemail, the `lang` attribute is supported in Apple Mail, Gmail, Outlook (including classic Outlook for Windows) and Samsung Email, with partial support in Yahoo Mail. The `role` attribute is supported in most clients, which matters for `role="presentation"` on layout tables. `aria-label` works in most clients, but not in Yahoo Mail or Windows Mail.

![EUR-Lex summary of the European Accessibility Act, saying the legislation will apply from 28 June 2025.](/guides/email-design-trends-2027/eaa-summary.jpg "EUR-Lex summary of Directive (EU) 2019/882, 26 November 2026")

**The legal side.** The European Accessibility Act, Directive (EU) 2019/882, has applied since 28 June 2025. The [EUR-Lex summary](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=LEGISSUM:4403933) lists e-commerce among the services it covers. The summary does not mention marketing email by name, so check with a lawyer whether your emails fall under it. Accessible email is worth doing either way.

**What to do.**

- Set `lang` on the `<html>` tag.
- Add `role="presentation"` to layout tables.
- Write real `alt` text, and leave it empty on decorative images.
- Keep body text at 16px or larger, and check contrast.

**Verdict:** adopt. It is cheap and it helps every reader.

## 5. Mobile-first single column

A single column that reads well on a phone is still the safest layout. The trend is to make it work without media queries, then use them as a bonus.

![caniemail's page for @media, with an estimated support of 39.02% full plus 41.46% partial, 80.48% in total.](/guides/email-design-trends-2027/caniemail-media-queries.jpg "caniemail, @media, 26 November 2026")

**Support today.** caniemail rates `@media` at 80.48%, but most of that is partial. Gmail doesn't support height-based queries. In the Gmail apps, media queries don't work with non-Google accounts. Yahoo Mail supports only width and height queries. Classic Outlook for Windows and Windows Mail don't support them at all.

**What to do.** Build a fluid single column with a max width around 600px, so it fits a phone without any query. Then use `@media (max-width: …)` for refinements, like larger buttons.

**Verdict:** adopt. It has been good advice for years, and it still is.

## 6. Flexbox and grid layouts

Web designers want to use the layout tools they use on websites. In email, caniemail now shows them working in most clients, with one big exception.

**Support today.** caniemail rates both `display:flex` and `display:grid` at 82.93%. Grid works in Apple Mail, Gmail on the web, Outlook for Mac, Outlook.com, the Outlook apps, Yahoo Mail and Samsung Email. In the Gmail apps it works only with Google accounts (caniemail's entry for the apps is dated March 2026). Classic Outlook for Windows and Windows Mail don't support either.

**What to do.** Use flex or grid only where a stacked fallback is fine, for example a row of product cards that can collapse into a column. Keep the main structure in tables.

**Verdict:** adopt with care. Don't build the whole email on it while classic Outlook is in your audience.

## 7. BIMI logos and the verified checkmark

BIMI, Brand Indicators for Message Identification, lets mail clients show your logo next to your emails. It is a design trend in a way, because the logo is the first thing a reader sees.

![Google Workspace Admin Help page Set up BIMI, saying Gmail shows a checkmark next to senders verified with a VMC.](/guides/email-design-trends-2027/gmail-bimi.jpg "Google Workspace Admin Help, Set up BIMI, 26 November 2026")

**What Gmail requires.** Google's [Set up BIMI](https://knowledge.workspace.google.com/admin/security/set-up-bimi) page, last updated on 17 December 2026, says:

- You need a Verified Mark Certificate (VMC) or a Common Mark Certificate (CMC) from a certificate authority.
- A VMC needs a trademarked logo. Google says the trademark process can take 6 to 12 months.
- DMARC must be set to `p=quarantine` or `p=reject`, with `pct=100`. A policy of `p=none` doesn't work.
- In Gmail, a checkmark appears next to senders verified with a VMC.
- The logo must be an SVG file of at least 96 by 96 pixels. Google recommends a square, a solid background and a file of 32 KB or less.
- Gmail supports BIMI only with PEM files, which combine the SVG with the VMC or CMC.
- After you add the BIMI DNS record, the logo can take up to 48 hours to appear.

**Where logos show.** The [BIMI Group's page](https://bimigroup.org/where-is-my-bimi-logo-displayed/), last revised in 2022, lists Apple, Gmail, Yahoo, Fastmail, La Poste and others as showing BIMI logos in an open message. Each provider decides where, and can refuse to show a logo. Apple's [BIMI page](https://developer.apple.com/support/bimi) says Apple Mail supports BIMI from iOS 16, iPadOS 16 and macOS Ventura 13, and that the logo shows only when the mail provider has verified the evidence document and added the required headers.

**Verdict:** worth it if your DMARC policy is already at quarantine or reject. If not, start with DMARC. It protects your domain whether or not you ever add a logo.

## 8. A visible one-click unsubscribe

Unsubscribing used to be a footer link and nothing more. For bulk senders it is now also a pair of email headers, and Gmail makes them a rule.

![Google's Email sender guidelines, section Make it easy to unsubscribe, requiring one-click unsubscribe for senders of more than 5,000 messages a day.](/guides/email-design-trends-2027/gmail-one-click-unsubscribe.jpg "Gmail Help, Email sender guidelines, 26 November 2026")

**What Gmail requires.** Google's [Email sender guidelines](https://support.google.com/a/answer/81126) say that if you send more than 5,000 messages a day, your marketing and subscribed messages must support one-click unsubscribe. That means two headers, `List-Unsubscribe-Post: List-Unsubscribe=One-Click` and `List-Unsubscribe`, as defined in RFC 8058. The same page asks senders to keep their spam rate in Postmaster Tools below 0.10% and never reach 0.30%.

**Outlook.com.** Microsoft's [post on high-volume senders](https://techcommunity.microsoft.com/blog/microsoftthreatprotectionblog/strengthening-email-ecosystem-outlook%E2%80%99s-new-requirements-for-high%E2%80%90volume-senders/4399730) applies to domains that send more than 5,000 emails a day to Outlook.com, Hotmail.com and Live.com. SPF and DKIM must pass, and DMARC must be published at p=none or stricter and align with SPF or DKIM. An update at the top of the post, dated 29 April 2025, says Microsoft rejects mail that fails these checks, with the error `550; 5.7.515 Access denied`, from 5 May 2025. An older paragraph further down still says failing mail goes to the Junk folder first; the update is the later word. Microsoft's rules do not mention one-click unsubscribe.

| Provider | Volume it applies to | Authentication | Unsubscribe | Source |
| --- | --- | --- | --- | --- |
| Gmail | More than 5,000 messages a day, from 1 February 2024 | SPF or DKIM for all senders. DMARC for bulk senders (p=none is allowed) | One-click for marketing and subscribed mail | [Google](https://support.google.com/a/answer/81126) |
| Outlook.com | More than 5,000 emails a day | SPF and DKIM must pass. DMARC at p=none or stricter, aligned | Not part of the rules | [Microsoft](https://techcommunity.microsoft.com/blog/microsoftthreatprotectionblog/strengthening-email-ecosystem-outlook%E2%80%99s-new-requirements-for-high%E2%80%90volume-senders/4399730) |

**The design side.** Google's page says letting people opt out can improve open rates, click-through rates and sending efficiency, and it suggests letting recipients choose which lists they leave. So put a plain, readable unsubscribe link in the footer, with a "manage preferences" link next to it. Don't shrink it or hide it in pale grey text.

**Verdict:** adopt. Our [cold email spam checklist](/guides/cold-email-spam-checklist/) covers the authentication side.

## 9. Custom web fonts with a fallback stack

Brand fonts in email look great where they work. They don't work in most places.

![caniemail's page for @font-face, with an estimated support of 21.95% plus 2.44% partial.](/guides/email-design-trends-2027/caniemail-font-face.jpg "caniemail, @font-face, 26 November 2026")

**Support today.** caniemail rates `@font-face` at 24.39%. Apple Mail and Samsung Email support it. Gmail does not: caniemail notes that Roboto and Google Sans only appear because Gmail loads them for itself. Outlook.com, Outlook for Mac, the Outlook apps and Yahoo Mail don't support it either. Classic Outlook for Windows reads the declaration but ignores remote fonts.

**What to do.** Treat the web font as a bonus for Apple Mail readers. Pick a fallback stack that keeps the line length and weight close, so the layout holds when the font doesn't load. If your site has a design system, [carry your design tokens into HTML email](/guides/design-tokens-in-html-email/) shows how to keep fonts and colours consistent.

**Verdict:** fine, as long as the fallback is designed, not an afterthought.

## 10. Interactive email: AMP, CSS tricks and motion

Interactive email (carousels, tabs, forms inside the message) has been "next year's trend" for a long time. The support data explains why it never arrives.

![caniemail's page for AMP for Email, with an estimated support of 16.28%.](/guides/email-design-trends-2027/caniemail-amp.jpg "caniemail, AMP for Email, 26 November 2026")

**Support today.**

- **AMP for Email** scores 16.28% on caniemail, from a test dated 31 March 2020. Gmail (web and apps), Yahoo Mail and Mail.ru support it. Apple Mail, Outlook and Samsung Email don't.
- **`:checked` tricks** (CSS tabs and toggles) score 41.47%. They work in Apple Mail, Yahoo Mail, AOL, Fastmail and Samsung Email, but not in Gmail or classic Outlook.
- **CSS `animation`** works only in Apple Mail and Samsung Email, in a test dated 7 April 2026.
- **Animated GIF** plays almost everywhere. The exception is classic Outlook for Windows: caniemail notes that versions 2007 to 2016 don't play the animation, and that Outlook 2019 with an Office 365 account plays it three times, then stops.

A newer image detail: caniemail's 16 September 2026 test of the SVG image format lists Gmail as partial. Linked SVG images show, but Gmail converts them to PNG, and Outlook, Apple Mail and Yahoo Mail support the format.

**Verdict:** mostly skip. If you want motion, use a short GIF whose first frame works on its own. Keep AMP for cases where Gmail and Yahoo Mail make up most of your list and the interaction is worth the extra build.

## Which email design trends to adopt in 2027

1. **Summary-first copy.** No code, and it helps in Apple Mail, the Gmail app and for skimmers.
2. **Dark-mode-safe design.** Every client shows dark mode in some way.
3. **Live text and accessible markup.** Cheap, and it helps summaries, screen readers and image blocking.
4. **A visible one-click unsubscribe.** Required by Gmail at volume.
5. **A fluid single column,** with table structure for classic Outlook.

## What to skip

- **AMP for most senders.** Two big providers support it. The rest see your fallback.
- **CSS-only interactivity.** Gmail strips the `:checked` trick.
- **Layouts that need flex or grid with no fallback.** Classic Outlook for Windows will be around until at least 2029.
- **Brand fonts with no fallback plan.** Most readers will never see them.
- **BIMI before DMARC.** Without `p=quarantine` or `p=reject`, there is no logo.

## How to check a trend before you ship it

Support tables tell you what should happen. A real render tells you what does. Send the email to a preview tool and look at it in the clients your readers use, in light and dark mode.

[Unspam](https://unspam.email/) shows previews in 55+ clients and devices, dark mode included, and also runs spam tests. Its pricing page, read on 1 January 2027, lists a free plan with 3 device previews a month, 5 spam tests a day and 14 days of data retention. One preview is one render on one device, so a test on 15 devices uses 15 previews, and the free allowance runs out fast. On the Custom plan a preview costs $0.10, and rates drop as volume grows. For bigger teams, [Litmus vs Email on Acid](/guides/litmus-vs-email-on-acid/) compares the two larger tools, which cover more clients.

## FAQ

### What are the biggest email design trends for 2027?

The ones that hold up in real inboxes: dark-mode-safe design, summary-first copy for AI inbox summaries, live text and accessible markup, a fluid single column, and a visible one-click unsubscribe. Each is supported widely enough to use in every campaign.

### Does Gmail support dark mode CSS?

No. caniemail lists `@media (prefers-color-scheme)` and the `color-scheme` property as not supported in Gmail on the web, iOS or Android. So you can't write Gmail-specific dark styles. Design an email that reads well whatever the client does with its colours.

### Can I stop designing for classic Outlook in 2027?

Not yet. Microsoft says existing installs of classic Outlook for Windows are supported until at least 2029, and it will give administrators at least 12 months' notice before the cutover stage. It recommends starting the opt-out stage in March 2027. Keep table-based layouts.

### Do AI summaries replace preview text?

In Apple Mail, they can. Apple's guide says a short summary appears under each email in the inbox when Apple Intelligence is on, unless the reader turns summary previews off. Gmail shows AI summaries of long conversations, which Google rolled out from January 2026. Write preview text anyway, and put the main point in the first lines of the email.

### Is AMP for Email worth it in 2027?

For most senders, no. caniemail lists AMP as supported only in Gmail, Yahoo Mail and Mail.ru, with an estimated support of 16.28%. Every other reader sees the HTML fallback, so you build the email twice.

### Do I need BIMI?

Not to deliver email. BIMI adds your logo, and in Gmail a checkmark with a VMC. It needs DMARC at quarantine or reject and a VMC or CMC certificate, so it is a step for senders who have already locked down authentication.
