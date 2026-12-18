import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { publications } from "@/data/publications";
import { figureCredit } from "@/lib/publications";
import { SITE_NAME, socialImages } from "@/lib/metadata";
import { pubCardKey } from "@/lib/og-cards";
import {
  citationMeta,
  publicationJsonLd,
  publicationUrl,
  snippet,
} from "@/lib/seo";

export async function generateStaticParams() {
  return publications.map((pub) => ({
    ID: pub.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ ID: string }>;
}): Promise<Metadata> {
  const { ID } = await params;
  const publication = publications.find((pub) => pub.id === ID);

  if (!publication) {
    return {
      title: "Publication not found",
    };
  }

  const url = publicationUrl(publication);
  const images = socialImages(pubCardKey(publication.id));
  const summary =
    publication.abstract?.replace(/^Abstract[—–-]\s*/i, "") ||
    `${publication.title}, by ${publication.authors}. ${publication.venue}.`;
  const description = snippet(summary);
  // Link previews cut off at about 125 characters.
  const socialDescription = snippet(summary, 125);
  return {
    // Paper titles are already long; the site suffix would only be cut off.
    title: { absolute: publication.title },
    description,
    alternates: { canonical: url },
    openGraph: {
      title: publication.title,
      description: socialDescription,
      type: "article",
      url,
      siteName: SITE_NAME,
      locale: "en_IN",
      images: images.openGraph,
    },
    twitter: {
      card: "summary_large_image",
      title: publication.title,
      description: socialDescription,
      images: images.twitter,
    },
    other: citationMeta(publication),
  };
}

export default async function PublicationDetailPage({
  params,
}: {
  params: Promise<{ ID: string }>;
}) {
  const { ID } = await params;
  const publication = publications.find((pub) => pub.id === ID);

  if (!publication) {
    notFound();
  }

  const abstract = publication.abstract?.replace(/^Abstract[—–-]\s*/i, "");

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(publicationJsonLd(publication)).replace(
            /</g,
            "\\u003c",
          ),
        }}
      />
      <Link
        href="/publications"
        className="text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        Publications
      </Link>

      <header className="mt-6 mb-12 max-w-4xl">
        <h1 className="font-display text-3xl sm:text-[2.5rem] font-normal tracking-tight leading-[1.15]">
          {publication.title}
        </h1>
        <p className="mt-6 text-lg leading-relaxed">{publication.authors}</p>
        <p className="mt-1 text-muted-foreground leading-relaxed">
          {publication.venue}
        </p>
        {publication.doi && (
          <p className="mt-1 text-sm text-muted-foreground">
            doi:{publication.doi}
          </p>
        )}
        {publication.award && (
          <p className="mt-4 text-primary font-medium">{publication.award}</p>
        )}
      </header>

      <div
        className={
          publication.figure
            ? "grid gap-12 lg:grid-cols-[minmax(0,38rem)_minmax(0,1fr)] lg:gap-16"
            : undefined
        }
      >
        <div className="max-w-[38rem]">
          <section aria-labelledby="abstract">
            <h2 id="abstract" className="font-display text-xl italic mb-3">
              Abstract
            </h2>
            <p className="prose-reading">
              {abstract || "The abstract for this paper is not available yet."}
            </p>
          </section>

          {publication.doi && (
            <p className="mt-12 text-center">
              <a
                href={`https://doi.org/${publication.doi}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90 transition-opacity"
              >
                Read the paper
              </a>
            </p>
          )}
        </div>

        {publication.figure && (
          <figure className="order-first self-start lg:order-none lg:pt-10">
            {/* eslint-disable-next-line @next/next/no-img-element -- static export serves the file as is */}
            <img
              src={publication.figure}
              alt={`Figure from “${publication.title}”`}
              className="h-auto w-full rounded-lg border border-border bg-white"
            />
            <figcaption className="mt-2 text-center text-sm text-muted-foreground">
              Figure from the paper. {figureCredit(publication.doi)}.
            </figcaption>
          </figure>
        )}
      </div>
    </article>
  );
}
