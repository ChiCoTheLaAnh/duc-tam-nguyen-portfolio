import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/projects";
import { recruitmentDemo } from "@/content/project-stories";
import { Diagram } from "./diagram";
import { ProjectArtifact } from "./project-artifact";

export function QuickScoutStudy({ project: p }: { project: Project }) {
  const research =
    p.github +
    "/tree/77a8e7584e74e5c2542388b2c3653c19b7d9b5b3/research/wyscout2017";
  return (
    <article className="container page-shell case-study scout-study">
      <Link href="/projects" className="back-link">
        ← All projects
      </Link>
      <header className="case-header">
        <p className="eyebrow">{p.category}</p>
        <h1>{p.title}</h1>
        <p className="intro-copy">{p.shortTitle}</p>
        <p>
          Which wide forwards in Europe’s five major leagues played most like
          Mohamed Salah in 2017/18? A scout can inspect where each match holds
          up and where to look next on video.
        </p>
        <div className="hero-actions">
          <a className="button dark" href={recruitmentDemo}>
            Live Demo ↗
          </a>
          <a className="button outline" href={research}>
            Research on GitHub ↗
          </a>
        </div>
      </header>
      <dl className="scout-metrics">
        {[
          ["3.07M", "football events"],
          ["2,571", "player-season profiles"],
          ["150", "ranked candidates"],
        ].map(([value, label]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <ProjectArtifact slug={p.slug} />
      <div className="prose scout-prose">
        <section>
          <h2>From events to eligible forwards</h2>
          <p>
            Seven versioned Figshare files supply the Wyscout records. The
            Python pipeline checks file hashes and duplicate event IDs,
            reconstructs playing time and aggregates attributable actions.
            Uncertain measurements stay missing.
          </p>
          <Diagram nodes={p.nodes} label="Wyscout event-processing pipeline" />
          <p>
            The reference group requires 1,200 minutes, 100 attacking-half
            actions and at least 60% of those actions starting wide. Of 152
            eligible forwards, Sterling lacks a reliable scoring rate. The 151
            complete profiles include Salah, leaving 150 peers to rank.
          </p>
        </section>
        <section>
          <h2>Why Ronaldo ranks first</h2>
          <p>
            Ronaldo and Salah produced similar non-penalty scoring rates, yet
            Ronaldo took 6.50 non-penalty shots per 90 minutes to Salah’s 4.31.
            Their closest match still gives a scout a specific question about
            shot selection.
          </p>
          <figure className="scout-screen">
            <Image
              src="/evidence/quickscout-comparison.png"
              width={1371}
              height={1205}
              alt="Ronaldo and Salah overlaid on the dashboard percentile radar with their underlying measurements"
              sizes="(max-width: 800px) 95vw, 760px"
            />
            <figcaption>
              Percentiles show each player’s standing among eligible forwards.
              The table explains the distance in the original measurements.
            </figcaption>
          </figure>
          <details>
            <summary>Features, weights and the five published rankings</summary>
            <p>
              Six event rates per 90 and pass completion describe seven
              features. The primary distance standardizes each feature against
              the complete reference group, then weights six categories equally.
              Shot volume and shots on target share one category. Compare this
              ranking with non-penalty goals per 90, two-feature attacking
              distance, ordinary standardized Euclidean distance and cosine
              distance.
            </p>
          </details>
        </section>
        <section>
          <h2>Who qualifies changes the shortlist most</h2>
          <p>
            Across 27 robustness comparisons, three alternative similarity
            methods kept nine or ten of the original top ten. Lowering the
            wide-origin threshold to 50% admitted new players and retained only
            five.
          </p>
          <figure className="scout-bars">
            <figcaption>
              Original top ten retained · selected published comparisons
            </figcaption>
            {[
              ["Euclidean", 9],
              ["Cosine", 10],
              ["PCA distance", 9],
              ["50% wide-origin threshold", 5],
            ].map(([name, value]) => (
              <div key={name}>
                <span>{name}</span>
                <meter
                  min="0"
                  max="10"
                  value={value}
                  aria-label={String(name)}
                />
                <strong>{value}/10</strong>
              </div>
            ))}
          </figure>
          <p>
            The relaxed rule yields 218 candidates. Among players eligible under
            both rules, all ten remain. A scout’s definition of a wide forward
            changes who can enter the shortlist and which population sets the
            statistical baseline.
          </p>
        </section>
        <section>
          <h2>Reproducibility and limits</h2>
          <p>
            The dashboard serves frozen ranks from a checksummed release. A
            separate checker recomputes percentiles, distances and robustness
            results. The 24-feature V3 workspace uses synthetic players and has
            its own inputs.
          </p>
          <details>
            <summary>Engineering implementation</summary>
            <p>
              The application’s PostgreSQL and dbt pipeline enforces key,
              relationship and row-count checks in GitHub Actions. Airflow runs
              locally against seeded PostgreSQL to verify retries and
              idempotency. The Wyscout dashboard reads the approved static
              research release.
            </p>
          </details>
          <p>
            These retrospective event profiles omit off-ball movement and
            tactical instructions. Independent human evaluation is still needed
            to establish whether scouts find the matches relevant.
          </p>
          <p>
            Data collected by Wyscout and released by Luca Pappalardo, Emanuele
            Massucco and the credited source authors. QuickScout aggregates,
            standardizes and ranks the observations.{" "}
            <a href={research.replace("/tree/", "/blob/") + "/sources.json"}>
              Seven source records
            </a>{" "}
            ·{" "}
            <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>{" "}
            ·{" "}
            <a href={research + "/profiling"}>Methods and robustness results</a>
          </p>
        </section>
      </div>
      <Link
        className="next-project"
        href="/projects/repeat-order-recommendation"
      >
        Next project → Repeat-Order Recommender
      </Link>
    </article>
  );
}
