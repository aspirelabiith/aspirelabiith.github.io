import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { RouteLine } from "@/components/route-line";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
  alternates: { canonical: null },
};

const LINKS = [
  { title: "People", url: "/people" },
  { title: "Publications", url: "/publications" },
  { title: "Positions", url: "/positions" },
  { title: "News", url: "/news" },
];

/** Occupancy-grid cells marked as obstacles, as [column, row]. */
const OBSTACLES: [number, number][] = [
  [7, 1],
  [7, 2],
  [7, 3],
  [7, 4],
  [7, 5],
  [8, 5],
  [9, 5],
  [3, 6],
  [4, 6],
  [11, 2],
  [12, 2],
  [12, 3],
];

function PathMap() {
  const cell = 24;
  return (
    <svg
      viewBox="0 0 360 192"
      role="img"
      aria-label="A robot's planned route on a grid map stops at a wall before reaching its goal"
      className="h-auto w-full"
    >
      <defs>
        <pattern
          id="grid"
          width={cell}
          height={cell}
          patternUnits="userSpaceOnUse"
        >
          <path
            d={`M ${cell} 0 L 0 0 0 ${cell}`}
            fill="none"
            className="stroke-border"
            strokeWidth="1"
          />
        </pattern>
      </defs>
      <rect width="360" height="192" fill="url(#grid)" />
      {OBSTACLES.map(([c, r]) => (
        <rect
          key={`${c}-${r}`}
          x={c * cell + 2}
          y={r * cell + 2}
          width={cell - 4}
          height={cell - 4}
          rx="4"
          className="fill-muted-foreground/25"
        />
      ))}
      {/* Planned route: leaves the start, then stops dead at the wall. */}
      <RouteLine
        d="M 36 156 L 36 108 L 132 108 L 132 60 L 156 60"
        fill="none"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="6 7"
        className="stroke-primary"
      />
      {/* Start: the robot. */}
      <circle cx="36" cy="156" r="9" className="fill-primary" />
      <circle cx="36" cy="156" r="3.5" className="fill-background" />
      {/* Where the route gives up. */}
      <g className="stroke-primary" strokeWidth="3" strokeLinecap="round">
        <path d="M 151 55 L 161 65 M 161 55 L 151 65" />
      </g>
      {/* Unreachable goal, behind the wall. */}
      <circle
        cx="300"
        cy="84"
        r="11"
        fill="none"
        strokeWidth="2.5"
        strokeDasharray="4 4"
        className="stroke-muted-foreground"
      />
      <text
        x="300"
        y="89"
        textAnchor="middle"
        className="fill-muted-foreground font-sans text-[13px] font-semibold"
      >
        ?
      </text>
    </svg>
  );
}

export default function NotFound() {
  return (
    <div className="mx-auto grid w-full max-w-[88rem] items-center gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:min-h-[calc(100svh-73px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-20 lg:px-10">
      <div className="text-center lg:text-left">
        <h1 className="font-display text-4xl font-normal tracking-tight sm:text-5xl">
          Error 404: <br className="hidden sm:block" />
          No route to this page!
        </h1>
        <p className="mx-auto mt-5 max-w-md leading-relaxed text-muted-foreground lg:mx-0">
          Our planner couldn&rsquo;t find a path here. The page may have moved,
          or the link may have a typo.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            <ArrowLeft aria-hidden="true" className="h-4 w-4" />
            Back to home
          </Link>
        </div>
        <nav aria-label="Other pages" className="mt-8">
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm lg:justify-start">
            {LINKS.map((l) => (
              <li key={l.url}>
                <Link href={l.url} className="link">
                  {l.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="rounded-2xl border border-border bg-card p-4 sm:p-6">
        <PathMap />
      </div>
    </div>
  );
}
