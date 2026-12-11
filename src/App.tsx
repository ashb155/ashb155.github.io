import { useEffect, useState } from 'react';
import { ArrowUpRight, Moon, Sun } from 'lucide-react';
import { GithubMobileStrip, GithubSideRails } from './components/GithubSideRails';
import {
  ACHIEVEMENTS,
  EDUCATION,
  EXPERIENCES,
  INTERESTS,
  LEADERSHIP,
  PROFILE,
  SKILL_GROUPS,
} from './data/portfolio';

const CURRENT_YEAR = new Date().getFullYear();

function GithubIcon({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedinIcon({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function XIcon({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [hoveredExp, setHoveredExp] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <div className="site">
      <div className="subtle-grid" aria-hidden="true" />
      <GithubSideRails />

      <header className="topbar">
        <div className="wrap topbar-inner">
          <a href="#top" className="wordmark">
            <span>Ashutosh Bhat</span>
          </a>

          <div className="top-right">
            <nav className="topnav" aria-label="Sections">
              <a href="#experience">Experience</a>
              <a href="#honors">Honors</a>
              <a href="#stack">Stack</a>
              <a href="#contact">Contact</a>
            </nav>

            <div className="top-icons">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="icon-btn"
                aria-label="GitHub"
                title="GitHub"
              >
                <GithubIcon size={14} />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="icon-btn"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <LinkedinIcon size={14} />
              </a>
              <a
                href={PROFILE.twitter}
                target="_blank"
                rel="noreferrer"
                className="icon-btn"
                aria-label="X (Twitter)"
                title="X (Twitter)"
              >
                <XIcon size={13} />
              </a>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
                title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
              >
                {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      <main id="top" className="wrap">
        {/* Intro */}
        <section className="intro">
          <div className="intro-grid">
            <div className="intro-copy">
              <p className="eyebrow">Ashutosh Bhat · Bengaluru · NIT Warangal</p>
              <h1 className="headline">
                Building offline Indic AI, mobile systems, and open-source software.
              </h1>
              <p className="bio">
                Cofounder at{' '}
                <a href={PROFILE.playStoreUrl} target="_blank" rel="noreferrer" className="text-link">
                  Uktam.ai
                </a>{' '}
                and open-source contributor to Wikimedia&apos;s{' '}
                <a href="https://github.com/scribe-org" target="_blank" rel="noreferrer" className="text-link">
                  Scribe
                </a>{' '}
                ecosystem. Undergraduate in Electronics &amp; Communication Engineering at NIT Warangal.
                Outside of engineering, I spend my time prepping for and playing FIDE chess tournaments.
              </p>

              <div className="intro-links">
                <a
                  href={PROFILE.playStoreUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="action-primary"
                >
                  Uktam.ai on Google Play
                  <ArrowUpRight size={14} />
                </a>

                <a href={PROFILE.github} target="_blank" rel="noreferrer" className="action-plain">
                  GitHub <ArrowUpRight size={13} />
                </a>
                <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="action-plain">
                  LinkedIn <ArrowUpRight size={13} />
                </a>
                <a href={PROFILE.twitter} target="_blank" rel="noreferrer" className="action-plain">
                  X <ArrowUpRight size={13} />
                </a>
              </div>
            </div>

            <div className="intro-photo-wrap">
              <img
                src="/avatar.jpg"
                alt="Ashutosh Bhat"
                className="intro-avatar"
                width={260}
                height={260}
              />
            </div>
          </div>
        </section>

        <GithubMobileStrip />

        {/* Experience */}
        <section id="experience" className="block">
          <div className="block-head">
            <h2>Experience</h2>
          </div>

          <div className="exp-list" onMouseLeave={() => setHoveredExp(null)}>
            {EXPERIENCES.map((exp) => {
              const dimmed = hoveredExp !== null && hoveredExp !== exp.id;
              return (
                <article
                  key={exp.id}
                  className={`exp-item ${dimmed ? 'is-dimmed' : ''}`}
                  onMouseEnter={() => setHoveredExp(exp.id)}
                >
                  <div className="exp-row-top">
                    <div className="exp-title-block">
                      <div className="exp-title-row">
                        {exp.logos && (
                          <span className="exp-logos">
                            {exp.logos.map((logo) => (
                              <img
                                key={logo.src}
                                src={logo.src}
                                alt={logo.alt}
                                className={`exp-logo ${logo.wide ? 'is-wide' : ''}`}
                              />
                            ))}
                          </span>
                        )}
                        <h3 className="exp-name">
                          {exp.link ? (
                            <a href={exp.link.url} target="_blank" rel="noreferrer">
                              {exp.company}
                              <ArrowUpRight size={14} className="inline-arrow" />
                            </a>
                          ) : (
                            exp.company
                          )}
                        </h3>
                      </div>
                      <p className="exp-role">
                        <span>{exp.role}</span>
                        {exp.secondaryLinks?.map((sec) => (
                          <a
                            key={sec.url}
                            href={sec.url}
                            target="_blank"
                            rel="noreferrer"
                            className="exp-secondary-link"
                          >
                            · {sec.label}
                            <ArrowUpRight size={12} className="inline-arrow" />
                          </a>
                        ))}
                      </p>
                    </div>
                    <div className="exp-right">
                      <span className="exp-date">{exp.period}</span>
                      <span className="exp-loc">{exp.location}</span>
                    </div>
                  </div>

                  <ul className="exp-points">
                    {exp.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>

                  <p className="exp-stack">{exp.stack.join(' · ')}</p>
                </article>
              );
            })}
          </div>
        </section>

        {/* Honors & Education */}
        <section id="honors" className="block">
          <div className="block-head">
            <h2>Recognition &amp; Education</h2>
          </div>

          <div className="two-col">
            {ACHIEVEMENTS.map((item) => (
              <div key={item.id} className="plain-entry">
                <div className="entry-meta">
                  {item.eventUrl ? (
                    <a
                      href={item.eventUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="meta-link"
                    >
                      {item.event}
                      <ArrowUpRight size={12} className="inline-arrow" />
                    </a>
                  ) : (
                    <span>{item.event}</span>
                  )}
                  <span>{item.date}</span>
                </div>
                <h3>
                  {item.url ? (
                    <a href={item.url} target="_blank" rel="noreferrer" className="entry-link">
                      {item.title}
                      <ArrowUpRight size={14} className="inline-arrow" />
                    </a>
                  ) : (
                    item.title
                  )}
                </h3>
                <p className="entry-sub">
                  {item.stat} · {item.issuer}
                </p>
                <p className="entry-body">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="edu-row">
            <div className="entry-meta">
              <span>Education</span>
              <span>{EDUCATION.graduation}</span>
            </div>
            <h3>{EDUCATION.institution}</h3>
            <p className="entry-sub">
              {EDUCATION.degree} · {EDUCATION.location}
            </p>
          </div>
        </section>

        {/* Stack & Leadership */}
        <section id="stack" className="block">
          <div className="block-head">
            <h2>Technical Stack &amp; Leadership</h2>
          </div>

          <dl className="kv-table">
            {SKILL_GROUPS.map((group) => (
              <div key={group.title} className="kv-row">
                <dt>{group.title}</dt>
                <dd>{group.items.join(', ')}</dd>
              </div>
            ))}
            <div className="kv-row">
              <dt>Leadership</dt>
              <dd>
                {LEADERSHIP.map((l) => (
                  <div key={l.organization} className="leader-line">
                    <strong>{l.role}</strong> — {l.organization} ({l.period})
                    <span className="leader-note">{l.description}</span>
                  </div>
                ))}
              </dd>
            </div>
            <div className="kv-row">
              <dt>Interests</dt>
              <dd>{INTERESTS.map((i) => i.name).join(', ')}</dd>
            </div>
          </dl>
        </section>

        {/* Contact */}
        <section id="contact" className="block contact-block">
          <div className="block-head">
            <h2>Contact</h2>
          </div>
          <p className="contact-lead">
            Open to conversations around edge AI, Indic language models, Android architecture, and
            open source.
          </p>
          <div className="contact-grid">
            <a href={`mailto:${PROFILE.email}`} className="contact-link">
              <span>Email</span>
              <strong>{PROFILE.email}</strong>
            </a>
            <a href={PROFILE.twitter} target="_blank" rel="noreferrer" className="contact-link">
              <span>X / Twitter</span>
              <strong>x.com/ash_b06</strong>
            </a>
            <a href={PROFILE.github} target="_blank" rel="noreferrer" className="contact-link">
              <span>GitHub</span>
              <strong>github.com/ashb155</strong>
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="contact-link">
              <span>LinkedIn</span>
              <strong>linkedin.com/in/ashb06</strong>
            </a>
          </div>
        </section>

        <footer className="footer">
          <span>© {CURRENT_YEAR} {PROFILE.name}</span>
          <span className="mono-note">Bengaluru, India</span>
        </footer>
      </main>
    </div>
  );
}

export default App;
