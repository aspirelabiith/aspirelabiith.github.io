import { StaticImageData } from "next/dist/shared/lib/image-external";

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  description: string;
  link?: string;
  closed?: boolean;
}

export type Patent = {
  title: string;
  inventors: string;
  appNo: string;
  filedDate?: string;
  issueDate?: string;
};

export type Faculty = {
  name: string;
  role: string;
  positions: string[];
  email: string;
  web: string;
  image: StaticImageData;
  /** Optional profile links, shown in the faculty link row when set. */
  scholar?: string;
  orcid?: string;
  github?: string;
  cv?: string;
};

/** Optional personal links for a lab member. */
export type MemberLinks = {
  web?: string;
  scholar?: string;
  github?: string;
  linkedin?: string;
};

export type Student = {
  name: string;
  program?: string;
  image?: StaticImageData;
  joined?: string;
  /** One-line research topic. */
  topic?: string;
  links?: MemberLinks;
  /** An MTech student on the research track, listed with the other MTech students. */
  mtechResearch?: boolean;
};

export type Alumnus = {
  name: string;
  degree: string;
  program?: string;
  graduationYear?: number;
  image?: StaticImageData;
  /** Where the alumnus is now, e.g. "PhD student, ETH Zurich". */
  now?: string;
  links?: MemberLinks;
};

export type Position = {
  title: string;
  status: "open" | "closed";
  description: string;
  link?: string;
  linkText?: string;
  pdf?: string;
  /** Key terms shown as a label/value list, e.g. ["Stipend", "₹20,000/month"]. */
  facts?: [string, string][];
  /** Primary call to action, shown as a button. */
  apply?: { label: string; href: string };
  /** Decorative card image, cropped to a fixed frame. */
  image?: string;
};

export type Project = {
  title: string;
  pi: string;
  duration: string;
  agency?: string;
  coPi?: string;
  investigator?: string;
};

export type Publication = {
  id: string;
  authors: string;
  title: string;
  venue: string;
  abstract: string;
  doi: string;
  award?: string;
  /** Optional links, shown in the publication's link row when set. */
  pdf?: string;
  project?: string;
  code?: string;
  video?: string;
  /** Path under public/ of a representative figure from the paper. */
  figure?: string;
};
