import { MetadataRoute } from "next";
import { publications } from "@/data/publications";
import { newsItems } from "@/data/news";
import { SITE_CONFIG } from "@/lib/constants";
import { publicationUrl } from "@/lib/seo";

export const dynamic = "force-static";

/* Google ignores changefreq and priority, and distrusts a lastmod that
   changes on every build, so only real content dates are given. */
export default function sitemap(): MetadataRoute.Sitemap {
  const latestNews = newsItems
    .map((item) => new Date(item.date))
    .filter((d) => !Number.isNaN(d.getTime()))
    .sort((a, b) => b.getTime() - a.getTime())[0];

  const pages = [
    "",
    "/people",
    "/publications",
    "/projects",
    "/positions",
    "/news",
    "/visit",
  ].map((path) => ({
    url: `${SITE_CONFIG.baseUrl}${path}`,
    ...(latestNews && (path === "" || path === "/news")
      ? { lastModified: latestNews }
      : {}),
  }));

  return [
    ...pages,
    ...publications.map((pub) => ({ url: publicationUrl(pub) })),
  ];
}
