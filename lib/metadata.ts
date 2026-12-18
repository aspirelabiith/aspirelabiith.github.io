import { Metadata } from "next";
import { SITE_CONFIG } from "./constants";
import { cardFor, ogImagePath } from "./og-cards";

/** og:image and twitter:image entries for a social card. */
export function socialImages(key: string) {
  const image = {
    url: ogImagePath(key),
    width: 1200,
    height: 630,
    type: "image/png",
    alt: cardFor(key)?.alt ?? SITE_CONFIG.name,
  };
  return { openGraph: [image], twitter: [image] };
}

/** og:site_name, shown above the title in Discord and other previews. */
export const SITE_NAME = `${SITE_CONFIG.name} - ${SITE_CONFIG.institution}`;

export function createMetadata({
  title,
  description,
  keywords = [],
  type = "website",
  path = "",
  image = "home",
  socialDescription,
}: {
  title: string;
  /** For search results: up to about 155 characters. */
  description: string;
  /** For link previews, which cut off at about 125 characters. */
  socialDescription?: string;
  keywords?: string[];
  type?: "website" | "article";
  path?: string;
  /** Key of the social card in lib/og-cards.ts. */
  image?: string;
}): Metadata {
  const images = socialImages(image);
  const baseKeywords = [
    "robotics research",
    "autonomous systems",
    "IIT Hyderabad",
    "IITH",
    "Indian Institute of Technology Hyderabad",
    "artificial intelligence",
    "machine learning",
    "robotics lab",
    "research laboratory India",
  ];

  const url =
    path && path !== "/"
      ? `${SITE_CONFIG.baseUrl}${path}`
      : SITE_CONFIG.baseUrl;
  // The <title> gets the brand from the root layout's template; social cards
  // have no template, so they carry it themselves.
  const socialTitle = title.includes(SITE_CONFIG.name)
    ? title
    : `${title} | ${SITE_CONFIG.name}, ${SITE_CONFIG.institution}`;

  return {
    title,
    description,
    keywords: [...baseKeywords, ...keywords],
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: socialTitle,
      description: socialDescription ?? description,
      type,
      url,
      siteName: SITE_NAME,
      locale: "en_IN",
      images: images.openGraph,
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description: socialDescription ?? description,
      images: images.twitter,
    },
  };
}

export const ROOT_METADATA: Metadata = {
  metadataBase: new URL(SITE_CONFIG.baseUrl),
  title: {
    default: `${SITE_CONFIG.name} - Robotics Research Lab at ${SITE_CONFIG.institution}`,
    template: `%s | ${SITE_CONFIG.name} - ${SITE_CONFIG.institution}`,
  },
  description: `${SITE_CONFIG.fullName} (${SITE_CONFIG.name}) at Indian Institute of Technology Hyderabad (IIT Hyderabad). Leading research in autonomous robotic systems, deep reinforcement learning, computer vision, UAVs, humanoid robots, and intelligent control systems.`,
  keywords: [
    "robotics research",
    "autonomous systems",
    "IIT Hyderabad",
    "IITH",
    "Indian Institute of Technology Hyderabad",
    "artificial intelligence",
    "machine learning",
    "deep reinforcement learning",
    "computer vision",
    "control systems",
    "robotics lab India",
    "autonomous robots",
    "UAV research",
    "humanoid robotics",
    "quadruped robots",
    "research laboratory",
    "MAE IIT Hyderabad",
    "mechanical engineering research",
  ],
  authors: [
    {
      name: `${SITE_CONFIG.name}`,
      url: SITE_CONFIG.baseUrl,
    },
    {
      name: `R Prasanth Kumar, ${SITE_CONFIG.institution}`,
      url: "https://www.iith.ac.in/~rpkumar",
    },
  ],
  creator: `${SITE_CONFIG.name}, ${SITE_CONFIG.institution}`,
  publisher: SITE_CONFIG.institution,
  alternates: {
    canonical: SITE_CONFIG.baseUrl,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_CONFIG.baseUrl,
    siteName: `${SITE_CONFIG.name} - ${SITE_CONFIG.institution}`,
    title: `${SITE_CONFIG.name} - Robotics Research Lab at ${SITE_CONFIG.institution}`,
    description: `${SITE_CONFIG.fullName} at IIT Hyderabad. Leading research in autonomous robots, AI, and intelligent systems.`,
    images: socialImages("home").openGraph,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.name} - ${SITE_CONFIG.institution}`,
    description: `${SITE_CONFIG.fullName} at IIT Hyderabad`,
    images: socialImages("home").twitter,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};
