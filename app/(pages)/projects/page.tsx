import { createMetadata } from "@/lib/metadata";
import { PageHeader, SectionHeading } from "@/components/page-wrapper";
import { currentProjects, completedProjects } from "@/data/projects";
import { Project } from "@/lib/types";

export const metadata = createMetadata({
  title: "Research Projects - ASPIRE Lab IIT Hyderabad",
  description:
    "Explore current and completed research projects at ASPIRE Lab, IIT Hyderabad. Our projects span autonomous robotics, drone systems, deep learning, computer vision, and intelligent control systems funded by leading agencies.",
  keywords: [
    "robotics projects",
    "autonomous systems research",
    "drone research",
    "AI projects",
    "funded research projects",
    "DST projects",
    "research grants",
  ],
  path: "/projects",
});

function ProjectEntry({ project }: { project: Project }) {
  const rows: [string, string | undefined][] = [
    ["Principal investigator", project.pi],
    ["Co-PI", project.coPi],
    ["Investigator", project.investigator],
    ["Funding", project.agency],
  ];
  return (
    <li className="entry-card space-y-1">
      <p className="meta">{project.duration}</p>
      <div className="min-w-0">
        <p className="font-display text-xl sm:text-[1.375rem] leading-snug">
          {project.title}
        </p>
        <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-5 gap-y-1 text-[0.9375rem]">
          {rows
            .filter(([, value]) => value)
            .map(([label, value]) => (
              <div key={label} className="contents">
                <dt className="text-muted-foreground">{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
        </dl>
      </div>
    </li>
  );
}

export default function ProjectsPage() {
  return (
    <>
      <PageHeader title="Projects" />

      <section className="mb-20 sm:mb-24">
        <SectionHeading>Current</SectionHeading>
        <ol className="space-y-6">
          {currentProjects.map((project) => (
            <ProjectEntry key={project.title} project={project} />
          ))}
        </ol>
      </section>

      <section className="border-t border-border pt-16">
        <SectionHeading>Completed</SectionHeading>
        <ol className="space-y-6">
          {completedProjects.map((project) => (
            <ProjectEntry key={project.title} project={project} />
          ))}
        </ol>
      </section>
    </>
  );
}
