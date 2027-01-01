---
title: "Publish a static website from Chrome, no command line"
description: Five ways to put a folder of HTML, CSS and images online from your browser, with no terminal. The Static.app Chrome Extension, Static.app's upload page, Netlify Drop, Cloudflare Pages and GitHub Pages, with their limits and costs.
kind: How to
date: 2026-12-03
checked: 2027-01-01
author: andrian
---

You can publish a static website from Chrome with no command line in four steps: put your files in a folder, open a host's upload page (Netlify Drop, Cloudflare Pages or Static.app), drag the folder in, and share the link. Netlify Drop needs no account for a first drop. Cloudflare takes up to 1,000 files of 25 MiB each. GitHub's browser upload takes 100 files at a time.

A static website is a folder of files: HTML, CSS, JavaScript, images and fonts. You don't need a terminal, Git or a build tool. Everything in this guide happens in a Chrome tab.

We read each host's own pages and docs on 3 December 2026, re-read them on 10 December 2026, and read them again on 1 January 2027. What changed by 10 December: Netlify's docs now give size guidance for Drop (under 50 MB works best, files over 10 MB can stall) and say a drop without signing in is protected by a temporary password until you claim it. The limits for Cloudflare and GitHub are unchanged. By 1 January 2027 the extension's Web Store listing was renamed "Static.app Website Copier: Download & Host Any Website", and its panel also publishes a folder, files or a ZIP you drop on it. We did not sign in or create accounts, so the screenshots show public pages, not dashboards.

## TL;DR

- **Fewest steps for a page that is already open in Chrome:** the [Static.app Chrome Extension](https://chromewebstore.google.com/detail/staticapp-website-copier/afljgceofpmlepeplggfnkmfkhjbpogo). It copies the page or the whole site and publishes it from the same panel, and it also publishes a folder, files or a ZIP you drop on it. Publishing needs a Static.app account.
- **Fewest steps for a folder on your computer:** drag it onto [Static.app](https://static.app/) or [Netlify Drop](https://app.netlify.com/drop). Both take a folder or a ZIP file.
- **Free for good:** Netlify, Cloudflare Pages and GitHub Pages all have free plans. Static.app has a 7-day free trial, then plans from $5 a month billed yearly.
- **Biggest limits:** Cloudflare's drag and drop takes up to 1,000 files of 25 MiB each. GitHub's browser upload takes 100 files at a time and 25 MiB a file, and GitHub Pages is not allowed for an online business or store.
- **Before you publish,** check that the pages still match your theme. Step 1 below shows how.

## The five routes compared

| Route | Account needed | Free plan | Custom domain | Limits | Update an existing site |
| --- | --- | --- | --- | --- | --- |
| Static.app Chrome Extension | Yes, to publish. The ZIP download works without one | 7-day trial: 1 site, 50 MB | Yes, on paid plans | Your plan's storage, 500 MB on Starter | Yes. Pick the site. Replacing it removes its current files, and the panel asks first |
| Static.app upload page | To keep the site, yes: a trial or a plan | 7-day trial: 1 site, 50 MB | Yes, on paid plans | Your plan's storage. Server scripts are stored but not run | Not covered in the help pages we read |
| Netlify Drop | No, to publish a first copy | Yes | Yes | Under 50 MB works best, files over 10 MB can stall. The free plan runs on credits | Yes. Drag the new folder onto the site's Deploys page |
| Cloudflare Pages, drag and drop | Yes | Yes | Yes, up to 100 per project on Free | 1,000 files, 25 MiB per file | Yes. Create a new deployment |
| GitHub Pages, browser upload | Yes. The repository must be public on GitHub Free | Yes | Yes | 25 MiB per file, 100 files per upload, 1 GB per site | Yes. Upload the changed files and commit |

## Before you publish: check the pages against your theme

A copy of a site, or a page a coding agent has just edited, can drift from your design: a new grey, a font size that is used nowhere else. If the site has a `DESIGN.md`, run Strict Check on the preview link before you point your domain at it:

```bash
npx @strictthemes/check --spec DESIGN.md --url https://your-preview-link.example --no-source
```

This is the same command as in [Make a DESIGN.md from a site you already have](/guides/design-md-from-your-site/). It opens the page at 1280px and 375px, in each color mode the spec has, and reports every value that is not in the spec. If you don't have a `DESIGN.md` yet, that guide makes one from the live site.

## Route 1: the Static.app Chrome Extension

This route suits a page that is already live, or open in a tab. The extension copies what the browser shows, then publishes the copy. Its Web Store listing and [its page on Static.app](https://static.app/chrome-extension) describe these steps:

1. **Add the extension.** It is free. In the Chrome Web Store it is listed as "Static.app Website Copier: Download & Host Any Website".
2. **Open the page you want to publish** and click the Static.app icon.
3. **Choose what to copy.** "This page" copies the open page with everything it needs. "All pages" follows links on the same domain, up to a page limit you set. The limit is 100 by default. On an artifact or preview made in an AI chat, the panel offers to copy just that, without the chat around it.
4. **Pick where it goes:** a new site, or one of your sites in any workspace. The listing says the panel shows how many sites and how much storage your plan has left.
5. **Click Publish.** The site gets a link you can share. You can connect your own domain later.

![Static.app's page for its Chrome Extension, with the headline Keep your website. Drop the builder bill. and a picture of the panel with This page and All pages options.](/guides/publish-static-website-from-chrome/extension-page.jpg "Static.app, Chrome Extension page, 3 December 2026. We hid one tab label in the page's picture.")

**What it copies:** HTML for every page, CSS, JavaScript, images, media and fonts. It waits for each page to finish loading, so content that JavaScript adds is included. Links are rewritten to point at the copy.

**What it doesn't copy:** features that run on the original host's servers. Static.app's FAQ names online stores, member areas and bookings. Contact forms can be reconnected with Static.app forms.

**Without an account:** you can still copy and download the ZIP, then publish it with any route below.

**Your own files:** Static.app's page says you can drop a folder, files or a ZIP on the panel at any time, and they go live as they are.

**Privacy:** the FAQ says copying happens in your browser, and nothing leaves your computer until you click Publish.

**Limits:** copy only sites you own or have permission to copy. Static.app's FAQ says the same. To move a whole site off Wix, Squarespace or Webflow this way, see [Move a builder site to static HTML](/guides/move-builder-site-to-static-html/).

## Route 2: Static.app's upload page

![Static.app's home page with a drop area that says Drag and drop files to upload, and a Select File button.](/guides/publish-static-website-from-chrome/static-app-home.jpg "Static.app home page, 3 December 2026. We hid one line of the page's text.")

Static.app's help page names two ways to upload:

1. **Drag a ZIP onto the home page** at [static.app](https://static.app/). The drop area takes "website file archives, images, documents, or PDFs".
2. **Or sign in and add a new website** from the main screen.

Static.app unpacks a ZIP for you. It takes common web files: HTML, CSS, JavaScript, JSON, images, fonts, video, audio and PDF. Files such as PHP or Python are stored, but they don't run, because it is a static host.

Every site gets SSL. During the trial, the site lives on a subdomain such as `custom.staticdomains.app`. To use your own domain, open the site's Settings, then Domains.

![Static.app's pricing page billed yearly: the Free Trial at $0 for 7 days with no credit card, 1 website and 50 MB, and Starter at $5 a month, $60 billed annually, with 2 websites and 500 MB.](/guides/publish-static-website-from-chrome/static-app-pricing.jpg "Static.app pricing, billed yearly, 3 December 2026")

**Pricing:**
- The trial is free for 7 days with no card: 1 website, 50 MB, a free subdomain.
- After the trial, publishing needs a paid plan. Plans start at $6 a month, or $5 a month billed yearly.
- Starter is $60 a year for 2 sites and 500 MB, with custom domains, forms, analytics and unlimited traffic.
- Medium is $120 a year for 7 sites and 3 GB.

**What else you get:** forms through a `static-form` attribute on your `<form>` tag, password protection for a site or a page, and, on paid plans, 301 and 302 redirects.

**Limits:** there is no free plan after the 7 days. Netlify, Cloudflare and GitHub stay free.

## Route 3: Netlify Drop

![Netlify Drop, with the headline Drag and drop to publish instantly, and a drop area for a file, a folder or an example.](/guides/publish-static-website-from-chrome/netlify-drop.jpg "Netlify Drop, 3 December 2026")

1. Open [app.netlify.com/drop](https://app.netlify.com/drop).
2. Drag a folder or a ZIP file onto the page. Netlify's Drop docs say deploys under 50 MB work best, and that single files over 10 MB may get a deploy stuck.
3. You get a public link.

Netlify's docs say a drop without signing in is published "as-is", and its URL is protected with a temporary password until you claim it by logging in or signing up. If you sign in first, Netlify can also find your framework and run a build step for a project that still needs one. The Drop page says you can keep dropped projects on the free plan "for as long as you like". It also says you can add password protection, rename the project, or connect a custom domain.

**To update the site,** drag the new folder onto the drop area at the bottom of the site's Deploys page, as the docs describe.

**Limits:** Netlify's docs say deploys under 50 MB work best, and individual files over 10 MB can make a deploy stall. For larger projects they point to the Netlify CLI. The free plan runs on monthly credits. [Netlify pricing in 2027](/guides/netlify-pricing/) explains what happens when they run out.

## Route 4: Cloudflare Pages, drag and drop

![Cloudflare's docs for Direct Upload, with the drag and drop steps: go to Workers and Pages, select Create application, then Drag and drop your files.](/guides/publish-static-website-from-chrome/cloudflare-direct-upload.jpg "Cloudflare docs, Direct Upload, 3 December 2026")

Cloudflare's docs give these steps:

1. In the Cloudflare dashboard, go to **Workers & Pages**.
2. Select **Create application**, then **Get started**, then **Drag and drop your files**.
3. Enter a project name and drag in a folder or a ZIP file.
4. Select **Deploy site**. The site is served at `<project-name>.pages.dev`.

**To update it,** select **Create a new deployment** and drop the new files. You can send it to production or to a preview.

**Limits:**
- Drag and drop takes 1,000 files of up to 25 MiB each. Wrangler, Cloudflare's command-line tool, takes 20,000 files, but it is not a browser route.
- A drag-and-drop project can't switch to Git later. You would need a new project.
- A `functions` folder isn't compiled from a drag-and-drop upload.
- On the Free plan, a project can have 100 custom domains. An account can have 100 Pages projects.

The same docs page now points new static sites to Workers Static Assets. The Pages drag and drop still works as described. [Cloudflare Pages pricing in 2027](/guides/cloudflare-pages-pricing/) covers what is free.

## Route 5: GitHub Pages, from the browser

![GitHub's docs for adding a file to a repository, saying files added in a browser are limited to 25 MiB each and up to 100 files at a time.](/guides/publish-static-website-from-chrome/github-upload-files.jpg "GitHub Docs, Adding a file to a repository, 3 December 2026")

GitHub Pages needs a repository, but you can do everything on github.com:

1. **Create a repository.** On GitHub Free, it must be public. To serve the site at `username.github.io`, name it `username.github.io`.
2. **Upload the files.** Above the file list, choose **Add file**, then **Upload files**. Drag the files or a folder in, write a short commit message and commit. Your `index.html` goes at the top level.
3. **Turn on Pages.** Open **Settings**, then **Pages**. Under "Build and deployment", set **Source** to **Deploy from a branch**, pick the branch and folder, and click **Save**.
4. **Wait for it.** GitHub says changes can take up to 10 minutes to publish. Then click **Visit site** on the same settings page.

![GitHub's docs for creating a GitHub Pages site, with a warning that GitHub Pages sites are public even if the repository is private.](/guides/publish-static-website-from-chrome/github-pages-site.jpg "GitHub Docs, Creating a GitHub Pages site, 3 December 2026")

**Limits:**
- Browser uploads are 25 MiB per file and 100 files at a time.
- A published site can be no larger than 1 GB, with a soft bandwidth limit of 100 GB a month.
- GitHub says Pages is not for running an online business, an e-commerce site or software sold as a service.
- The site is public, even when the repository is private on a paid plan.
- Publishing from a branch builds the site with Jekyll by default.

Custom domains work, both subdomains and apex domains.

## Which should you choose?

- **The page is open in Chrome, and you want it live under your name:** the Static.app Chrome Extension. It is the only route here that copies and publishes in one panel. It needs a paid plan after the 7-day trial.
- **You have a folder and want a link in a minute, for free:** Netlify Drop. No account for the first drop.
- **You want free hosting with no traffic bill, and your site has under 1,000 files:** Cloudflare Pages.
- **The site is a personal or open-source project, and you already use GitHub:** GitHub Pages.
- **You need forms, password protection and analytics without adding services:** Static.app includes them on its paid plans.
- **The site is a store or a member area:** none of these run server features. You need a host for that part.

Moving from WordPress instead? [How to turn a WordPress site into a static site](/guides/wordpress-to-static-site/) covers the export step.

## FAQ

### Can I publish a website from Chrome without the command line?

Yes. All five routes here work in a browser tab. The Static.app Chrome Extension publishes from its own panel. Static.app, Netlify Drop and Cloudflare Pages take a folder or ZIP that you drag in. GitHub takes files through its web upload.

### Do I need an account?

For Netlify Drop, not for the first drop. For the Static.app Chrome Extension, only to publish: the ZIP download works without one. Cloudflare Pages and GitHub Pages need an account.

### Which route is free?

Netlify, Cloudflare Pages and GitHub Pages have free plans. Static.app has a 7-day free trial with 1 site and 50 MB, then plans from $5 a month billed yearly.

### Can I upload a ZIP file?

Static.app, Netlify Drop and Cloudflare's drag and drop all take a ZIP. GitHub's web upload takes files and folders.

### Can I use my own domain?

Yes, on all five. Static.app adds custom domains on its paid plans. Its trial uses a free subdomain.

### Do contact forms keep working?

Not by themselves. A static host doesn't run the original site's form code. Static.app reads forms marked with a `static-form` attribute. On other hosts, use the host's form feature or a form service.
