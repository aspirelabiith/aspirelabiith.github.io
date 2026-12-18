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
  const text = item.title;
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
          className={`${compact ? "entry-card !p-5" : "entry-card"} ${
            item.closed ? "!bg-card/60" : ""
          }`}
        >
          <div className="flex items-center gap-2">
            <time dateTime={item.date} className="meta">
              {formatDate(item.date)}
            </time>
            {item.closed && (
              <span className="rounded-full bg-muted px-2 py-0.5 text-[0.6875rem] font-medium uppercase tracking-wide text-muted-foreground">
                Closed
              </span>
            )}
          </div>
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
