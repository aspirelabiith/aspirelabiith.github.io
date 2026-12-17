import { Mail } from "lucide-react";
import { createMetadata } from "@/lib/metadata";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import { PageHeader, SectionHeading } from "@/components/page-wrapper";
import { MemberLinks } from "@/lib/types";

import {
  faculty,
  postdocs,
  phdStudents,
  mastersStudents,
  undergradStudents,
  alumni,
} from "@/data/people";

export const metadata = createMetadata({
  title: "Research Team - ASPIRE Lab IIT Hyderabad",
  description:
    "Meet the ASPIRE Lab research team at IIT Hyderabad. Our team includes faculty members, PhD students, Masters students, and undergraduate researchers working on autonomous robotics, AI, and machine learning.",
  keywords: [
    "robotics research team",
    "IIT Hyderabad faculty",
    "robotics PhD students",
    "autonomous systems researchers",
    "robotics laboratory",
  ],
  path: "/people",
});

function getInitials(name: string) {
  return name
    .split(" ")
    .filter((n) => n.length > 1)
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

function Portrait({ image, name }: { image?: StaticImageData; name: string }) {
  return (
    <div className="aspect-[4/5] w-full overflow-hidden bg-muted">
      {image ? (
        <Image
          src={image}
          alt={name}
          sizes="(min-width: 1024px) 200px, (min-width: 640px) 30vw, 45vw"
          className="h-full w-full object-cover"
        />
      ) : (
        <div
          aria-hidden
          className="flex h-full w-full items-center justify-center font-serif text-5xl text-muted-foreground/70"
        >
          {getInitials(name)}
        </div>
      )}
    </div>
  );
}

const LINK_LABELS: [keyof MemberLinks, string][] = [
  ["web", "Website"],
  ["scholar", "Scholar"],
  ["github", "GitHub"],
  ["linkedin", "LinkedIn"],
];

function LinkRow({
  links,
  className = "",
}: {
  links: [string, string | undefined][];
  className?: string;
}) {
  const present = links.filter((l): l is [string, string] => Boolean(l[1]));
  if (present.length === 0) return null;
  return (
    <p className={`flex flex-wrap gap-x-4 gap-y-1 ${className}`}>
      {present.map(([label, href]) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="link"
        >
          {label}
        </a>
      ))}
    </p>
  );
}

function Member({
  name,
  image,
  details,
  topic,
  now,
  links,
}: {
  name: string;
  image?: StaticImageData;
  details: (string | undefined)[];
  topic?: string;
  now?: string;
  links?: MemberLinks;
}) {
  return (
    <li className="flex flex-col overflow-hidden rounded-xl border border-border bg-card">
      <Portrait image={image} name={name} />
      <div className="flex flex-1 flex-col items-center px-3 pt-3.5 pb-4 text-center">
        <p className="font-serif text-[1.0625rem] font-semibold leading-snug">
          {name}
        </p>
        <div className="mt-1.5 space-y-0.5">
          {details.filter(Boolean).map((line) => (
            <p key={line} className="meta leading-snug">
              {line}
            </p>
          ))}
        </div>
        {topic && <p className="mt-2 text-sm leading-relaxed">{topic}</p>}
        {now && <p className="mt-2 text-sm leading-relaxed">Now {now}</p>}
        {links && (
          <LinkRow
            className="mt-2 justify-center text-sm"
            links={LINK_LABELS.map(([key, label]) => [label, links[key]])}
          />
        )}
      </div>
    </li>
  );
}

function MemberGrid({ children }: { children: React.ReactNode }) {
  return (
    <ul className="mx-auto grid max-w-xs grid-cols-1 gap-5 sm:max-w-none sm:grid-cols-3 lg:grid-cols-4">
      {children}
    </ul>
  );
}

export default function PeoplePage() {
  return (
    <div className="text-center sm:text-left">
      <PageHeader title="People" />

      <section className="mb-20 sm:mb-24">
        <SectionHeading>Faculty</SectionHeading>
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-16">
          <div>
            {faculty.map((person) => (
              <div
                key={person.name}
                className="grid gap-8 sm:grid-cols-[13rem_minmax(0,1fr)] sm:gap-12"
              >
                <div className="mx-auto w-full max-w-52 overflow-hidden rounded-xl sm:mx-0">
                  <Portrait image={person.image} name={person.name} />
                </div>
                <div>
                  <p className="font-serif text-3xl tracking-tight">
                    {person.name}
                  </p>
                  <p className="mt-1 text-muted-foreground">{person.role}</p>
                  <ul className="mt-5 space-y-1">
                    {person.positions.map((position) => (
                      <li key={position} className="leading-relaxed">
                        {position}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-6 flex items-center justify-center gap-2 text-[0.9375rem] sm:justify-start">
                    <Mail
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-muted-foreground"
                    />
                    <span className="sr-only">Email: </span>
                    {/* Reversed in the source and flipped back by CSS, to deter scrapers. */}
                    <span
                      className="break-all"
                      style={{ unicodeBidi: "bidi-override", direction: "rtl" }}
                    >
                      {person.email}
                    </span>
                  </p>
                  <LinkRow
                    className="mt-2 justify-center text-[0.9375rem] sm:justify-start"
                    links={[
                      ["Website", person.web],
                      ["Google Scholar", person.scholar],
                      ["ORCID", person.orcid],
                      ["GitHub", person.github],
                      ["CV", person.cv],
                    ]}
                  />
                </div>
              </div>
            ))}
          </div>
          <aside className="self-start max-w-2xl rounded-xl border border-border bg-card p-6">
            <h3 className="font-serif text-xl">Prospective students</h3>
            <p className="mt-2 leading-relaxed text-muted-foreground">
              PhD scholars are admitted through the{" "}
              <a
                href="https://ai.iith.ac.in"
                target="_blank"
                rel="noopener noreferrer"
                className="link"
              >
                Department of Artificial Intelligence
              </a>{" "}
              admission process, so please apply there rather than by email.
              Internships and project positions are listed on our{" "}
              <Link href="/positions" className="link">
                positions page
              </Link>
              .
            </p>
          </aside>
        </div>
      </section>

      {postdocs.length > 0 && (
        <section className="mb-20 sm:mb-24">
          <SectionHeading>Postdoctoral researchers</SectionHeading>
          <MemberGrid>
            {postdocs.map((s) => (
              <Member
                key={s.name}
                name={s.name}
                image={s.image}
                topic={s.topic}
                links={s.links}
                details={[]}
              />
            ))}
          </MemberGrid>
        </section>
      )}

      <section className="mb-20 sm:mb-24">
        <SectionHeading>PhD students</SectionHeading>
        <MemberGrid>
          {phdStudents.map((s) => (
            <Member
              key={s.name}
              name={s.name}
              image={s.image}
              topic={s.topic}
              links={s.links}
              details={[]}
            />
          ))}
        </MemberGrid>
      </section>

      <section className="mb-20 sm:mb-24">
        <SectionHeading>Master&rsquo;s students</SectionHeading>
        <MemberGrid>
          {mastersStudents.map((s) => (
            <Member
              key={s.name}
              name={s.name}
              image={s.image}
              topic={s.topic}
              links={s.links}
              details={[
                `${s.mtechResearch ? "MTech Research" : "MTech"}, ${s.program}`,
                s.joined ? `Joined ${s.joined}` : undefined,
              ]}
            />
          ))}
        </MemberGrid>
      </section>

      {undergradStudents.length > 0 && (
        <section className="mb-20 sm:mb-24">
          <SectionHeading>Undergraduate students</SectionHeading>
          <MemberGrid>
            {undergradStudents.map((s) => (
              <Member
                key={s.name}
                name={s.name}
                image={s.image}
                topic={s.topic}
                links={s.links}
                details={[`BTech, ${s.program}`]}
              />
            ))}
          </MemberGrid>
        </section>
      )}

      {alumni.length > 0 && (
        <details className="group border-t border-border pt-10">
          <summary className="flex cursor-pointer list-none items-baseline justify-between gap-4 font-serif text-2xl sm:text-[1.75rem] tracking-tight [&::-webkit-details-marker]:hidden">
            Past members
            <span className="font-sans text-sm text-muted-foreground group-open:hidden">
              Show {alumni.length}
            </span>
            <span className="font-sans text-sm text-muted-foreground hidden group-open:inline">
              Hide
            </span>
          </summary>
          <div className="pt-10">
            <MemberGrid>
              {alumni.map((a) => (
                <Member
                  key={a.name}
                  name={a.name}
                  image={a.image}
                  now={a.now}
                  links={a.links}
                  details={[
                    a.program ? `${a.degree}, ${a.program}` : a.degree,
                    a.graduationYear
                      ? `Graduated ${a.graduationYear}`
                      : undefined,
                  ]}
                />
              ))}
            </MemberGrid>
          </div>
        </details>
      )}
    </div>
  );
}
