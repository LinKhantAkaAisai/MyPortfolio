import type { Project } from "@/data/content";

export default function ProjectCard({ p }: { p: Project }) {
  return (
    <article className={`card project${p.wide ? " wide" : ""}`}>
      <h3 className="project-title">{p.title}</h3>
      <p className="project-role">{p.role}</p>
      <p className="muted">{p.summary}</p>
      <ul className="bullets">
        {p.bullets.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </ul>
      <ul className="tag-row" aria-label="Technologies">
        {p.tags.map((t) => (
          <li key={t} className="tag">
            {t}
          </li>
        ))}
      </ul>
      <div className="project-links">
        {p.links.map((l) => (
          <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">
            {l.label} <span aria-hidden="true">↗</span>
          </a>
        ))}
      </div>
    </article>
  );
}
