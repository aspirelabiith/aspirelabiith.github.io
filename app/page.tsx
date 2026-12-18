import { createMetadata } from "@/lib/metadata";
import Link from "next/link";
import Image from "next/image";
import UAVImage from "@/public/uav.jpg";
import HumanoidImage from "@/public/humanoid.png";
import { newsItems } from "@/data/news";
import { publications } from "@/data/publications";
import { SectionHeading } from "@/components/page-wrapper";
import { NewsList } from "@/components/news-list";
import { ScrollPanel } from "@/components/scroll-panel";
import { Authors } from "@/components/publication-entry";
import {
  Users,
  BookOpen,
  Briefcase,
  MapPin,
  ArrowRight,
  Drone,
  Footprints,
  PersonStanding,
  Bot,
  Ship,
} from "lucide-react";

export const metadata = createMetadata({
  title: "ASPIRE Lab - Autonomous Systems Research at IIT Hyderabad",
  description:
    "ASPIRE Lab (Autonomous Systems, Perception, Intelligence, Robotics, and Exploration) at Indian Institute of Technology Hyderabad advances autonomous robotic systems with perception, learning, and intelligent decision-making. Research includes aerial drones, quadruped robots, humanoid robots, and underwater robots using deep reinforcement learning and robot vision.",
  keywords: [
    "robotics research lab",
    "autonomous systems IIT Hyderabad",
    "deep reinforcement learning",
    "robot vision",
    "aerial drones research",
    "quadruped robots",
    "humanoid robots India",
    "underwater robots",
    "AUV research",
    "human-robot interaction",
    "control theory",
    "robotics lab India",
    "IITH research",
    "MAE IIT Hyderabad",
    "AI IIT Hyderabad",
    "autonomous navigation",
    "intelligent robots",
  ],
  path: "/",
});

/* The lab's name, spelled out; the first letter of each word forms ASPIRE. */
const ACRONYM = [
  "Autonomous Systems,",
  "Perception,",
  "Intelligence,",
  "Robotics, and",
  "Exploration",
];

function AcronymWord({ word }: { word: string }) {
  return (
    <>
      <span className="text-primary">{word[0]}</span>
      {word.slice(1)}
    </>
  );
}

function AcronymLine({ text }: { text: string }) {
  // "Autonomous Systems," and "Robotics, and" hold two words; only words
  // that contribute a letter to ASPIRE are marked.
  const parts = text.split(" ");
  return (
    <span className="block">
      {parts.map((part, i) => (
        <span key={i}>
          {i > 0 && " "}
          {part === "and" ? part : <AcronymWord word={part} />}
        </span>
      ))}
    </span>
  );
}

/* Two lab robots in one square panel, split on a diagonal. */
function SplitPanel({ className = "" }: { className?: string }) {
  return (
    <figure
      className={`relative aspect-square w-full overflow-hidden rounded-2xl border border-border lg:aspect-auto bg-background ${className}`}
    >
      {/* Each robot gets its own frame on its side of the diagonal, so the
          crop centres on that robot. The diagonal runs from 64% at the top
          to 36% at the bottom, with a thin gap. */}
      <div className="absolute inset-y-0 left-0 w-[64%] [clip-path:polygon(0_0,100%_0,56.25%_100%,0_100%)]">
        <Image
          src={UAVImage}
          alt="A quadrotor drone with red and blue 3D-printed legs and a geared gripper, standing on a paved path on the IIT Hyderabad campus"
          fill
          sizes="(min-width: 1024px) 280px, 64vw"
          className="object-cover object-[40%_50%]"
        />
      </div>
      <div className="absolute inset-y-0 right-0 w-[63%] [clip-path:polygon(46%_0,100%_0,100%_100%,1.6%_100%)]">
        <Image
          src={HumanoidImage}
          alt="A biped humanoid robot with an IIT H nameplate, standing in the lab"
          fill
          sizes="(min-width: 1024px) 280px, 64vw"
          className="object-cover object-[50%_40%]"
        />
      </div>
    </figure>
  );
}

/* The robot platforms the lab builds and tests on. */
const PLATFORMS = [
  { name: "Aerial drone swarms", Icon: Drone },
  { name: "Quadruped robots", Icon: Footprints },
  { name: "Biped and humanoid robots", Icon: PersonStanding },
  { name: "Wheeled mobile robots", Icon: Bot },
  { name: "Underwater vehicles", Icon: Ship },
];

/* The year a venue string names, or 0 when it names none. */
function venueYear(venue: string): number {
  const years = venue.match(/\b(?:19|20)\d{2}\b/g);
  return years ? Number(years[years.length - 1]) : 0;
}

const QUICK_LINKS = [
  {
    href: "/people",
    title: "People",
    Icon: Users,
  },
  {
    href: "/publications",
    title: "Publications",
    Icon: BookOpen,
  },
  {
    href: "/positions",
    title: "Openings",
    Icon: Briefcase,
  },
  {
    href: "/visit",
    title: "Visit",
    Icon: MapPin,
  },
];

export default function Home() {
  const latestNews = [...newsItems]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 4);
  // Newest year first; entries from the same year keep their order in the
  // data file, so adding a paper anywhere in it never mislabels "recent".
  const recentPublications = [...publications]
    .sort((a, b) => venueYear(b.venue) - venueYear(a.venue))
    .slice(0, 4);

  return (
    <>
      <div className="mx-auto w-full max-w-[88rem] px-5 sm:px-8 lg:px-10">
        {/* Hero: the lab's name, centred in the first screen, beside the latest news */}
        <section className="grid lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-20 xl:gap-24 pb-16 sm:pb-20 lg:pb-12">
          {/* 4.5rem is the sticky header's height. */}
          <div className="flex min-h-[calc(100svh-61px)] flex-col sm:min-h-[calc(100svh-73px)] lg:h-[calc(100svh-73px)] lg:self-start">
            {/* Equal flexible space above the main block and around the links
              keeps the block centred and the links mid-way below it. */}
            <div aria-hidden="true" className="flex-1" />
            <div>
              <h1 className="font-display font-light tracking-[-0.02em] leading-[1.04] text-[2rem] min-[400px]:text-[2.4rem] sm:text-5xl lg:text-[clamp(3rem,4.7vw,4.25rem)] sm:whitespace-nowrap">
                <span className="sr-only">ASPIRE Lab: </span>
                {ACRONYM.map((line) => (
                  <AcronymLine key={line} text={line} />
                ))}
              </h1>
              <p className="mt-8 max-w-2xl text-lg xl:text-xl leading-relaxed text-muted-foreground">
                We build autonomous robots, from aerial drone swarms to
                humanoids, in the{" "}
                <a
                  href="https://ai.iith.ac.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link"
                >
                  Department of Artificial Intelligence
                </a>{" "}
                at{" "}
                <a
                  href="https://www.iith.ac.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link"
                >
                  IIT Hyderabad
                </a>
                .
              </p>
            </div>
            <div className="flex flex-1 items-center py-8 lg:py-0">
              <nav
                aria-label="Explore the lab"
                className="flex flex-wrap gap-3"
              >
                {QUICK_LINKS.map(({ href, title, Icon }) => (
                  <Link
                    key={href}
                    href={href}
                    className="group inline-flex items-center gap-2 rounded-full border border-primary/25 bg-card px-4 py-2 font-medium transition-[background-color,border-color,color,scale] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-primary hover:bg-primary hover:text-primary-foreground active:scale-[0.97] active:duration-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-colors motion-reduce:active:scale-100"
                  >
                    <Icon
                      aria-hidden="true"
                      className="h-4 w-4 text-primary transition-colors duration-200 group-hover:text-primary-foreground"
                    />
                    {title}
                  </Link>
                ))}
              </nav>
            </div>
          </div>

          {/* On large screens the news column is at most one screen tall and
            scrolls within itself; at its end the wheel hands back to the page. */}
          {latestNews.length > 0 && (
            <div className="lg:flex lg:max-h-[calc(100svh-73px)] lg:flex-col lg:py-10">
              <div className="flex min-h-0 flex-1 flex-col rounded-2xl border border-border bg-primary/[0.04] p-5 sm:p-6 dark:bg-primary/[0.06]">
                <div className="flex items-baseline justify-between gap-4">
                  <SectionHeading>News</SectionHeading>
                  <Link href="/news" className="link text-sm">
                    All news
                  </Link>
                </div>
                <ScrollPanel className="thin-scroll lg:-mr-3 lg:min-h-0 lg:flex-1 lg:overflow-y-auto lg:pr-3 lg:pb-1">
                  <NewsList items={latestNews} compact />
                  <div className="mt-5 flex justify-center">
                    <Link
                      href="/news"
                      className="group inline-flex items-center gap-2 rounded-full border border-primary/25 bg-card px-4 py-2 text-sm font-medium transition-[background-color,border-color,color] duration-200 hover:border-primary hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    >
                      See all news
                      <ArrowRight
                        aria-hidden="true"
                        className="h-4 w-4 text-primary transition-[color,translate] duration-200 group-hover:translate-x-0.5 group-hover:text-primary-foreground motion-reduce:transition-colors"
                      />
                    </Link>
                  </div>
                </ScrollPanel>
              </div>
            </div>
          )}
        </section>

        {/* Research */}
        {/* On large screens the split photo panel is the section's right-hand
          backdrop, spanning its full height. */}
        <section className="relative border-t border-border pt-16 pb-20 sm:pt-20 sm:pb-28 lg:min-h-[38rem]">
          <div className="grid gap-12 lg:block">
            <div className="max-w-[38rem] lg:max-w-[50%]">
              <SectionHeading>Research</SectionHeading>
              <div className="prose-reading space-y-6">
                <p>
                  We work on autonomous robotic systems that act with
                  perception, learning and intelligent decision-making in
                  complex environments, and on how those robots interact with
                  people.
                </p>
                <p>
                  Our methods combine conventional control theory with
                  learning-based approaches such as deep reinforcement learning
                  and robot vision. The aim is to join model-based understanding
                  with data-driven intelligence, to build autonomous systems
                  that are reliable and efficient in exploration, interaction
                  and real-world operation.
                </p>
              </div>
              <ul
                className="mt-10 grid gap-x-6 gap-y-4 sm:grid-cols-2"
                aria-label="Robot platforms"
              >
                {PLATFORMS.map(({ name, Icon }) => (
                  <li key={name} className="flex items-center gap-3">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
                      <Icon aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <span className="text-[0.9375rem] font-medium">{name}</span>
                  </li>
                ))}
              </ul>
            </div>

            <SplitPanel className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-[44%] lg:rounded-none lg:border-0" />
          </div>
        </section>
      </div>
      {/* Recent publications */}
      {recentPublications.length > 0 && (
        <section className="bg-accent/70 dark:bg-accent/40">
          <div className="mx-auto w-full max-w-[88rem] px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
            <div className="flex items-baseline justify-between gap-4">
              <SectionHeading>Recent publications</SectionHeading>
              <Link href="/publications" className="link text-sm">
                All publications
              </Link>
            </div>
            <ul className="grid gap-6 md:grid-cols-2">
              {recentPublications.map((pub) => (
                <li
                  key={pub.id}
                  className="group entry-card flex flex-col bg-card"
                >
                  {/* A paper without a figure gets a text-only card, not a grey box. */}
                  {pub.figure && (
                    <Link
                      href={`/publications/${pub.id}`}
                      tabIndex={-1}
                      aria-hidden="true"
                      className="mb-5 block overflow-hidden rounded-lg border border-border bg-white"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element -- static export serves the file as is */}
                      <img
                        src={pub.figure}
                        alt=""
                        loading="lazy"
                        className="aspect-[16/9] w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] motion-reduce:transition-none"
                      />
                    </Link>
                  )}
                  <Link
                    href={`/publications/${pub.id}`}
                    className="font-display text-xl leading-snug hover:text-primary transition-colors"
                  >
                    {pub.title}
                  </Link>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    <Authors authors={pub.authors} />
                  </p>
                  <p className="mt-auto pt-4 text-sm leading-relaxed text-muted-foreground">
                    {pub.venue}
                  </p>
                </li>
              ))}
            </ul>
            <div className="mt-10 flex justify-center">
              <Link
                href="/publications"
                className="group inline-flex items-center gap-2 rounded-full border border-primary/25 bg-card px-4 py-2 text-sm font-medium transition-[background-color,border-color,color] duration-200 hover:border-primary hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                See all publications
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 text-primary transition-[color,translate] duration-200 group-hover:translate-x-0.5 group-hover:text-primary-foreground motion-reduce:transition-colors"
                />
              </Link>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
