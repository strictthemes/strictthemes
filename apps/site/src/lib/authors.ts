import { marked } from "marked"

import { readFrontMatter } from "@/lib/front-matter"

/** One person who writes guides: a Markdown file in `apps/site/authors`, named by their slug. */
export interface Author {
  slug: string
  name: string
  /** What they do, in a few words, for the byline and their page. */
  role?: string
  /** Their profiles elsewhere (GitHub, LinkedIn, X and so on), as full addresses. */
  links: string[]
  /** Who they are and what they build, as Markdown. May be empty. */
  bio: string
}

const sources = import.meta.glob<string>("../../authors/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
})

function parse(path: string, source: string): Author {
  const slug = path.replace(/^.*\//, "").replace(/\.md$/, "")
  const read = readFrontMatter(source)
  if (!read) throw new Error(`authors/${slug}.md has no facts at its top.`)
  const { facts, body } = read
  if (!facts.name) throw new Error(`authors/${slug}.md does not say its name.`)
  const links = (facts.links ?? "")
    .split(",")
    .map((link) => link.trim())
    .filter(Boolean)
  for (const link of links)
    if (!/^https:\/\//.test(link))
      throw new Error(
        `authors/${slug}.md: ${link} is not a full https address.`
      )
  return {
    slug,
    name: facts.name,
    ...(facts.role ? { role: facts.role } : {}),
    links,
    bio: body,
  }
}

/** Every author, by name. */
export const authors: Author[] = Object.entries(sources)
  .filter(([path]) => !path.endsWith("/README.md"))
  .map(([path, source]) => parse(path, source))
  .sort((a, b) => a.name.localeCompare(b.name))

export const authorUrl = (slug: string) => `/authors/${slug}/`

/** The author with this slug, or an error naming the file that asked for them. */
export function authorFor(slug: string, askedBy: string): Author {
  const author = authors.find((item) => item.slug === slug)
  if (!author)
    throw new Error(
      `${askedBy} names author "${slug}", but there is no authors/${slug}.md.`
    )
  return author
}

export const authorBio = (author: Author): string =>
  author.bio ? marked.parse(author.bio, { async: false }) : ""
