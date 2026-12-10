---
title: Move a Wix, Squarespace or Webflow site to static HTML
description: Copy a builder site with the Static.app Chrome Extension, turn its look into a DESIGN.md, edit it with a coding agent that sticks to your colors and type, and publish it on a static host.
kind: How to
date: 2026-12-03
checked: 2026-12-10
author: andrian
---

To move a Wix, Squarespace or Webflow site to static HTML, open the live site in Chrome, run the free Static.app Chrome Extension on **All pages** (default limit 100 pages), and download the ZIP. Host the files on any static host. Stores, bookings, member areas and form handling stay behind and need replacements.

A site built in a builder often stops changing after launch, but the monthly bill doesn't. Plain HTML, CSS and images cost much less to host. The catch comes later: when you edit the copy, you have no builder to keep new pages on brand.

This guide does both parts. It copies the site with a free Chrome extension. Then it measures the copy into a `DESIGN.md`, so a coding agent can change pages without drifting from your colors, type and spacing. Last, it publishes the result.

![A diagram in four steps. Copy: your builder site, copied as HTML, CSS, images and fonts. Measure: a DESIGN.md with colors, type and spacing as rules. Edit: a coding agent changes pages, then runs the check. Publish: a static host on your domain, with forms reconnected.](/guides/move-builder-site-to-static-html/flow.svg "What this guide sets up")

We read the extension's Chrome Web Store listing, Static.app's extension and pricing pages, and each builder's own help or pricing page on 3 December 2026. We re-read Static.app's extension and pricing pages on 10 December 2026: the page limit, steps and plan prices are unchanged. We could not re-open the Chrome Web Store listing then, so the version and user count come from 3 December.

## Quick answer: the steps

1. Install the extension, open your live site and choose **All pages**, then **Copy**.
2. Download the ZIP (no account needed).
3. Serve the folder locally and click through it.
4. Measure it into a `DESIGN.md` and edit with a coding agent.
5. Replace forms, stores and bookings.
6. Publish, redirect changed URLs, then move the domain and cancel the builder plan.

## TL;DR

- **Copy the site** with the [Static.app Chrome Extension](https://chromewebstore.google.com/detail/staticapp-chrome-extensio/afljgceofpmlepeplggfnkmfkhjbpogo). It is free. It saves the open page, or every page on the domain, as HTML, CSS, images and fonts, after each page has finished loading.
- **Save a ZIP** without an account, or publish straight to Static.app with one.
- **Measure the copy** into a `DESIGN.md` with one command: `npx @strictthemes/check generate`.
- **Edit with a coding agent** that reads the `DESIGN.md`, then run the check to catch values that are off the scale.
- **Rebuild what lived on the builder's servers.** Stores, member areas and bookings don't copy. Forms need a new backend.
- **Publish the files.** Static.app Starter is $60 a year for 2 sites. It includes forms and custom domains.
- **Only copy sites you own** or have permission to copy.

## Ways to get your site out

| Route | What you get | Cost | Works with JavaScript-built pages | Main limit |
| --- | --- | --- | --- | --- |
| Static.app Chrome Extension | HTML, CSS, JavaScript, images and fonts for one page or every page on the domain, links rewritten, as a ZIP or a Static.app site | Free. Publishing needs a Static.app account | Yes. Each page is saved after it finishes loading | Server features don't come along. New: version 1.0.1, 5 users, no ratings yet |
| Webflow's own export | The site's code, to host anywhere | Any paid Webflow Workspace plan | Not stated on the pricing page | CMS content exports collection by collection, and forms stop working |
| Squarespace's own export | An `.xml` file of some content, for import into WordPress | Included | Not applicable | No style settings or custom CSS, one blog page only, and many page types left out |
| HTTrack | A mirror of the site's files in a local folder | Free, GPL | Its FAQ says JavaScript-heavy sites "might be bogus/incomplete" | A desktop app to install and configure |

We could not find a Wix help page on exporting a site, so Wix's own options are not in the table. The Static.app FAQ says the extension works with Wix sites.

## Before you start

- **Own the site, or have permission.** Static.app's FAQ says to "only copy sites you own or have permission to copy."
- **List your URLs.** Save the site's `sitemap.xml`, or write down every page address. You need the list to check the copy and to set redirects later.
- **List what runs on the builder's servers:** forms, a store, bookings, member areas. None of these copy. Plan a replacement for each one now.
- **You need** Google Chrome, Node 20 or later for the design check, and a coding agent if you want one to make the edits.

## 1. Copy the site with the Static.app Chrome Extension

![The Static.app Chrome Extension listing in the Chrome Web Store, showing 5 users and the overview line: Grab any website and publish it to Static.app in seconds.](/guides/move-builder-site-to-static-html/web-store.jpg "Chrome Web Store, Static.app Chrome Extension, 3 December 2026")

Install the extension from the Chrome Web Store. The listing names the developer as Designmodo Inc. and the version as 1.0.1, at 442 KiB.

Then open your live site and click the extension's icon. Static.app's page describes three steps:

1. Open your site, choose **This page** or **All pages**, and click **Copy**.
2. Pick where it goes: a new site, or one of your sites in any workspace.
3. Click **Publish**, or download the ZIP instead.

![Static.app's extension page: Keep your website. Drop the builder bill. The picture shows the extension panel next to a shop page, with the choices This page and All pages and a Copy all pages button.](/guides/move-builder-site-to-static-html/extension-page.jpg "Static.app, Chrome Extension page, 3 December 2026")

What each choice copies, according to the listing and the FAQ:

- **This page:** the page you are on, with everything it needs to display.
- **All pages:** it follows links that stay on the same domain, up to a page limit you set. The default is 100.
- **Every copy includes** HTML for each page, CSS, JavaScript, images and media, and fonts. Links are rewritten to point at the copy, so it works on its own.

The extension opens each page in the background and waits for it to finish loading. That matters for builder sites, because much of what they show is added by JavaScript after the first load.

![Static.app's extension page: Your site, exactly as it looks. Every page in one go. Hosting that costs less. Below, Move your site in 3 steps.](/guides/move-builder-site-to-static-html/three-steps.jpg "Static.app, Chrome Extension page, 3 December 2026")

**For this guide, choose the ZIP.** You will edit the files before they go live. The ZIP lands in your browser's Downloads folder, and saving it needs no account. Static.app's FAQ says copying happens in your browser, and nothing leaves your computer until you click Publish.

![Static.app's FAQ: Does it work with Squarespace, Wix and Webflow sites? Yes. It copies what the browser shows. Features that run on the builder's servers, such as online stores, member areas and bookings, don't come along.](/guides/move-builder-site-to-static-html/faq-builders.jpg "Static.app, Chrome Extension FAQ, 3 December 2026")

## 2. Serve the copy and measure its design

Unzip the copy. Then serve the folder on your machine, so pages load the way they do on a real host:

```bash
cd my-site-copy
python3 -m http.server 8080
```

Open `http://127.0.0.1:8080` and click through a few pages. If something looks broken, fix it now, before you measure.

Now measure the copy. In a second terminal, in the folder where you want the spec, name two or three pages that look different from each other:

```bash
npx @strictthemes/check generate http://127.0.0.1:8080 --path / --path /about --name my-site --skill
```

We ran the same command on a copy of this site's own pages, served on a local port. This is what it printed:

```
Measuring http://127.0.0.1:4412/, http://127.0.0.1:4412/guides/
Wrote DESIGN.md
Wrote .claude/skills/my-site-design/SKILL.md

  colors      8
  typography  5 sizes
  spacing     4 steps
  corners     2

Checked against the pages it was measured from: 99.6% of 5799 measured values follow it.
  spacing     20 of 1212 off

The most common:
  4× A padding of 64px is not on the spacing scale (0, 1, 2, 4, 8, 16, 32px).
  1× A gap of 64px is not on the spacing scale (0, 1, 2, 4, 8, 16, 32px).

To settle by hand:
  - The spacing scale keeps the 4 sizes that make up 98% of the paddings, margins and gaps on the pages. 1 other size is used too: 64px.
```

It wrote two files:

- **`DESIGN.md`** lists the colors, text sizes, spacing steps and corners the pages use, with a `strict` block that says which values are allowed. [What is DESIGN.md](/guides/what-is-design-md/) explains the format.
- **`SKILL.md`** tells a coding agent to read the spec, use only its values, and run the check when it is done.

The "To settle by hand" list is worth reading on a builder site. A builder site may carry one-off paddings and colors that no one chose on purpose. Decide for each one: add it to the spec, or remove it from the site.

Then open `DESIGN.md` and rewrite its notes in your own words: who the site is for and how it should feel. [Make a DESIGN.md from a site you already have](/guides/design-md-from-your-site/) walks through every part of the file.

## 3. Edit the copy with a coding agent

Put `DESIGN.md` in the root of the copied site's folder, and the skill where your agent reads skills. Then ask for changes in plain words: a new page, a new section, a fixed menu.

The agent reads the spec before it writes any markup, so a new page uses your colors and your type scale, not its own taste. [Give your coding agent a design skill](/guides/design-skill-for-your-agent/) covers the skill file. [Design tokens for coding agents](/guides/design-tokens-for-coding-agents/) explains why named values work better than "match the site".

After each change, check the pages against the spec. `--dist` points at the copied folder, so it needs no server:

```bash
npx @strictthemes/check --spec DESIGN.md --dist my-site-copy --path / --path /about --no-source
```

It opens the pages at 1280px and 375px, and on hover and focus, and lists every value that is not in the spec. On our copy it reported the same 64px padding as above:

```
Errors on the rendered pages (2)
  spacing-off-scale  ×2
    A padding of 64px is not on the spacing scale (0, 1, 2, 4, 8, 16, 32px).
    / › div.relative.mx-auto.grid; / › section.mx-auto.flex.max-w-page; /guides/ › div.mx-auto.grid.max-w-page; /guides/ › div.mx-auto.flex.max-w-page  [light; 1280px, 375px]
  spacing-off-scale
    A gap of 64px is not on the spacing scale (0, 1, 2, 4, 8, 16, 32px).
    / › section.mx-auto.flex.max-w-page  [light; 1280px, 375px]

Failed: 99.7% of 18683 measured values follow the theme. 2 errors, 0 warnings.
```

A copied builder site will rarely pass at 100% on the first run. That is fine. The check tells you what the agent added or changed, so nothing drifts without you seeing it.

A tip for copied code: builder markup is long and full of generated class names. Ask the agent to change one page at a time, and keep the original ZIP so you can compare.

## 4. Replace what doesn't come along

The copy is what the browser shows. Anything that needs the builder's servers stays behind.

| Feature | What happens | What to do |
| --- | --- | --- |
| Contact forms | The form still shows, but submissions have nowhere to go | Static.app's FAQ says forms can be reconnected with Static.app forms. Any form service works too |
| Online store | The pages copy, but the store itself doesn't come along | Keep the store on a commerce service and link to it, or embed its buy buttons |
| Bookings | Don't come along | Use a booking service and embed its widget |
| Member areas | Don't come along | Use a membership service, or keep that part on the builder |
| Blog or CMS | Posts linked from the site copy as pages. New posts are added by hand | Have the agent add new posts as pages, or move the blog to a static site generator |

Webflow says the same about its own export: "forms will stop working." Squarespace's export leaves out style settings and custom CSS, which is one reason a copy of the rendered pages keeps more of the design.

![Webflow's pricing FAQ: Can I host my website somewhere else? You can export your site with any paid Workspace plan. Dynamic content must be exported collection by collection, and forms will stop working.](/guides/move-builder-site-to-static-html/webflow-export.jpg "Webflow, pricing page FAQ, 3 December 2026")

![Squarespace's help article Export your site content: it creates an .xml file of some content for WordPress, and lists what exports and what doesn't.](/guides/move-builder-site-to-static-html/squarespace-export.jpg "Squarespace Help Center, Export your site content, 3 December 2026")

## 5. Publish and move the domain

### Static.app

You can publish from the extension: pick a new site or an existing one, and click Publish. Static.app's FAQ warns that replacing a site removes all of its current files first, and the panel asks you to confirm. For an edited copy, upload the folder or a new ZIP on Static.app instead.

![Static.app's pricing page with yearly billing: a 7-day free trial at $0 and Starter at $5 a month.](/guides/move-builder-site-to-static-html/static-app-pricing.jpg "Static.app, pricing, billed yearly, 3 December 2026")

**Pricing:**
- The free trial lasts 7 days, needs no card, and covers 1 site and 50 MB.
- Starter is $60 a year for 2 sites and 500 MB, with custom domains, forms, analytics and unlimited traffic.
- Medium is $120 a year for 7 sites and 3 GB. Large is $180 a year for 30 sites and 10 GB.
- Monthly billing starts at $6 a month, according to the extension page.

**Limits:** paid plans cap the number of sites and the storage. The extension is new.

### Other static hosts

Any static host serves the same files. [Cloudflare Pages pricing](/guides/cloudflare-pages-pricing/) and [Netlify pricing](/guides/netlify-pricing/) cover two with free plans. You will need your own form backend on them.

### Move the domain last

1. Publish the copy on the host's free address first.
2. Open every URL from your list. Each should load, or redirect with a 301.
3. If any path changed, add a redirect for it. [How to leave Framer](/guides/leave-framer/) shows the `_redirects` format, and [moving WordPress to a static site](/guides/wordpress-to-static-site/) covers the same steps for WordPress.
4. Change the domain's DNS records to the values the new host gives you.
5. Test the forms. Then cancel the builder plan.

## Which route should you choose?

- **Your site is mostly pages and a contact form:** copy it with the extension, measure it, and host it on Static.app. This is the case the extension was made for.
- **You are on a paid Webflow Workspace plan:** try Webflow's own export first. It gives you the code without a browser in between. Measure the result the same way.
- **You are on Squarespace and want to keep blogging in a CMS:** the `.xml` export moves posts to WordPress. It does not keep your design. Copy the rendered pages if the look matters more.
- **Your site sells, books or logs people in:** keep that part on a service built for it. Move only the pages.
- **You want a free desktop tool and your pages don't depend on JavaScript:** HTTrack mirrors a site to a folder. Its own FAQ warns that JavaScript-heavy sites may come out incomplete.

![HTTrack's home page: a free software offline browser, version 3.52-0.](/guides/move-builder-site-to-static-html/httrack.jpg "HTTrack, home page, 3 December 2026")

## FAQ

### Is the Static.app Chrome Extension free?

Yes. Copying and downloading the ZIP work without an account. Publishing needs a Static.app account, which starts with a 7-day free trial.

### Can I copy any website?

No. Copy sites you own or have permission to copy. Static.app's FAQ says the extension "is built for moving your own site."

![Static.app's FAQ: Can I copy any website? Only copy sites you own or have permission to copy.](/guides/move-builder-site-to-static-html/faq-copy.jpg "Static.app, Chrome Extension FAQ, 3 December 2026")

### Does the copy keep my design?

It keeps what the browser shows: the HTML after each page has loaded, the CSS, images and fonts. Keeping it on brand after you start editing is the job of the `DESIGN.md` and the check in steps 2 and 3.

### Will my forms work after the move?

Not on their own. The builder handled the submissions. Reconnect each form to your new host's forms or to a form service, then send a test.

### Why measure a DESIGN.md at all?

A coding agent that edits copied markup will pick its own colors and sizes unless something tells it not to. The `DESIGN.md` lists the values your site uses, and the check finds anything outside them. [What is DESIGN.md](/guides/what-is-design-md/) explains the idea.

### Does my site's data leave my computer while it copies?

Static.app's FAQ says copying happens in your browser, and nothing leaves your computer until you click Publish. Then the copy goes only to your Static.app account. The ZIP route keeps everything local.
