import { createMetadata } from "@/lib/metadata";
import { PageHeader, SectionHeading } from "@/components/page-wrapper";
import { currentProjects, completedProjects } from "@/data/projects";
import { Project } from "@/lib/types";

export const metadata = createMetadata({
  title: "Research Projects",
  description:
    "Current and completed research projects at ASPIRE Lab, IIT Hyderabad, in UAVs, humanoid robots, construction automation and intelligent control.",
  socialDescription:
    "Current and completed projects in UAVs, humanoid robots, construction automation and intelligent control.",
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
  image: "projects",
});

/* "Feb 2025 - Ongoing" reads "Since Feb 2025"; "2019 - 2024" stays a range. */
function splitDuration(duration: string) {
  const [from, to] = duration.split(/\s+-\s+/);
  const ongoing = /ongoing/i.test(to ?? "");
  return { label: ongoing ? `Since ${from}` : duration };
}

function ProjectEntry({ project }: { project: Project }) {
  const rows: [string, string | undefined][] = [
    ["Principal investigator", project.pi],
    ["Co-PI", project.coPi],
    ["Investigator", project.investigator],
    ["Funding", project.agency],
  ];
  const { label } = splitDuration(project.duration);
  return (
    <li className="entry-card flex flex-col">
      <div className="flex flex-wrap items-center gap-2">
        <span className="meta tabular-nums">{label}</span>
      </div>
      <h3 className="mt-3 mb-5 font-display text-xl leading-snug text-pretty">
        {project.title}
      </h3>
      <dl className="mt-auto grid grid-cols-[auto_1fr] gap-x-5 gap-y-1.5 border-t border-border pt-4 text-[0.9375rem]">
        {rows
          .filter(([, value]) => value)
          .map(([label, value]) => (
            <div key={label} className="contents">
              <dt className="text-muted-foreground">{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
      </dl>
    </li>
  );
}

function ProjectSection({
  id,
  title,
  projects,
  className = "",
}: {
  id: string;
  title: string;
  projects: Project[];
  className?: string;
}) {
  if (projects.length === 0) return null;
  return (
    <section aria-labelledby={id} className={className}>
      <SectionHeading id={id}>
        {title}{" "}
        <span className="text-muted-foreground">({projects.length})</span>
      </SectionHeading>
      <ol className="space-y-6">
        {projects.map((project) => (
          <ProjectEntry key={project.title} project={project} />
        ))}
      </ol>
    </section>
  );
}

export default function ProjectsPage() {
  return (
    <>
      <PageHeader title="Projects" />
      <ProjectSection
        id="current-projects"
        title="Current"
        projects={currentProjects}
        className="mb-20 sm:mb-24"
      />
      <ProjectSection
        id="completed-projects"
        title="Completed"
        projects={completedProjects}
      />
    </>
  );
}
