// Structured data (JSON-LD) for search engines and AI answer engines. Each
// page says what it is in schema.org terms, using only facts the page shows:
// no ratings, no reviews, no made-up dates.
import { REPO_URL } from "@/lib/brand"
import { SITE_URL, type ThemeView } from "@/lib/themes"

const abs = (path: string) => new URL(path, SITE_URL).href

/** The project behind the site, as the guides already name it. */
export const organization = {
  "@type": "Organization",
  "@id": abs("/#organization"),
  name: "Strict",
  url: abs("/"),
  logo: abs("/icon-512.png"),
  description:
    "Free themes for AI-built UI. Each theme is one DESIGN.md file a coding agent reads and Strict Check verifies.",
  sameAs: [REPO_URL],
}

/** A theme: free to install, MIT licensed, published by Strict. */
export function themeProduct(theme: ThemeView) {
  const url = abs(`/themes/${theme.slug}/`)
  return {
    "@type": "Product",
    "@id": `${url}#product`,
    name: `${theme.name} theme`,
    description: theme.description,
    url,
    category: "UI theme",
    brand: { "@type": "Brand", name: "Strict" },
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      url,
    },
  }
}

/** A script body: the data with `<` escaped, so it can't close the script tag. */
export function jsonLd(data: Record<string, unknown>): string {
  return JSON.stringify({ "@context": "https://schema.org", ...data }).replace(
    /</g,
    "\\u003c"
  )
}

export { abs as absoluteUrl }
