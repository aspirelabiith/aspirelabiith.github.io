import Link from "next/link";
import { NewsItem } from "@/lib/types";

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function Title({ item }: { item: NewsItem }) {
  const text = item.closed ? <s>{item.title}</s> : item.title;
  if (!item.link) return text;
  const external = item.link.startsWith("http");
  return (
    <Link
      href={item.link}
      className="hover:text-primary transition-colors"
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {text}
    </Link>
  );
}

/**
 * Dated news entries. `compact` stacks the date above each entry for narrow
 * columns; otherwise the date sits in a left margin.
 */
export function NewsList({
  items,
  compact = false,
}: {
  items: NewsItem[];
  compact?: boolean;
}) {
  return (
    <ol className={compact ? "space-y-4" : "space-y-6"}>
      {items.map((item) => (
        <li
          key={item.id}
          className={compact ? "entry-card !p-5" : "entry-card"}
        >
          <time dateTime={item.date} className="meta block">
            {formatDate(item.date)}
            {item.closed && <span className="sr-only"> (closed)</span>}
          </time>
          <div className="mt-1">
            <h3
              className={`font-display leading-snug ${
                compact ? "text-xl" : "text-2xl"
              } ${item.closed ? "text-muted-foreground" : ""}`}
            >
              <Title item={item} />
            </h3>
            <p
              className={`rich mt-2 leading-relaxed text-foreground/75 ${
                compact ? "text-[0.9375rem]" : ""
              }`}
              dangerouslySetInnerHTML={{ __html: item.description }}
            />
          </div>
        </li>
      ))}
    </ol>
  );
}
