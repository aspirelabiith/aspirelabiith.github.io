import { Publication } from "./types";

export function yearOf(pub: Publication): string {
  return pub.id.match(/(\d{4})$/)?.[1] ?? "";
}

/** Names of the lab head as they appear in author lists, bolded on display. */
export const LAB_HEAD_NAMES = ["R. Prasanth Kumar", "R Prasanth Kumar"];

function bibKey(pub: Publication) {
  const firstAuthor = pub.authors.split(/,| and /)[0].trim();
  const surname = firstAuthor.split(" ").pop() ?? "paper";
  const word = pub.title.match(/[A-Za-z]{4,}/)?.[0] ?? "paper";
  return `${surname}${yearOf(pub)}${word}`
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}

/** A BibTeX entry built from the publication record. */
export function toBibtex(pub: Publication): string {
  const authors = pub.authors
    .replace(/,\s*and\s+/g, ", ")
    .split(/,\s*|\s+and\s+/)
    .map((a) => a.trim())
    .filter(Boolean)
    .join(" and ");
  const fields: [string, string | undefined][] = [
    ["title", `{${pub.title}}`],
    ["author", authors],
    ["booktitle", pub.venue],
    ["year", yearOf(pub)],
    ["doi", pub.doi || undefined],
  ];
  const body = fields
    .filter(([, v]) => v)
    .map(([k, v]) => `  ${k} = {${v}}`)
    .join(",\n");
  return `@inproceedings{${bibKey(pub)},\n${body}\n}`;
}

const FIGURE_PUBLISHERS: [string, string][] = [
  ["10.1109/", "© IEEE"],
  ["10.1177/", "© SAGE Publications"],
  ["10.1007/", "© Springer Nature"],
  ["10.21595/", "Extrica, CC BY 4.0"],
  ["10.1017/", "© Cambridge University Press"],
  ["10.1016/", "© Elsevier"],
];

/** The copyright line for a figure reproduced from a paper, by DOI prefix. */
export function figureCredit(doi: string): string {
  return (
    FIGURE_PUBLISHERS.find(([prefix]) => doi.startsWith(prefix))?.[1] ??
    "© the publisher"
  );
}
