import { createMetadata } from "@/lib/metadata";
import { PageHeader } from "@/components/page-wrapper";
import { positions } from "@/data/positions";

export const metadata = createMetadata({
  title: "Open Positions - ASPIRE Lab IIT Hyderabad",
  description:
    "Join ASPIRE Lab at IIT Hyderabad. We are recruiting PhD students, postdoctoral researchers, and research assistants for cutting-edge robotics and autonomous systems research. Explore current openings and application details.",
  keywords: [
    "robotics PhD positions",
    "IIT Hyderabad jobs",
    "robotics research positions",
    "PhD openings",
    "postdoc positions",
    "research assistant jobs",
    "autonomous systems careers",
    "robotics laboratory jobs",
  ],
  path: "/positions",
});

export default function PositionsPage() {
  const sorted = [...positions].sort(
    (a, b) => Number(a.status === "closed") - Number(b.status === "closed"),
  );

  return (
    <>
      <PageHeader title="Positions" />

      <ol className="space-y-6">
        {sorted.map((position) => {
          const closed = position.status === "closed";
          return (
            <li key={position.title} className="entry-card space-y-1">
              <p
                className={`meta inline-flex items-center gap-1.5 ${
                  closed ? "" : "!text-primary"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`h-1.5 w-1.5 rounded-full ${
                    closed ? "bg-muted-foreground/50" : "bg-primary"
                  }`}
                />
                {closed ? "Closed" : "Open"}
              </p>
              <div className="min-w-0">
                <h2
                  className={`font-serif text-2xl sm:text-[1.75rem] tracking-tight leading-snug ${
                    closed ? "text-muted-foreground" : ""
                  }`}
                >
                  {position.title}
                </h2>
                <p
                  className={`mt-3 leading-relaxed ${
                    closed ? "text-muted-foreground" : "text-foreground/80"
                  }`}
                >
                  {position.description}
                  {position.link && (
                    <>
                      {" "}
                      <a
                        href={position.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={
                          closed
                            ? "underline underline-offset-2 decoration-border hover:text-foreground"
                            : "link"
                        }
                      >
                        {position.linkText}
                      </a>
                      .
                    </>
                  )}
                </p>
                {position.pdf && (
                  <p className="mt-4">
                    <a
                      href={position.pdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link"
                    >
                      Full advertisement (PDF)
                    </a>
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </>
  );
}
