import Link from "next/link";
import Image from "next/image";
import CBlockImage from "@/public/cblock_outside.webp";
import { MapPin } from "lucide-react";
import { createMetadata } from "@/lib/metadata";
import { SectionHeading } from "@/components/page-wrapper";
import { LinkRow, ObfuscatedEmail } from "@/components/contact";
import { faculty } from "@/data/people";
import { SITE_CONFIG } from "@/lib/constants";

export const metadata = createMetadata({
  title: "Visit",
  description:
    "How to find and contact ASPIRE Lab: C-205, MAE Block, Department of Artificial Intelligence, IIT Hyderabad, Kandi, Sangareddy, Telangana.",
  socialDescription:
    "Find ASPIRE Lab at C-205, MAE Block, IIT Hyderabad, Kandi, Sangareddy, Telangana.",
  keywords: ["visit", "contact", "location", "address", "IITH campus"],
  path: "/visit",
  image: "visit",
});

const ADDRESS_LINES = Object.values(SITE_CONFIG.address);

const MAP_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  "MAE Block, IIT Hyderabad, Kandi, Sangareddy, Telangana 502284",
)}`;

/* Frosted panel laid over the photo: translucent card colour, blurred backdrop. */
const GLASS =
  "rounded-xl border border-white/50 bg-card/70 shadow-[0_8px_32px_rgb(20_25_30/0.18)] backdrop-blur-md backdrop-saturate-150 dark:border-white/10 dark:bg-card/65";

export default function VisitPage() {
  return (
    <>
      <figure className="relative mb-12 overflow-hidden rounded-2xl border border-border bg-muted sm:mb-16">
        <Image
          src={CBlockImage}
          alt="The C-Block building of the MAE department at IIT Hyderabad, seen from outside"
          priority
          sizes="(min-width: 1408px) 1328px, 100vw"
          className="h-[27rem] w-full object-cover sm:h-auto object-[30%_50%] sm:aspect-[4/3] md:aspect-[21/9]"
        />

        <div className="absolute inset-x-3 bottom-3 sm:inset-x-auto sm:bottom-6 sm:right-6 sm:max-w-md">
          <div className={`${GLASS} p-5 sm:p-6`}>
            <h1 className="font-display text-4xl font-normal leading-[1.1] tracking-tight sm:text-5xl">
              Visit
            </h1>
            <address className="mt-4 not-italic leading-relaxed">
              <span className="block font-medium">{SITE_CONFIG.name}</span>
              {ADDRESS_LINES.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <a
              href={MAP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="link mt-4 inline-flex items-center gap-2 font-medium"
            >
              <MapPin aria-hidden="true" className="h-4 w-4" />
              Open in Google Maps
            </a>
          </div>
        </div>

        <figcaption
          className={`${GLASS} absolute left-3 top-3 rounded-full px-3 py-1 text-xs text-foreground sm:left-6 sm:top-6`}
        >
          C-Block, MAE, IIT Hyderabad · Photo: IITH MAE
        </figcaption>
      </figure>

      <section>
        <SectionHeading>Contact</SectionHeading>
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
          {faculty.map((person) => (
            <div key={person.name} className="entry-card">
              <p className="font-display text-xl">{person.name}</p>
              <p className="mt-1 text-muted-foreground">{person.role}</p>
              <ObfuscatedEmail email={person.email} className="mt-4" />
              <LinkRow
                className="mt-2 text-[0.9375rem]"
                links={[
                  ["Website", person.web],
                  ["Google Scholar", person.scholar],
                  ["ORCID", person.orcid],
                  ["GitHub", person.github],
                ]}
              />
            </div>
          ))}
          <div className="entry-card">
            <h3 className="font-display text-xl">Prospective students</h3>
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
          </div>
        </div>
      </section>
    </>
  );
}
