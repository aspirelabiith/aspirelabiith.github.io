import { createMetadata } from "@/lib/metadata";
import { newsItems } from "@/data/news";
import { PageHeader } from "@/components/page-wrapper";
import { NewsList } from "@/components/news-list";

export const metadata = createMetadata({
  title: "News - ASPIRE Lab IIT Hyderabad",
  description:
    "Latest news, publications, awards, and opportunities from ASPIRE Lab at IIT Hyderabad.",
  keywords: ["ASPIRE Lab news", "robotics lab updates", "IIT Hyderabad news"],
  path: "/news",
});

export default function NewsPage() {
  const sortedItems = [...newsItems].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );

  return (
    <>
      <PageHeader title="News" />
      <NewsList items={sortedItems} />
    </>
  );
}
