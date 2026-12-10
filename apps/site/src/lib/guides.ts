import { marked } from "marked"

import { authorFor, type Author } from "@/lib/authors"
import { readFrontMatter } from "@/lib/front-matter"

/** One guide: a Markdown file in `apps/site/guides`, with a few facts on top. */
export interface Guide {
  slug: string
  title: string
  description: string
  /** What sort of guide it is: "How to", "Explained", "Worked example", "Roundup", "Pricing" or "Review". */
  kind: string
  /** The day it was first published, and the day its commands were last run, as YYYY-MM-DD. */
  date: string
  checked: string
  /** The tool and version its commands were run with, when it has commands. */
  tool?: string
  /** Who wrote it, from `authors/<slug>.md`, when it says. */
  author?: Author
  /** How the thing it is about was used and tested, in a line, for a review. */
  tested?: string
  /** The Markdown under the facts. */
  body: string
}

const sources = import.meta.glob<string>("../../guides/*.md", { query: "?raw", import: "default", eager: true })

const REQUIRED = ["title", "description", "kind", "date", "checked"] as const

function parse(path: string, source: string): Guide {
  const slug = path.replace(/^.*\//, "").replace(/\.md$/, "")
  const read = readFrontMatter(source)
  if (!read) throw new Error(`guides/${slug}.md has no facts at its top.`)
  const { facts, body } = read
  for (const key of REQUIRED) if (!facts[key]) throw new Error(`guides/${slug}.md does not say its ${key}.`)
  if (facts.kind === "Review" && !(facts.author && facts.tested)) throw new Error(`guides/${slug}.md is a review, so it says its author and how it was tested.`)
  return {
    slug,
    title: facts.title as string,
    description: facts.description as string,
    kind: facts.kind as string,
    date: facts.date as string,
    checked: facts.checked as string,
    ...(facts.tool ? { tool: facts.tool } : {}),
    ...(facts.author ? { author: authorFor(facts.author, `guides/${slug}.md`) } : {}),
    ...(facts.tested ? { tested: facts.tested } : {}),
    body,
  }
}

/** Every guide, the newest first. */
export const guides: Guide[] = Object.entries(sources)
  .map(([path, source]) => parse(path, source))
  .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title))

export const guideUrls = (slug: string) => ({ page: `/guides/${slug}/`, markdown: `/guides/${slug}.md` })

/** How many guides each page of the guides list shows. */
export const GUIDES_PER_PAGE = 20

/** How many pages the guides list has. */
export const guidePageCount = Math.max(1, Math.ceil(guides.length / GUIDES_PER_PAGE))

/** The address of one page of the guides list: the first is /guides/ itself. */
export const guidePageUrl = (page: number): string => (page <= 1 ? "/guides/" : `/guides/page/${page}/`)

/** The guides on one page of the list, the newest first. */
export const guidesOnPage = (page: number): Guide[] => guides.slice((page - 1) * GUIDES_PER_PAGE, page * GUIDES_PER_PAGE)

/** The guide as a Markdown file of its own: its title and description, then its text. */
export const guideMarkdown = (guide: Guide): string => {
  const facts = [
    guide.author ? `By ${guide.author.name}.` : "",
    `Last checked ${guide.checked}${guide.tool ? ` with ${guide.tool}` : ""}.`,
    guide.tested ? `Tested: ${guide.tested}.` : "",
  ]
  return `# ${guide.title}\n\n${guide.description}\n\n${facts.filter(Boolean).join(" ")}\n\n${guide.body}\n`
}

/** The guides an author wrote, the newest first. */
export const guidesBy = (slug: string): Guide[] => guides.filter((guide) => guide.author?.slug === slug)

/**
 * The questions under a guide's "FAQ" heading, each with its answer as plain text:
 * every `###` heading in that section is a question, and the text under it, up to
 * the next heading, is the answer.
 */
export function guideFaq(guide: Guide): { question: string; answer: string }[] {
  const section = /^## FAQ.*\n([\s\S]*?)(?=^## |(?![\s\S]))/m.exec(guide.body)?.[1] ?? ""
  const plain = (text: string) =>
    text
      .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
      .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
      .replace(/[*_`]/g, "")
      .replace(/\s+/g, " ")
      .trim()
  return [...section.matchAll(/^### (.+)\n([\s\S]*?)(?=^### |(?![\s\S]))/gm)]
    .map((match) => ({ question: plain(match[1] ?? ""), answer: plain(match[2] ?? "") }))
    .filter((item) => item.question && item.answer)
}

/** The guide's text as HTML, and its main headings for a list of contents. */
export function renderGuide(guide: Guide): { html: string; contents: { id: string; title: string }[] } {
  const contents: { id: string; title: string }[] = []
  const html = marked
    .parse(guide.body, { async: false })
    // A picture that stands alone in a paragraph becomes a figure; its title is the caption.
    .replace(/<p><img src="([^"]+)" alt="([^"]*)"(?: title="([^"]*)")?\s*\/?><\/p>/g, (_, src: string, alt: string, caption?: string) =>
      `<figure><a href="${src}"><img src="${src}" alt="${alt}" loading="lazy"></a>${caption ? `<figcaption>${caption}</figcaption>` : ""}</figure>`
    )
    // Each cell of a table carries its column's name, for the layouts that stack a row's cells.
    .replace(/<table>[\s\S]*?<\/table>/g, (table) => {
      const names = [...table.matchAll(/<th[^>]*>([\s\S]*?)<\/th>/g)].map((th) => (th[1] ?? "").replace(/<[^>]+>/g, "").trim())
      return table.replace(/<tr>([\s\S]*?)<\/tr>/g, (row: string) => {
        let column = 0
        return row.replace(/<td/g, () => `<td data-label="${(names[column++] ?? "").replace(/"/g, "&quot;")}"`)
      })
    })
    // A link to another site opens in a new tab, so the guide stays open.
    .replace(/<a href="(https?:\/\/(?!strictthemes\.com)[^"]+)"/g, '<a href="$1" target="_blank"')
    .replace(/<h2>(.*?)<\/h2>/g, (_, inner: string) => {
    const title = inner.replace(/<[^>]+>/g, "")
    const id = title
      .toLowerCase()
      .replace(/^\d+\.\s*/, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
    contents.push({ id, title: title.replace(/^\d+\.\s*/, "") })
    return `<h2 id="${id}">${inner}</h2>`
  })
  return { html, contents }
}

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]

/** `2026-11-13` as `13 November 2026`. */
export const longDate = (date: string): string => {
  const [year, month, day] = date.split("-").map(Number)
  return `${day} ${MONTHS[(month ?? 1) - 1]} ${year}`
}
