import { publications } from "@/data/publications";
import { yearOf } from "./publications";

export type OgCard = {
  eyebrow: string;
  title: string;
  subtitle?: string;
  /**
   * Draw the title as these lines in regular weight, with the first letter
   * of each capitalised word in the accent colour (the ASPIRE acronym).
   */
  acronymLines?: string[];
  /** Path under public/ of a figure shown beside the text. */
  figure?: string;
  /** Alt text for the image in og:image:alt and twitter:image:alt. */
  alt: string;
};

/** Social card for each page, keyed by the file name it is served at. */
export const PAGE_CARDS = {
  home: {
    eyebrow: "IIT Hyderabad",
    title:
      "Autonomous Systems, Perception, Intelligence, Robotics, and Exploration",
    acronymLines: [
      "Autonomous Systems,",
      "Perception,",
      "Intelligence,",
      "Robotics, and",
      "Exploration",
    ],
    alt: "ASPIRE Lab, robotics research at IIT Hyderabad",
  },
  people: {
    eyebrow: "People",
    title: "Research Team",
    subtitle: "Faculty, PhD, Masters and undergraduate researchers",
    alt: "The ASPIRE Lab research team",
  },
  publications: {
    eyebrow: "Research",
    title: "Publications & Patents",
    subtitle: "Papers and patents in robotics, learning and control",
    alt: "ASPIRE Lab publications and patents",
  },
  projects: {
    eyebrow: "Research",
    title: "Research Projects",
    subtitle: "Current and completed funded projects",
    alt: "ASPIRE Lab research projects",
  },
  positions: {
    eyebrow: "Join us",
    title: "Open Positions",
    subtitle: "PhD, postdoc and research assistant openings",
    alt: "Open positions at ASPIRE Lab",
  },
  news: {
    eyebrow: "Updates",
    title: "News",
    subtitle: "Publications, awards and opportunities",
    alt: "ASPIRE Lab news",
  },
  visit: {
    eyebrow: "Visit",
    title: "Find ASPIRE Lab",
    subtitle: "C-205, MAE Block, IIT Hyderabad, Kandi, Sangareddy",
    alt: "How to find ASPIRE Lab at IIT Hyderabad",
  },
} satisfies Record<string, OgCard>;

export type PageCard = keyof typeof PAGE_CARDS;

const PUB_PREFIX = "pub-";

export const pubCardKey = (id: string) => `${PUB_PREFIX}${id}`;

/** Every card key, one PNG each. */
export function allCardKeys(): string[] {
  return [
    ...Object.keys(PAGE_CARDS),
    ...publications.map((p) => pubCardKey(p.id)),
  ];
}

export function cardFor(key: string): OgCard | undefined {
  if (key in PAGE_CARDS) return PAGE_CARDS[key as PageCard];
  if (!key.startsWith(PUB_PREFIX)) return undefined;
  const pub = publications.find((p) => p.id === key.slice(PUB_PREFIX.length));
  if (!pub) return undefined;
  return {
    eyebrow: `Publication · ${yearOf(pub)}`,
    title: pub.title,
    subtitle: pub.venue,
    figure: pub.figure,
    alt: `${pub.title}, ${pub.venue}`,
  };
}

/** Path of a card's PNG, for metadata. */
export const ogImagePath = (key: string) => `/og/${key}.png`;
