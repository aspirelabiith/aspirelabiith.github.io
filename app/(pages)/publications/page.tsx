import { createMetadata } from "@/lib/metadata";
import { PageHeader, SectionHeading } from "@/components/page-wrapper";
import { publications } from "@/data/publications";
import { patents } from "@/data/patents";
import { PublicationEntry } from "@/components/publication-entry";

export const metadata = createMetadata({
  title: "Publications & Patents",
  description:
    "Journal papers, conference papers and patents from ASPIRE Lab, IIT Hyderabad, in robotics, autonomous systems, learning and control.",
  socialDescription:
    "Journal papers, conference papers and patents in robotics, autonomous systems, learning and control.",
  keywords: [
    "robotics publications",
    "research papers",
    "robotics patents",
    "autonomous systems papers",
    "conference papers",
    "IEEE papers",
    "robotics research",
  ],
  path: "/publications",
  image: "publications",
});

export default function PublicationsPage() {
  return (
    <>
      <PageHeader title="Publications" />

      <ol className="space-y-6">
        {publications.map((pub) => (
          <li key={pub.id}>
            <PublicationEntry pub={pub} />
          </li>
        ))}
      </ol>

      <section className="mt-24 pt-16 border-t border-border">
        <SectionHeading id="patents">Patents</SectionHeading>
        <ul className="grid gap-6 md:grid-cols-2">
          {patents.map((patent) => (
            <li key={patent.appNo} className="entry-card">
              <p className="font-display text-xl leading-snug">
                {patent.title}
              </p>
              <p className="mt-2 text-[0.9375rem] leading-relaxed">
                {patent.inventors}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Application {patent.appNo},{" "}
                {patent.filedDate
                  ? `filed ${patent.filedDate}`
                  : `issued ${patent.issueDate}`}
              </p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
