/**
 * The facts at the top of a Markdown file, between two `---` lines, one `key: value`
 * a line, and the text under them. Quotes around a value are dropped.
 */
export function readFrontMatter(
  source: string
): { facts: Record<string, string>; body: string } | null {
  const match = /^---\n([\s\S]*?)\n---\n/.exec(source)
  if (!match) return null
  const facts: Record<string, string> = {}
  for (const line of (match[1] ?? "").split("\n")) {
    const at = line.indexOf(":")
    if (at === -1) continue
    facts[line.slice(0, at).trim()] = line
      .slice(at + 1)
      .trim()
      .replace(/^"(.*)"$/, "$1")
  }
  return { facts, body: source.slice(match[0].length).trim() }
}
