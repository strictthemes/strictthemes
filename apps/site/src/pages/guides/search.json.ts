import type { APIRoute } from "astro"
import { guides, guideUrls, longDate } from "@/lib/guides"

// Every guide, with its text, for the search field on each page of /guides/. Fetched only when a reader searches.
const plain = (markdown: string): string =>
  markdown
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/^```.*$/gm, "")
    .replace(/[`*_#>|]/g, " ")
    .replace(/\s+/g, " ")
    .trim()

export const GET: APIRoute = () =>
  new Response(JSON.stringify(guides.map((guide) => ({
      slug: guide.slug,
      url: guideUrls(guide.slug).page,
      title: guide.title,
      description: guide.description,
      kind: guide.kind,
      date: guide.date,
      longDate: longDate(guide.date),
      text: plain(guide.body),
    }))), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  })
