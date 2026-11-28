import { goldForecast, recruitmentDemo } from "@/content/project-stories";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/projects";
import { projectStories } from "@/content/project-stories";
import { ProjectArtifact } from "./project-artifact";
export function ProjectCard({ project: p }: { project: Project }) {
  const scout = p.slug === "quickscout-football";
  const story = projectStories[p.slug];
  return (
    <article className={`project-card story-card project-${p.visual}`}>
      <div className="card-body">
        <h3>
          <Link href={`/projects/${p.slug}`}>{p.title}</Link>
        </h3>
        {scout ? (
          <div className="project-story">
            <p className="story-heading">{p.shortTitle}</p>
            <p>
              Which forwards played most like Mohamed Salah? I used 3.07 million
              events to build 2,571 player-season profiles and compare five
              ranking methods across 150 candidates.
            </p>
          </div>
        ) : story ? (
          <div className="project-story">
            <p className="story-heading">{story.heading}</p>
            {story.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        ) : (
          <p>{p.description}</p>
        )}
        {scout && <ProjectArtifact slug={p.slug} />}
        <div className={scout ? "story-links scout-actions" : "story-links"}>
          <Link href={`/projects/${p.slug}`} className="text-link">
            {scout ? "View Case Study" : "Read the story"}{" "}
            <ArrowUpRight size={16} />
          </Link>
          {scout && (
            <a className="text-link" href={recruitmentDemo}>
              Live Demo <ArrowUpRight size={16} />
            </a>
          )}
          <a href={p.github} target="_blank" rel="noreferrer">
            {scout ? "GitHub" : "Code"} <ArrowUpRight size={13} />
          </a>
        </div>
      </div>
      {p.featured && !scout && <ProjectArtifact slug={p.slug} />}
    </article>
  );
}

export function GoldForecastCard() {
  return (
    <article className="project-card card-body">
      <h3>{goldForecast.title}</h3>
      <p>{goldForecast.description}</p>
      <a className="text-link" href={goldForecast.github}>
        GitHub <ArrowUpRight size={14} />
      </a>
    </article>
  );
}
