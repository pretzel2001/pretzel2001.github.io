"use client";

import { FaGithub } from "react-icons/fa6";
import StateGapCarousel from "@/components/content/StateGapCarousel";

export default function Projects() {
  return (
    <section id="projects" className="projects-section">
      <div className="projects-container">
        <span className="section-eyebrow">Projects</span>
        <h2 className="projects-heading">Enterprise Impact</h2>

        <div className="project-grid">
          {/* Dealer Intelligence Dashboard */}
          <div className="project-card">
            <h3>Dealer Intelligence Dashboard</h3>
            <p>
              Engineered a high-performance analytics platform for a 500+ dealer network. 
              Leveraging ASP.NET, SQL Server, and Google Maps API, I optimized geo-spatial 
              data processing, <strong>reducing regional reporting turnaround from 2 days to under 30 minutes.</strong>
            </p>
          </div>

          {/* R&D Automation */}
          <div className="project-card">
            <h3>R&D Process Log Automation</h3>
            <p>
              Developed a custom workflow automation system to modernize R&D operations. 
              By implementing automated job scheduling and process tracking, 
              <strong> I eliminated manual data entry, reclaiming 10+ hours of operational time per week</strong> for QA and R&D teams.
            </p>
          </div>

          {/* Vendor Enlistment System */}
          <div className="project-card">
            <h3>Vendor Enlistment System</h3>
            <p>
              Architected a centralized vendor onboarding platform using ASP.NET Core and SharePoint integration. 
              The digitisation of multi-stage approval workflows <strong>boosted procurement efficiency by ~60%</strong>, replacing legacy paper-based processes.
            </p>
          </div>
        </div>

        <h2 className="projects-heading" style={{ marginTop: '3rem', fontSize: '1.5rem' }}>Personal Works</h2>
        <article className="personal-project">
          <StateGapCarousel />

          <div className="personal-project-info">
            <div className="personal-project-header">
              <div>
                <h3>StateGap</h3>
                <p className="personal-project-subtitle">Docker Compose drift detector · Rust CLI</p>
              </div>
              <a
                className="project-link"
                href="https://github.com/pretzel2001/StateGap"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View StateGap on GitHub"
                title="View on GitHub"
              >
                <FaGithub size={18} />
              </a>
            </div>

            <p>
              Docker Compose can report a container as &ldquo;up-to-date&rdquo; while it still serves stale
              config bytes. I built StateGap in Rust to catch that: it compares declared <code>file:</code> and
              inline <code>content:</code> configs against the live container filesystem and prints the exact
              <code> --force-recreate</code> command needed to fix drift.
            </p>

            <ul className="personal-project-highlights">
              <li><strong>Read-only by design</strong> — never modifies, restarts, or executes into containers.</li>
              <li><strong>Works on distroless &amp; scratch</strong> — reads live files via the Docker Engine archive API (bollard).</li>
              <li><strong>Zero raw-content leakage</strong> — compares SHA-256 digests, revealing diffs only with <code>--diff</code>.</li>
              <li><strong>CI-ready</strong> — structured <code>--json</code> output, <code>--watch</code> polling, and predictable exit codes.</li>
            </ul>

            <div className="project-tags">
              {["Rust", "Docker Engine API", "bollard", "CLI", "SHA-256", "CI/CD"].map((tag) => (
                <span className="project-tag" key={tag}>{tag}</span>
              ))}
            </div>
          </div>
        </article>
      </div>

      <style jsx>{`
        .projects-container { max-width: 860px; margin: 0 auto; }
        .section-eyebrow { display: block; font-size: 0.7rem; font-weight: 600; letter-spacing: 0.18em; text-transform: uppercase; color: var(--portfolio-purple); margin-bottom: 0.75rem; }
        .projects-heading { font-size: clamp(1.5rem, 2.5vw, 2rem); font-weight: 700; color: var(--color-text-primary); margin: 0 0 2rem; }
        
        .project-grid { display: flex; flex-direction: column; gap: 2rem; }
        .project-card h3 { color: var(--portfolio-purple); margin-bottom: 0.5rem; font-size: 1.1rem; }
        .project-card p { color: var(--color-text-secondary); line-height: 1.6; }

        .personal-project { display: flex; flex-direction: column; gap: 2rem; padding: 1.5rem; border: 1px solid var(--color-border); border-radius: 16px; background: var(--color-surface); }
        .personal-project-info { display: flex; flex-direction: column; gap: 1rem; }
        .personal-project-header { display: flex; align-items: flex-start; justify-content: space-between; gap: 1rem; flex-wrap: wrap; }
        .personal-project-info h3 { color: var(--portfolio-purple); margin: 0 0 0.25rem; font-size: 1.25rem; font-weight: 700; }
        .personal-project-subtitle { color: var(--color-text-muted); font-size: 0.85rem; margin: 0; }
        .personal-project-info p { color: var(--color-text-secondary); line-height: 1.65; margin: 0; }
        .personal-project-info code { font-size: 0.85em; padding: 0.1rem 0.3rem; border-radius: 4px; background: var(--color-surface-purple); color: var(--color-text-primary); }
        .personal-project-highlights { margin: 0; padding-left: 1.1rem; display: flex; flex-direction: column; gap: 0.45rem; color: var(--color-text-secondary); line-height: 1.55; }
        .personal-project-highlights strong { color: var(--color-text-primary); }
        .project-link { display: inline-flex; align-items: center; justify-content: center; width: 38px; height: 38px; border-radius: 9999px; border: 1px solid var(--color-border); color: var(--color-text-primary); text-decoration: none; transition: border-color 0.2s ease, color 0.2s ease, background 0.2s ease; flex-shrink: 0; }
        .project-link:hover { border-color: var(--portfolio-purple); color: var(--portfolio-purple); background: var(--color-surface-purple); }
        .project-tags { display: flex; flex-wrap: wrap; gap: 0.5rem; }
        .project-tag { font-size: 0.75rem; font-weight: 500; padding: 0.25rem 0.65rem; border-radius: 9999px; background: var(--color-surface-purple); color: var(--color-text-secondary); border: 1px solid var(--color-border); transition: border-color 0.2s ease, color 0.2s ease; }
        .project-tag:hover { border-color: var(--portfolio-purple); color: var(--portfolio-purple); }
      `}</style>
    </section>
  );
}