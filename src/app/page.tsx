import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/content/projects";
import { experience, site } from "@/content/site";
import { GoldForecastCard, ProjectCard } from "@/components/project-card";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata(
  "CS Student & Aspiring Engineer",
  site.description,
  "/",
);
export default function Home() {
  return (
    <>
      <section className="container hero hero-personal">
        <div className="hero-copy">
          <h1>{site.name}</h1>
          <p className="personal-lead">
            I study computer science at the {site.university} and teach CS 151
            and CS 341 as a teaching assistant.
          </p>
          <div className="hero-actions">
            <Link href="/resume" className="text-link">
              Resume
            </Link>
            <a className="text-link" href={site.github}>
              GitHub
            </a>
            <a className="text-link" href={`mailto:${site.email}`}>
              Email
            </a>
          </div>
        </div>
      </section>
      <section
        id="selected-work"
        className="section container selected-evidence"
      >
        <div className="section-heading">
          <div>
            <h2>Selected projects</h2>
          </div>
          <Link href="/projects" className="text-link">
            All projects <ArrowUpRight size={17} />
          </Link>
        </div>
        <div className="project-grid featured-grid stories-first">
          {projects
            .filter(
              (p) => p.featured && p.slug !== "text-prompted-video-tracking",
            )
            .map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          <GoldForecastCard />
          {projects
            .filter((p) => p.slug === "football-mlops-api")
            .map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
        </div>
      </section>
      <section className="container section recruiter-experience">
        <div className="section-heading">
          <h2>Experience</h2>
          <Link className="text-link" href="/experience">
            Full experience <ArrowUpRight size={15} />
          </Link>
        </div>
        <ul className="home-roles">
          {experience.map((e) => (
            <li key={e.company}>
              <strong>{e.company}</strong>
              <span>{e.role}</span>
              <small>{e.dates}</small>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
