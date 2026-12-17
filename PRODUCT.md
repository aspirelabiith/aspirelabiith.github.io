# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Four audiences, served with equal priority:

- **Prospective students and interns** deciding whether to apply.
- **Research peers and reviewers** checking publications and credibility.
- **Funders and industry collaborators** evaluating projects and capabilities.
- **Visitors** planning to come to the lab in person.

## Product Purpose

The public website of ASPIRE Lab (Autonomous Systems, Perception, Intelligence, Robotics, and Exploration), Department of Artificial Intelligence, IIT Hyderabad. A visit succeeds when the visitor can:

- find a specific paper or person quickly;
- trust the research, through real robots and peer-reviewed output;
- apply for a position or email the PI;
- plan a physical visit to the lab (C-205, MAE Block, IIT Hyderabad).

## Positioning

Undecided. The lab's distinguishing claim has not been confirmed. Do not invent one; ask before writing differentiating copy.

## Operating Context

Visitors arrive from academic search, the IITH site, papers and job postings, on desktop and mobile. Content is maintained by lab members editing TypeScript data files (`data/`), so layouts must tolerate lists that grow and shrink.

## Capabilities and Constraints

- Next.js static export, deployed to GitHub Pages; no server runtime, no forms backend.
- Sections: Home, People, Publications (with per-paper detail pages), Projects, Positions, News, Research, Visit, plus patents data.
- `next/image` optimization disabled; photos must never be distorted (cropping is fine).

## Brand Commitments

- Name: ASPIRE Lab, with the expanded acronym above; institutional affiliation with IIT Hyderabad and its Department of Artificial Intelligence.
- Existing logo in `components/Logo`.

## Evidence on Hand

- Real lab photography in `public/`: a quadrotor drone with a geared gripper, a biped humanoid with an IIT H nameplate, and people photos in `public/people/`.
- Publications, patents, projects, people, positions and news in `data/`.
- No testimonials, metrics or press quotes exist; do not fabricate any.

## Product Principles

1. Findability first: any paper, person or position is a couple of clicks away.
2. Show, don't claim: real hardware and published work carry credibility, not adjectives.
3. Every audience has a clear next step (apply, email, cite, visit).
4. Content-driven: the design must hold up as data files change.
