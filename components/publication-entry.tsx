import Link from "next/link";
import { Logo } from "@/components/logo";
import { Publication } from "@/lib/types";
import { LAB_HEAD_NAMES, toBibtex } from "@/lib/publications";

/** The author list with the lab head's name set in bold. */
export function Authors({ authors }: { authors: string }) {
  const pattern = new RegExp(
    `(${LAB_HEAD_NAMES.map((n) => n.replace(/\./g, "\\.")).join("|")})`,
  );
  return (
    <>
      {authors.split(pattern).map((part, i) =>
        LAB_HEAD_NAMES.includes(part) ? (
          <strong key={i} className="font-medium text-foreground">
            {part}
          </strong>
        ) : (
          part
        ),
      )}
    </>
  );
}

function ExternalLink({ href, children }: { href: string; children: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-muted-foreground hover:text-foreground underline underline-offset-2 decoration-border hover:decoration-current"
    >
      {children}
    </a>
  );
}

/** The lab logo on a soft tint, standing in for a paper figure when none is available. */
export function FigurePlaceholder({
  className = "aspect-[4/3]",
}: {
  className?: string;
}) {
  return (
    <div
      className={`flex w-full items-center justify-center rounded-lg border border-primary/15 p-3 bg-gradient-to-br from-primary/10 via-primary/5 to-transparent dark:from-[#e3edf8] dark:via-[#eef3f9] dark:to-[#f6f8fb] ${className}`}
    >
      <div className="flex flex-col items-center gap-1.5 text-center">
        <Logo className="h-auto w-12 opacity-80" />
        <span className="font-display text-sm leading-tight text-[#1e3a5c]">
          ASPIRE Lab IITH
        </span>
      </div>
    </div>
  );
}

export function PublicationEntry({
  pub,
  headingLevel = "p",
}: {
  pub: Publication;
  headingLevel?: "p" | "h3";
}) {
  const Title = headingLevel;
  const links: [string, string | undefined][] = [
    ["Paper", pub.pdf],
    ["Project page", pub.project],
    ["Code", pub.code],
    ["Video", pub.video],
    ["DOI", pub.doi ? `https://doi.org/${pub.doi}` : undefined],
  ];

  return (
    <article
      id={pub.id}
      className="entry-card scroll-mt-24 sm:grid sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-10"
    >
      <div className="min-w-0">
        <Title className="font-display text-xl sm:text-[1.375rem] leading-snug">
          <Link
            href={`/publications/${pub.id}`}
            className="hover:text-primary transition-colors"
          >
            {pub.title}
          </Link>
        </Title>
        <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground">
          <Authors authors={pub.authors} />
        </p>
        <p className="mt-1 text-[0.9375rem] leading-relaxed text-muted-foreground italic">
          {pub.venue}
        </p>
        {pub.award && (
          <p className="mt-2 text-sm font-medium text-primary">{pub.award}</p>
        )}
        <div className="mt-2 flex flex-wrap items-baseline gap-x-4 gap-y-1 text-sm">
          {links
            .filter((l): l is [string, string] => Boolean(l[1]))
            .map(([label, href]) => (
              <ExternalLink key={label} href={href}>
                {label}
              </ExternalLink>
            ))}
          <details className="group">
            <summary className="cursor-pointer list-none text-muted-foreground hover:text-foreground underline underline-offset-2 decoration-border [&::-webkit-details-marker]:hidden">
              BibTeX
            </summary>
            <pre className="mt-2 max-w-[calc(100vw-2.5rem)] overflow-x-auto rounded-lg bg-muted p-3 text-xs leading-relaxed sm:max-w-2xl">
              {toBibtex(pub)}
            </pre>
          </details>
        </div>
      </div>
      <Link
        href={`/publications/${pub.id}`}
        tabIndex={-1}
        aria-hidden="true"
        className="hidden sm:order-first sm:block self-start"
      >
        {pub.figure ? (
          // eslint-disable-next-line @next/next/no-img-element -- static export serves the file as is
          <img
            src={pub.figure}
            alt=""
            loading="lazy"
            className="aspect-[4/3] w-full rounded-lg border border-border bg-white object-cover"
          />
        ) : (
          <FigurePlaceholder />
        )}
      </Link>
    </article>
  );
}
