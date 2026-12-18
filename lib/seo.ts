import { Publication } from "./types";
import { SITE_CONFIG } from "./constants";
import { yearOf } from "./publications";

/** Text cut at a word boundary to fit a search-result snippet. */
export function snippet(text: string, max = 160): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
}

/** "A, B, and C" -> ["A", "B", "C"]. */
export function splitAuthors(authors: string): string[] {
  return authors
    .split(/,\s*(?:and\s+)?|\s+and\s+/)
    .map((a) => a.trim())
    .filter(Boolean);
}

/** True when the venue names a conference, workshop or symposium. */
export function isConference(venue: string): boolean {
  return /conference|symposium|workshop|congress/i.test(venue);
}

export function publicationUrl(pub: Publication): string {
  return `${SITE_CONFIG.baseUrl}/publications/${pub.id}`;
}

/**
 * Highwire Press tags, read by Google Scholar to index the paper.
 * Repeated keys (one per author) are passed as arrays.
 */
export function citationMeta(
  pub: Publication,
): Record<string, string | string[]> {
  const meta: Record<string, string | string[]> = {
    citation_title: pub.title,
    citation_author: splitAuthors(pub.authors),
    citation_publication_date: yearOf(pub),
    [isConference(pub.venue)
      ? "citation_conference_title"
      : "citation_journal_title"]: pub.venue,
  };
  if (pub.doi) meta.citation_doi = pub.doi;
  if (pub.pdf) meta.citation_pdf_url = pub.pdf;
  return meta;
}

/** schema.org ScholarlyArticle and its breadcrumb trail on this site. */
export function publicationJsonLd(pub: Publication) {
  const url = publicationUrl(pub);
  return [
    {
      "@context": "https://schema.org",
      "@type": "ScholarlyArticle",
      "@id": `${url}#article`,
      url,
      headline: snippet(pub.title, 110),
      name: pub.title,
      author: splitAuthors(pub.authors).map((name) => ({
        "@type": "Person",
        name,
      })),
      datePublished: yearOf(pub) || undefined,
      isPartOf: { "@type": "PublicationIssue", name: pub.venue },
      abstract: pub.abstract || undefined,
      image: pub.figure ? `${SITE_CONFIG.baseUrl}${pub.figure}` : undefined,
      sameAs: pub.doi ? `https://doi.org/${pub.doi}` : undefined,
      publisher: { "@id": `${SITE_CONFIG.baseUrl}#organization` },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: SITE_CONFIG.baseUrl,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Publications",
          item: `${SITE_CONFIG.baseUrl}/publications`,
        },
        { "@type": "ListItem", position: 3, name: pub.title, item: url },
      ],
    },
  ];
}
