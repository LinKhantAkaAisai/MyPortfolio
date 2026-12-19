import Image from "next/image";
import Navbar from "@/components/Navbar";
import Section from "@/components/Section";
import ProjectCard from "@/components/ProjectCard";
import {
  site, about, education, experience, projects, skills, contact, cv,
} from "@/data/content";

function Timeline({ children }: { children: React.ReactNode }) {
  return <ol className="timeline">{children}</ol>;
}

export default function Home() {
  return (
    <>
      <a href="#about" className="skip-link">
        Skip to content
      </a>
      <Navbar />

      <main id="top">
        <section className="hero">
          <div className="container hero-grid">
            <div className="hero-text">
              <p className="eyebrow">Available for part-time and full-time roles — anywhere</p>
              <h1>{site.name}</h1>
              <p className="hero-desc">{site.description}</p>
            </div>
            <div className="hero-photo">
              <Image
                src="/images/me.jpg"
                alt={`${site.name}, ${site.role}`}
                width={800}
                height={800}
                priority
                sizes="(max-width: 900px) 100vw, 400px"
              />
            </div>
            <div className="hero-ctas">
              <a href="#projects" className="btn btn-primary">View projects</a>
              <a href="#contact" className="btn">Get in touch</a>
            </div>
          </div>
        </section>

        <Section id="about" title="About">
          <div className="about-grid">
            <div>
              {about.paragraphs.map((t) => (
                <p key={t} className="muted lead">{t}</p>
              ))}
            </div>
            <dl className="card info-card">
              {about.facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Section>

        <Section id="education" title="Education">
          <Timeline>
            {education.map((e) => (
              <li key={e.title} className="timeline-row">
                <p className="timeline-period">{e.period}</p>
                <span className="timeline-dot" aria-hidden="true" />
                <div className="timeline-content">
                  <h3>{e.title}</h3>
                  <p className="muted small">{e.org}</p>
                </div>
              </li>
            ))}
          </Timeline>
        </Section>

        <Section id="experience" title="Work experience">
          <Timeline>
            {experience.map((e) => (
              <li key={e.title} className="timeline-row">
                <p className="timeline-period">{e.period}</p>
                <span className="timeline-dot" aria-hidden="true" />
                <div className="timeline-content">
                  <h3>{e.title}</h3>
                  <p className="muted small">{e.org}</p>
                  <p className="muted">{e.summary}</p>
                  {e.bullets && (
                    <ul className="bullets">
                      {e.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  )}
                  {e.highlight && (
                    <p className="highlight">
                      <strong>Key achievement:</strong> {e.highlight}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </Timeline>
        </Section>

        <Section id="projects" title="Recent projects">
          <div className="project-grid">
            {projects.map((p) => (
              <ProjectCard key={p.title} p={p} />
            ))}
          </div>
        </Section>

        <Section id="skills" title="Skills">
          <div className="skills-grid">
            {[
              { h: "Languages", list: skills.languages },
              { h: "Frameworks & databases", list: skills.stack },
            ].map((g) => (
              <div key={g.h} className="card">
                <h3 className="skill-heading">{g.h}</h3>
                <ul>
                  {g.list.map((s) => (
                    <li key={s.name} className="skill-item">
                      {s.name} <i className={s.icon} aria-hidden="true" />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="card">
              <h3 className="skill-heading">Working style</h3>
              <ul className="tag-row">
                {skills.working.map((w) => (
                  <li key={w} className="tag">{w}</li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        <Section id="contact" title="Contact" alt>
          <div className="contact-grid">
            <p className="contact-big">Let&rsquo;s work together.</p>
            <ul className="contact-links">
              {contact.map((c) => (
                <li key={c.href}>
                  <a
                    href={c.href}
                    {...(c.href.startsWith("http")
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                  >
                    {c.label} <span aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
              <li>
                <a href={cv.href} download={cv.filename} className="contact-cv">
                  {cv.label} <span aria-hidden="true">↓</span>
                </a>
              </li>
            </ul>
          </div>
        </Section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <span>© {new Date().getFullYear()} {site.name}</span>
          <span>{site.location}</span>
        </div>
      </footer>
    </>
  );
}
