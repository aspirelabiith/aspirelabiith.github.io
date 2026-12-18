import { createMetadata } from "@/lib/metadata";
import Link from "next/link";
import { ArrowUpRight, FileText } from "lucide-react";
import { PageHeader, SectionHeading } from "@/components/page-wrapper";
import { positions } from "@/data/positions";
import type { Position } from "@/lib/types";

export const metadata = createMetadata({
  title: "Open Positions",
  description:
    "Join ASPIRE Lab at IIT Hyderabad. Current openings for PhD students, postdocs and research assistants in robotics and autonomous systems.",
  socialDescription:
    "Openings for PhD students, postdocs and research assistants in robotics and autonomous systems at IIT Hyderabad.",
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
  image: "positions",
});

export default function PositionsPage() {
  const open = positions.filter((p) => p.status === "open");
  const closed = positions.filter((p) => p.status === "closed");

  return (
    <>
      <PageHeader title="Positions" />

      <section aria-labelledby="open-positions" className="mb-20 sm:mb-24">
        <SectionHeading id="open-positions">
          Open now{" "}
          <span className="text-muted-foreground">({open.length})</span>
        </SectionHeading>
        <ol className="grid gap-6 md:grid-cols-2">
          {open.map((position) => (
            <OpenPosition key={position.title} position={position} />
          ))}
        </ol>
      </section>

      {closed.length > 0 && (
        <section aria-labelledby="closed-positions">
          <SectionHeading id="closed-positions">Closed</SectionHeading>
          <ol className="grid gap-4 md:grid-cols-2">
            {closed.map((position) => (
              <li
                key={position.title}
                className="rounded-xl border border-dashed border-border p-5 sm:p-6"
              >
                <h3 className="font-display text-lg text-muted-foreground line-through decoration-muted-foreground/50">
                  {position.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {position.description}
                  {position.link && (
                    <>
                      {" "}
                      <a
                        href={position.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline decoration-border underline-offset-2 hover:text-foreground"
                      >
                        {position.linkText}
                      </a>
                      .
                    </>
                  )}
                </p>
              </li>
            ))}
          </ol>
        </section>
      )}
    </>
  );
}

function OpenPosition({ position }: { position: Position }) {
  const featured = Boolean(position.facts);
  const external = position.apply?.href.startsWith("http");
  return (
    <li
      className={
        featured
          ? "entry-card md:col-span-2 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-12"
          : "entry-card flex flex-col"
      }
    >
      {position.image && (
        // eslint-disable-next-line @next/next/no-img-element -- static export serves the file as is
        <img
          src={position.image}
          alt=""
          loading="lazy"
          className="mb-5 aspect-[16/9] w-full rounded-lg object-cover"
        />
      )}
      <div className="flex flex-1 flex-col">
        <h3 className="font-display text-2xl sm:text-[1.75rem] tracking-tight leading-snug">
          {position.title}
        </h3>
        <p className="mt-3 leading-relaxed text-foreground/80">
          {position.description}
          {position.link && (
            <>
              {" "}
              <a
                href={position.link}
                target="_blank"
                rel="noopener noreferrer"
                className="link"
              >
                {position.linkText}
              </a>
              .
            </>
          )}
        </p>

        {(position.apply || position.pdf) && (
          <div
            className={`flex flex-wrap items-center gap-3 ${featured ? "mt-6" : "mt-auto justify-end pt-6"}`}
          >
            {position.apply &&
              (external ? (
                <a
                  href={position.apply.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
                >
                  {position.apply.label}
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                </a>
              ) : (
                <Link
                  href={position.apply.href}
                  className="inline-flex items-center rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
                >
                  {position.apply.label}
                </Link>
              ))}
            {position.pdf && (
              <a
                href={position.pdf}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-border px-4 py-2.5 text-sm font-medium transition-colors hover:border-primary hover:text-primary"
              >
                <FileText aria-hidden="true" className="h-4 w-4" />
                Full advertisement (PDF)
              </a>
            )}
          </div>
        )}
      </div>
      {position.facts && (
        <dl className="mt-6 grid gap-x-8 gap-y-4 self-start rounded-lg bg-muted/60 p-5 sm:grid-cols-2 lg:mt-0">
          {position.facts.map(([label, value]) => (
            <div key={label}>
              <dt className="meta">{label}</dt>
              <dd className="mt-0.5 leading-snug">{value}</dd>
            </div>
          ))}
        </dl>
      )}
    </li>
  );
}
