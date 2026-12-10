import { useEffect, useState } from "react";
import {
  PROFILE, STATS, HIGHLIGHTS, CAPABILITIES, PROCESS, FEATURED, UX_WORK, EXPERIENCE, EDUCATION, SKILLS,
} from "./content.js";

const NAV = [
  ["work", "Work"],
  ["expertise", "Expertise"],
  ["experience", "Experience"],
  ["skills", "Skills"],
  ["contact", "Contact"],
];

function Header() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const close = () => setOpen(false);
    window.addEventListener("hashchange", close);
    return () => window.removeEventListener("hashchange", close);
  }, []);
  return (
    <header className="header">
      <div className="wrap header-row">
        <a className="brand" href="#top" aria-label="Jamar Fordham, home">
          <span className="brand-mark" aria-hidden="true">JF</span>
          <span className="brand-name">{PROFILE.name}</span>
        </a>
        <button className="nav-toggle" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
        <nav id="nav" className={"nav" + (open ? " open" : "")} aria-label="Main">
          {NAV.map(([id, label]) => (
            <a key={id} href={"#" + id} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <div>
          <p className="eyebrow">{PROFILE.role}</p>
          <h1>{PROFILE.headline}</h1>
          <p className="lead">{PROFILE.intro}</p>
          <div className="actions">
            <a className="btn primary" href="#work">See my work</a>
            <a className="btn" href="#contact">Get in touch</a>
          </div>
        </div>
        <aside className="hero-card" aria-label="Focus areas">
          <p className="card-label">Focus</p>
          <ul>
            {HIGHLIGHTS.map((h) => <li key={h}>{h}</li>)}
          </ul>
          <p className="card-foot">{PROFILE.location}</p>
        </aside>
      </div>
      <div className="wrap">
        <dl className="stats">
          {STATS.map((s) => (
            <div key={s.label}><dt>{s.n}</dt><dd>{s.label}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function SectionTitle({ eyebrow, title, intro }) {
  return (
    <div className="section-title">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {intro && <p className="lead small">{intro}</p>}
    </div>
  );
}

function DemoViewer({ item, onClose }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [onClose]);
  const src = `/demos/${item.slug}/index.html`;
  return (
    <div className="modal" role="dialog" aria-modal="true" aria-label={item.title}>
      <div className="modal-bar">
        <strong>{item.title}</strong>
        <span className="spacer" />
        <a className="btn small" href={src} target="_blank" rel="noopener noreferrer">Open in new tab</a>
        <button className="btn small" onClick={onClose}>Close</button>
      </div>
      <iframe title={item.title} src={src} className="modal-frame" allow="fullscreen" />
    </div>
  );
}

function FeaturedCard({ item, onOpen }) {
  const live = item.status === "live";
  return (
    <article className="card featured">
      <p className="kind">{item.kind}</p>
      <h3>{item.title}</h3>
      <p>{item.summary}</p>
      <ul className="chips" aria-label="Tools and methods">
        {item.tools.map((t) => <li key={t}>{t}</li>)}
      </ul>
      <div className="card-actions">
        {live ? (
          <button className="btn primary small" onClick={() => onOpen(item)}>Try the demo</button>
        ) : (
          <span className="badge">Coming soon</span>
        )}
        {item.note && <span className="note">{item.note}</span>}
      </div>
    </article>
  );
}

function Work() {
  const [demo, setDemo] = useState(null);
  return (
    <section id="work" className="section">
      <div className="wrap">
        <SectionTitle
          eyebrow="Selected work"
          title="Interactive learning you can try"
          intro="Sample projects built with fictional content, so you can click through them the way a learner would."
        />
        <div className="grid three">
          {FEATURED.map((f) => <FeaturedCard key={f.slug} item={f} onOpen={setDemo} />)}
        </div>

        <div className="subhead">
          <h3>Research and design projects</h3>
          <p className="lead small">Earlier UX and product work at the University of Georgia. It shows how I research users and test what I design, which carries into every training I build.</p>
        </div>
        <div className="grid three">
          {UX_WORK.map((p) => (
            <a key={p.title} className="card link" href={p.href} target="_blank" rel="noopener noreferrer">
              <p className="kind">{p.tag}</p>
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
              <span className="more">Read the case study →</span>
            </a>
          ))}
        </div>
      </div>
      {demo && <DemoViewer item={demo} onClose={() => setDemo(null)} />}
    </section>
  );
}

function Expertise() {
  return (
    <section id="expertise" className="section alt">
      <div className="wrap">
        <SectionTitle eyebrow="Expertise" title="What I do" />
        <div className="grid three">
          {CAPABILITIES.map((c) => (
            <div key={c.title} className="card plain">
              <h3>{c.title}</h3>
              <p>{c.desc}</p>
            </div>
          ))}
        </div>
        <div className="subhead">
          <h3>How I work</h3>
        </div>
        <ol className="process">
          {PROCESS.map((p, i) => (
            <li key={p.step}>
              <span className="num" aria-hidden="true">{i + 1}</span>
              <div>
                <strong>{p.step}</strong>
                <p>{p.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="section">
      <div className="wrap narrow">
        <SectionTitle eyebrow="Experience" title="Where I've done this work" />
        <div className="timeline">
          {EXPERIENCE.map((job, i) => (
            <article key={job.title + job.org + i} className="job">
              <header>
                <h3>{job.title}</h3>
                <p className="org">{job.org}{job.period ? ` · ${job.period}` : ""}</p>
              </header>
              <ul>
                {job.bullets.map((b) => <li key={b}>{b}</li>)}
              </ul>
            </article>
          ))}
        </div>
        <div className="subhead">
          <h3>Education</h3>
        </div>
        <ul className="edu">
          {EDUCATION.map((e) => (
            <li key={e.degree}>
              <strong>{e.degree}</strong>
              <span>{e.school} · {e.date}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="section alt">
      <div className="wrap">
        <SectionTitle eyebrow="Skills and tools" title="What I work with" />
        <div className="skills">
          {SKILLS.map((g) => (
            <div key={g.group} className="skill-group">
              <h3>{g.group}</h3>
              <ul className="chips">
                {g.items.map((i) => <li key={i}>{i}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="wrap narrow center">
        <SectionTitle
          eyebrow="Contact"
          title="Let's talk about your training"
          intro="I'm open to instructional design, e-learning development and LMS roles. Send a note and I'll get back to you."
        />
        <div className="actions center">
          <a className="btn primary" href={`mailto:${PROFILE.email}`}>Email me</a>
          <a className="btn" href={`mailto:${PROFILE.email}?subject=Résumé%20request`}>Request my résumé</a>
        </div>
        <p className="links">
          {PROFILE.links.map((l) => (
            <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a>
          ))}
        </p>
      </div>
    </section>
  );
}

export default function Portfolio() {
  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Source+Serif+4:wght@500;600;700&display=swap";
    document.head.appendChild(link);
    return () => { document.head.removeChild(link); };
  }, []);
  return (
    <>
      <a className="skip" href="#work">Skip to content</a>
      <Header />
      <main>
        <Hero />
        <Work />
        <Expertise />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <footer className="footer">
        <div className="wrap">© {new Date().getFullYear()} {PROFILE.name}</div>
      </footer>
    </>
  );
}
