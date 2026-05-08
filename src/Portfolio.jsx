import { useState, useEffect, useRef } from "react";

const SECTIONS = ["home", "about", "services", "sono", "work", "resume", "contact"];

function CursorDot() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  useEffect(() => {
    const move = (e) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);
  return (
    <div style={{
      position: "fixed", left: pos.x - 10, top: pos.y - 10,
      width: 20, height: 20, borderRadius: "50%",
      border: "2px solid #C8FF32", pointerEvents: "none", zIndex: 9999,
      transition: "transform 0.15s ease-out", mixBlendMode: "difference",
    }} />
  );
}

function Counter({ end, suffix = "", label }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        let start = 0;
        const step = Math.max(1, Math.floor(end / 40));
        const interval = setInterval(() => {
          start += step;
          if (start >= end) { setCount(end); clearInterval(interval); }
          else setCount(start);
        }, 30);
      }
    }, { threshold: 0.5 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [end]);
  return (
    <div ref={ref} style={{ textAlign: "center" }}>
      <div style={{ fontFamily: "'Syne', sans-serif", fontSize: "3rem", fontWeight: 800, color: "#C8FF32", lineHeight: 1 }}>{count}{suffix}</div>
      <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.85rem", color: "#999", marginTop: 6, textTransform: "uppercase", letterSpacing: 2 }}>{label}</div>
    </div>
  );
}

function Reveal({ children, delay = 0, style = {} }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.15 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} style={{
      opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(40px)",
      transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`, ...style,
    }}>{children}</div>
  );
}

function SectionHeader({ label, title, accent, accentColor = "#C8FF32" }) {
  return (
    <>
      <Reveal>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 20 }}>
          <div style={{ width: 60, height: 1, background: accentColor }} />
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: 4, color: accentColor }}>{label}</span>
        </div>
      </Reveal>
      <Reveal delay={0.1}>
        <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "2.8rem", fontWeight: 800, lineHeight: 1.15, marginBottom: 48 }}>
          {title} <span style={{ color: accentColor }}>{accent}</span>
        </h2>
      </Reveal>
    </>
  );
}

function SkillTag({ label }) {
  return (
    <span style={{
      display: "inline-block", padding: "6px 16px",
      border: "1px solid rgba(200,255,50,0.3)", borderRadius: 100,
      fontFamily: "'DM Sans', sans-serif", fontSize: "0.8rem",
      color: "#C8FF32", letterSpacing: 1, textTransform: "uppercase", margin: "4px",
    }}>{label}</span>
  );
}

function CaseStudyCard({ title, description, tags, href, index }) {
  const [hovered, setHovered] = useState(false);
  const colors = ["#C8FF32", "#32FFD4", "#FF6B6B", "#A78BFA", "#FFB347", "#FF69B4", "#4FC3F7", "#81C784"];
  const accent = colors[index % colors.length];
  return (
    <Reveal delay={index * 0.08}>
      <a href={href} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none", display: "block", height: "100%" }}
        onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
        <div style={{
          background: hovered ? "rgba(200,255,50,0.04)" : "rgba(255,255,255,0.02)",
          border: `1px solid ${hovered ? "rgba(200,255,50,0.2)" : "rgba(255,255,255,0.06)"}`,
          borderRadius: 16, padding: "2rem", transition: "all 0.4s ease",
          cursor: "pointer", position: "relative", overflow: "hidden", height: "100%",
          display: "flex", flexDirection: "column",
        }}>
          <div style={{ position: "absolute", top: 0, left: 0, width: hovered ? "100%" : "0%", height: 2, background: accent, transition: "width 0.5s ease" }} />
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {tags.map((t, i) => (
                <span key={i} style={{
                  fontFamily: "'DM Sans', sans-serif", fontSize: "0.65rem",
                  textTransform: "uppercase", letterSpacing: 2, color: accent,
                  padding: "3px 8px", border: `1px solid ${accent}33`, borderRadius: 4,
                }}>{t}</span>
              ))}
            </div>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={accent} strokeWidth="2"
              style={{ transform: hovered ? "translate(3px,-3px)" : "none", transition: "transform 0.3s ease", flexShrink: 0 }}>
              <path d="M7 17L17 7M17 7H7M17 7V17" />
            </svg>
          </div>
          <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: "1.35rem", fontWeight: 700, color: "#F0F0F0", margin: "8px 0 12px", lineHeight: 1.3 }}>{title}</h3>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.9rem", color: "#888", lineHeight: 1.6, flex: 1 }}>{description}</p>
          <div style={{ marginTop: 16, fontFamily: "'DM Sans', sans-serif", fontSize: "0.8rem", color: accent, fontWeight: 500 }}>
            Read Case Study →
          </div>
        </div>
      </a>
    </Reveal>
  );
}

function ServiceCard({ icon, title, desc, index }) {
  const [hovered, setHovered] = useState(false);
  return (
    <Reveal delay={index * 0.12}>
      <div onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
        style={{
          background: hovered ? "rgba(200,255,50,0.06)" : "transparent",
          border: `1px solid ${hovered ? "rgba(200,255,50,0.25)" : "rgba(255,255,255,0.06)"}`,
          borderRadius: 16, padding: "2.5rem 2rem", transition: "all 0.4s ease", textAlign: "left",
        }}>
        <div style={{
          width: 56, height: 56, borderRadius: 12,
          background: hovered ? "rgba(200,255,50,0.15)" : "rgba(255,255,255,0.04)",
          display: "flex", alignItems: "center", justifyContent: "center",
          marginBottom: 20, transition: "all 0.3s ease", fontSize: "1.5rem"
        }}>{icon}</div>
        <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: "1.2rem", fontWeight: 700, color: "#F0F0F0", marginBottom: 10 }}>{title}</h3>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.9rem", color: "#777", lineHeight: 1.7 }}>{desc}</p>
      </div>
    </Reveal>
  );
}

function RolePill({ label, color }) {
  return (
    <span style={{
      display: "inline-block", padding: "6px 14px", borderRadius: 100,
      background: `${color}18`, border: `1px solid ${color}44`,
      fontFamily: "'DM Sans', sans-serif", fontSize: "0.75rem",
      color: color, fontWeight: 500, letterSpacing: 1, textTransform: "uppercase",
    }}>{label}</span>
  );
}

// ─── Interactive Resume Section ───
function ResumeSection() {
  const [activeTab, setActiveTab] = useState("experience");
  const [expandedCard, setExpandedCard] = useState(null);
  const [hoveredSkill, setHoveredSkill] = useState(null);

  const tabs = [
    { id: "experience", label: "Experience", icon: "⟐" },
    { id: "projects", label: "Projects", icon: "◈" },
    { id: "education", label: "Education", icon: "▲" },
    { id: "skills", label: "Skills & Tools", icon: "⌘" },
  ];

  const experience = [
    {
      title: "IT Project Manager",
      company: "Moove Cars Mobility",
      period: "Oct 2024 – Jun 2025",
      color: "#C8FF32",
      bullets: [
        "Collaborated cross-functionally with 6 partner organizations (Google, Uber, Geotab) to identify issues, analyze data, and drive improvements that reduced service downtime by 22%",
        "Translated complex technical findings into executive reports and stakeholder presentations; managed multiple priorities in a fast-paced, agile-like environment",
        "Maintained project documentation including deployment plans, risk registers, and performance dashboards using Jira",
      ],
    },
    {
      title: "Enforcement Supervisor",
      company: "SP Plus Parking",
      period: "Jul 2025 – Present",
      color: "#32FFD4",
      bullets: [
        "Directed training programs for 200+ employees across 12 sites, analyzing adoption metrics and iterating on delivery to achieve 85% adoption rate",
      ],
    },
    {
      title: "Instructional Technology Specialist",
      company: "Goodwill Industries North GA",
      period: "May 2023 – Feb 2024",
      color: "#A78BFA",
      bullets: [
        "Administered Blackboard LMS for 150+ users, identifying usability issues through user feedback and implementing improvements that enhanced the digital learning experience",
        "Developed 8+ SOPs and user guides based on workflow analysis, reducing deployment time by 25% and improving technology adoption",
        "Delivered training to 50+ staff, adapting communication to diverse audiences and championing user-centered approaches",
      ],
    },
    {
      title: "IT Support Specialist (Tier I/II)",
      company: "Goodwill Industries North GA",
      period: "Sept 2021 – May 2023",
      color: "#FF6B6B",
      bullets: [
        "Analyzed support patterns across 300+ end users, identifying trends and building structured workflows that decreased repeat incidents by 20%",
        "Created knowledge base articles and documentation empowering end users to self-solve, reducing support volume and improving satisfaction",
      ],
    },
  ];

  const projects = [
    {
      title: "SONO — AI Music Discovery",
      role: "Lead UX Researcher, UI Designer & Full-Stack Developer",
      org: "University of Georgia · Capstone · 2025–2026",
      color: "#A78BFA",
      phases: [
        { label: "Research", desc: "Defined research objectives, conducted user interviews, surveys, and usability testing to understand pain points in music recommendation systems" },
        { label: "Design", desc: "Created user personas, journey maps, and a comprehensive design system in Figma; developed high-fidelity prototypes and iterated based on usability testing feedback" },
        { label: "Development", desc: "Built the full-stack application using React (frontend) and Node.js (backend), integrating API services for mood-based AI music discovery" },
        { label: "Impact", desc: "Translated research findings directly into product features, presenting findings and recommendations to faculty and cross-functional peers" },
      ],
    },
    {
      title: "SoundCloud Redesign",
      role: "UX Researcher, UI Designer & Full-Stack Developer",
      org: "University of Georgia · Summer 2025",
      color: "#C8FF32",
      phases: [
        { label: "Research", desc: "Planned and executed user research evaluating SoundCloud's recommendation feature; conducted interviews and competitive analysis" },
        { label: "Design", desc: "Designed an improved recommendation experience in Figma based on research insights and user-centered design principles" },
        { label: "Development", desc: "Built the functional prototype using React and Node.js, implementing the redesigned recommendation flow" },
      ],
    },
    {
      title: "Blush & Co. Rebrand",
      role: "UX Researcher, Brand Designer & Frontend Developer",
      org: "University of Georgia · 2025",
      color: "#FF69B4",
      phases: [
        { label: "Research", desc: "Conducted stakeholder interviews and user research to understand brand perception, customer needs, and competitive positioning" },
        { label: "Design", desc: "Synthesized findings into a comprehensive brand identity including personas, journey maps, visual design system, and marketing collateral" },
        { label: "Development", desc: "Built the redesigned digital presence with responsive frontend implementation" },
      ],
    },
    {
      title: "Honors Academy of Excellence",
      role: "UX Researcher & Full-Stack Developer",
      org: "University of Georgia · Summer 2024",
      color: "#FFB347",
      phases: [
        { label: "Research", desc: "Conducted user research identifying pain points in the existing website and enrollment process" },
        { label: "Design", desc: "Developed wireframes and prototypes applying user-centered design principles to address identified usability issues" },
        { label: "Development", desc: "Built the production website using WordPress/PHP with custom frontend components, delivering a complete research-to-launch cycle" },
      ],
    },
    {
      title: "Pacific Northwest X-Ray",
      role: "UX Designer & Frontend Developer",
      org: "University of Georgia · 2024",
      color: "#4FC3F7",
      phases: [
        { label: "Design", desc: "Redesigned the website experience based on heuristic evaluation and user feedback, improving navigation, visual hierarchy, and information architecture" },
        { label: "Development", desc: "Developed the responsive frontend, ensuring accessibility standards and cross-device compatibility" },
      ],
    },
  ];

  const education = [
    {
      degree: "Master of Science: Emerging Media",
      school: "University of Georgia, Athens, GA",
      date: "May 2026",
      color: "#C8FF32",
      details: "Concentration: Project Management",
      coursework: ["UX Research & Design", "User-Centered Design", "UI Design", "Data Analytics", "Full-Stack Development", "Design Systems", "Digital Transformation"],
    },
    {
      degree: "Bachelor of Science: Digital Communications & Multimedia",
      school: "Georgia Southern University, Statesboro, GA",
      date: "May 2020",
      color: "#32FFD4",
      details: null,
      coursework: [],
    },
  ];

  const skillCategories = [
    {
      label: "UX Research",
      color: "#C8FF32",
      items: ["User Interviews", "Usability Testing", "Surveys", "Competitive Analysis", "Heuristic Evaluation", "Journey Mapping", "Personas", "Affinity Diagramming"],
    },
    {
      label: "UI/UX Design",
      color: "#A78BFA",
      items: ["Figma", "Wireframing", "Prototyping", "Design Systems", "Adobe Creative Suite", "Information Architecture", "Visual Design", "Responsive Design"],
    },
    {
      label: "Frontend",
      color: "#32FFD4",
      items: ["React", "JavaScript (ES6+)", "HTML5", "CSS3", "Responsive Web Design", "Component Architecture", "Tailwind CSS"],
    },
    {
      label: "Backend",
      color: "#FF6B6B",
      items: ["Node.js", "WordPress/PHP", "RESTful APIs", "Express.js", "MongoDB", "PostgreSQL", "Server-Side Rendering"],
    },
    {
      label: "Tools & Workflow",
      color: "#FFB347",
      items: ["Git/GitHub", "Jira", "Microsoft Office Suite", "Agile/Scrum", "CI/CD Basics", "Docker", "AWS"],
    },
  ];

  const toggleCard = (id) => setExpandedCard(expandedCard === id ? null : id);

  return (
    <section id="resume" style={{ padding: "8rem 2rem", maxWidth: 1100, margin: "0 auto", position: "relative" }}>
      <div style={{ position: "absolute", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(50,255,212,0.06) 0%, transparent 70%)", top: "10%", left: "-15%", filter: "blur(80px)", pointerEvents: "none" }} />

      <SectionHeader label="Résumé" title="Background &" accent="Experience" />
      <Reveal delay={0.15}>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "1.05rem", color: "#777", lineHeight: 1.8, marginBottom: 40, marginTop: -32, maxWidth: 600 }}>
          Click through tabs to explore my professional background. Expand any card for full details.
        </p>
      </Reveal>

      {/* Tab Bar */}
      <Reveal delay={0.2}>
        <div style={{ display: "flex", gap: 4, marginBottom: 40, background: "rgba(255,255,255,0.02)", borderRadius: 14, padding: 4, border: "1px solid rgba(255,255,255,0.06)" }}>
          {tabs.map((tab) => (
            <button key={tab.id} onClick={() => { setActiveTab(tab.id); setExpandedCard(null); }}
              style={{
                flex: 1, padding: "14px 20px", border: "none", borderRadius: 10, cursor: "pointer",
                fontFamily: "'DM Sans', sans-serif", fontSize: "0.85rem", fontWeight: 600,
                letterSpacing: 1, textTransform: "uppercase",
                background: activeTab === tab.id ? "rgba(200,255,50,0.12)" : "transparent",
                color: activeTab === tab.id ? "#C8FF32" : "#666",
                transition: "all 0.3s ease",
                display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
              }}>
              <span style={{ fontSize: "1rem" }}>{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>
      </Reveal>

      {/* ─── Experience Tab ─── */}
      {activeTab === "experience" && (
        <div style={{ position: "relative", paddingLeft: 32 }}>
          {/* Timeline line */}
          <div style={{ position: "absolute", left: 7, top: 8, bottom: 8, width: 2, background: "linear-gradient(to bottom, #C8FF32, #A78BFA, #32FFD4, transparent)", borderRadius: 2 }} />

          {experience.map((job, i) => {
            const isExpanded = expandedCard === `exp-${i}`;
            return (
              <Reveal key={i} delay={i * 0.1}>
                <div style={{ marginBottom: 20, position: "relative" }}>
                  {/* Timeline dot */}
                  <div style={{
                    position: "absolute", left: -28, top: 24, width: 14, height: 14, borderRadius: "50%",
                    background: isExpanded ? job.color : "#0A0A0A",
                    border: `2px solid ${job.color}`,
                    transition: "all 0.3s ease", zIndex: 2,
                    boxShadow: isExpanded ? `0 0 12px ${job.color}66` : "none",
                  }} />

                  <div onClick={() => toggleCard(`exp-${i}`)} style={{
                    background: isExpanded ? "rgba(200,255,50,0.03)" : "rgba(255,255,255,0.02)",
                    border: `1px solid ${isExpanded ? `${job.color}33` : "rgba(255,255,255,0.06)"}`,
                    borderRadius: 16, padding: "1.5rem 2rem", cursor: "pointer",
                    transition: "all 0.4s ease",
                  }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                      <div>
                        <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: "1.25rem", fontWeight: 700, color: "#F0F0F0", marginBottom: 4 }}>{job.title}</h3>
                        <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.95rem", color: job.color, fontWeight: 500 }}>{job.company}</div>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: 12, flexShrink: 0 }}>
                        <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8rem", color: "#666", letterSpacing: 1 }}>{job.period}</span>
                        <div style={{
                          width: 28, height: 28, borderRadius: 8,
                          background: isExpanded ? `${job.color}22` : "rgba(255,255,255,0.04)",
                          display: "flex", alignItems: "center", justifyContent: "center",
                          transition: "all 0.3s ease",
                        }}>
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={isExpanded ? job.color : "#666"} strokeWidth="2.5"
                            style={{ transform: isExpanded ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.3s ease" }}>
                            <path d="M6 9l6 6 6-6" />
                          </svg>
                        </div>
                      </div>
                    </div>

                    <div style={{
                      maxHeight: isExpanded ? 400 : 0, overflow: "hidden",
                      transition: "max-height 0.5s ease, opacity 0.4s ease, margin 0.4s ease",
                      opacity: isExpanded ? 1 : 0, marginTop: isExpanded ? 16 : 0,
                    }}>
                      <div style={{ width: "100%", height: 1, background: "rgba(255,255,255,0.06)", marginBottom: 16 }} />
                      {job.bullets.map((b, j) => (
                        <div key={j} style={{ display: "flex", gap: 12, marginBottom: 10 }}>
                          <div style={{ width: 5, height: 5, borderRadius: "50%", background: job.color, flexShrink: 0, marginTop: 8 }} />
                          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.9rem", color: "#999", lineHeight: 1.7 }}>{b}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      )}

      {/* ─── Projects Tab ─── */}
      {activeTab === "projects" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {projects.map((proj, i) => {
            const isExpanded = expandedCard === `proj-${i}`;
            return (
              <Reveal key={i} delay={i * 0.08}>
                <div onClick={() => toggleCard(`proj-${i}`)} style={{
                  background: isExpanded ? "rgba(200,255,50,0.03)" : "rgba(255,255,255,0.02)",
                  border: `1px solid ${isExpanded ? `${proj.color}33` : "rgba(255,255,255,0.06)"}`,
                  borderRadius: 16, padding: "1.5rem 2rem", cursor: "pointer",
                  transition: "all 0.4s ease", position: "relative", overflow: "hidden",
                }}>
                  <div style={{ position: "absolute", top: 0, left: 0, width: isExpanded ? "100%" : "0%", height: 2, background: proj.color, transition: "width 0.5s ease" }} />

                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <div>
                      <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: "1.25rem", fontWeight: 700, color: "#F0F0F0", marginBottom: 4 }}>{proj.title}</h3>
                      <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.9rem", color: proj.color, fontWeight: 500, marginBottom: 2 }}>{proj.role}</div>
                      <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8rem", color: "#666" }}>{proj.org}</div>
                    </div>
                    <div style={{
                      width: 28, height: 28, borderRadius: 8,
                      background: isExpanded ? `${proj.color}22` : "rgba(255,255,255,0.04)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      transition: "all 0.3s ease", flexShrink: 0,
                    }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={isExpanded ? proj.color : "#666"} strokeWidth="2.5"
                        style={{ transform: isExpanded ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.3s ease" }}>
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                    </div>
                  </div>

                  <div style={{
                    maxHeight: isExpanded ? 600 : 0, overflow: "hidden",
                    transition: "max-height 0.5s ease, opacity 0.4s ease, margin 0.4s ease",
                    opacity: isExpanded ? 1 : 0, marginTop: isExpanded ? 16 : 0,
                  }}>
                    <div style={{ width: "100%", height: 1, background: "rgba(255,255,255,0.06)", marginBottom: 16 }} />
                    <div style={{ display: "grid", gridTemplateColumns: `repeat(${Math.min(proj.phases.length, 4)}, 1fr)`, gap: 12 }}>
                      {proj.phases.map((phase, j) => (
                        <div key={j} style={{
                          padding: "1rem", background: `${proj.color}08`,
                          border: `1px solid ${proj.color}15`, borderRadius: 12,
                        }}>
                          <div style={{
                            fontFamily: "'DM Sans', sans-serif", fontSize: "0.65rem",
                            textTransform: "uppercase", letterSpacing: 2, color: proj.color,
                            marginBottom: 8, fontWeight: 600,
                          }}>{phase.label}</div>
                          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.85rem", color: "#999", lineHeight: 1.6 }}>{phase.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      )}

      {/* ─── Education Tab ─── */}
      {activeTab === "education" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {education.map((edu, i) => (
            <Reveal key={i} delay={i * 0.12}>
              <div style={{
                background: "rgba(255,255,255,0.02)",
                border: `1px solid ${edu.color}22`,
                borderRadius: 20, padding: "2.5rem", position: "relative", overflow: "hidden",
              }}>
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg, ${edu.color}, transparent)` }} />

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
                  <div>
                    <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: "1.5rem", fontWeight: 700, color: "#F0F0F0", marginBottom: 8 }}>{edu.degree}</h3>
                    <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "1rem", color: "#999" }}>{edu.school}</div>
                    {edu.details && <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.9rem", color: "#777", marginTop: 6, fontStyle: "italic" }}>{edu.details}</div>}
                  </div>
                  <span style={{
                    fontFamily: "'Syne', sans-serif", fontSize: "1rem", fontWeight: 700, color: edu.color,
                    padding: "6px 16px", background: `${edu.color}15`, borderRadius: 100,
                    border: `1px solid ${edu.color}33`, whiteSpace: "nowrap",
                  }}>{edu.date}</span>
                </div>

                {edu.coursework.length > 0 && (
                  <>
                    <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.7rem", textTransform: "uppercase", letterSpacing: 3, color: edu.color, marginBottom: 12, marginTop: 16 }}>Relevant Coursework</div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                      {edu.coursework.map((c, j) => (
                        <span key={j} style={{
                          fontFamily: "'DM Sans', sans-serif", fontSize: "0.8rem",
                          padding: "6px 14px", borderRadius: 8,
                          background: `${edu.color}10`, border: `1px solid ${edu.color}22`,
                          color: "#CCC", transition: "all 0.3s ease",
                        }}>{c}</span>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      )}

      {/* ─── Skills Tab ─── */}
      {activeTab === "skills" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          {skillCategories.map((cat, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
                  <div style={{ width: 32, height: 2, background: cat.color, borderRadius: 2 }} />
                  <span style={{
                    fontFamily: "'DM Sans', sans-serif", fontSize: "0.75rem",
                    textTransform: "uppercase", letterSpacing: 3, color: cat.color, fontWeight: 600,
                  }}>{cat.label}</span>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                  {cat.items.map((skill, j) => {
                    const key = `${i}-${j}`;
                    const isHovered = hoveredSkill === key;
                    return (
                      <span key={j}
                        onMouseEnter={() => setHoveredSkill(key)}
                        onMouseLeave={() => setHoveredSkill(null)}
                        style={{
                          fontFamily: "'DM Sans', sans-serif", fontSize: "0.85rem",
                          padding: "10px 20px", borderRadius: 10, cursor: "default",
                          background: isHovered ? `${cat.color}18` : "rgba(255,255,255,0.02)",
                          border: `1px solid ${isHovered ? `${cat.color}44` : "rgba(255,255,255,0.06)"}`,
                          color: isHovered ? cat.color : "#AAA",
                          transition: "all 0.3s ease",
                          transform: isHovered ? "translateY(-2px)" : "translateY(0)",
                          boxShadow: isHovered ? `0 4px 15px ${cat.color}15` : "none",
                        }}>{skill}</span>
                    );
                  })}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      )}

      {/* Download CTA */}
      <Reveal delay={0.3}>
        <div style={{ textAlign: "center", marginTop: 56, padding: "2rem", background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 16 }}>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.95rem", color: "#888", marginBottom: 16 }}>Want the full document?</p>
          <a href="mailto:fordhamjamar@gmail.com?subject=Resume%20Request" style={{
            fontFamily: "'DM Sans', sans-serif", fontSize: "0.85rem", fontWeight: 600,
            padding: "12px 32px", background: "#C8FF32", color: "#0A0A0A",
            border: "none", borderRadius: 100, cursor: "pointer", textDecoration: "none",
            display: "inline-flex", alignItems: "center", gap: 8,
            boxShadow: "0 0 25px rgba(200,255,50,0.2)",
          }}>
            Request Full Resume
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M7 17L17 7M17 7H7M17 7V17" /></svg>
          </a>
        </div>
      </Reveal>
    </section>
  );
}

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("home");
  const [scrollY, setScrollY] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const link = document.createElement("link");
    link.href = "https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500;700&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
    const handleScroll = () => {
      setScrollY(window.scrollY);
      const sectionEls = SECTIONS.map((id) => document.getElementById(id));
      for (let i = sectionEls.length - 1; i >= 0; i--) {
        if (sectionEls[i] && sectionEls[i].getBoundingClientRect().top <= 200) {
          setActiveSection(SECTIONS[i]);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const caseStudies = [
    {
      title: "SONO — AI Music Discovery",
      description: "Full case study on designing and building a mood-based music discovery experience. Covers UX research, AI personalization, Spotify integration, and the iterative design process.",
      tags: ["AI", "UX Design", "Capstone"],
      href: "https://medium.com/@saintceo/sono-ai-music-discovery-site-9f07b5c8df8f",
    },
    {
      title: "Designing a Mood-Based Music Experience",
      description: "Deep dive into the UX process behind SONO — from brand redesign warm-up to mood-based discovery, covering research methods, user testing, and design decisions.",
      tags: ["UX Research", "Interaction Design"],
      href: "https://medium.com/@saintceo/designing-a-mood-based-music-discovery-experience-5fd063c07d6b",
    },
    {
      title: "SONO Design System — Brand Identity",
      description: "Building SONO's design system from scratch — logo identity, usage standards, color systems, typography, and component documentation.",
      tags: ["Design Systems", "Branding"],
      href: "https://medium.com/@saintceo/design-system-case-study-sono-brand-identity-7013e-900729890b38",
    },
    {
      title: "Rebranding Blush & Co.",
      description: "End-to-end rebrand for a small business, covering research, brand strategy, visual identity overhaul, and digital presence redesign.",
      tags: ["Branding", "UX/UI"],
      href: "https://medium.com/@saintceo/final-project-case-study-rebranding-blush-co-7fe547837b81",
    },
    {
      title: "Website Redesign — Pacific Northwest X-Ray",
      description: "Landing page redesign bringing clarity, credibility, and modern appeal to a legacy brand in the medical imaging space.",
      tags: ["Web Design", "Frontend"],
      href: "https://medium.com/@saintceo/project-overview-website-redesign-pacific-northwest-x-ray-inc-344d8dff01b7",
    },
    {
      title: "Redesigning SoundCloud's Recommendations",
      description: "UX exploration reimagining how SoundCloud surfaces music through improved recommendation algorithms and interface patterns.",
      tags: ["UX Design", "Development"],
      href: "https://medium.com/@saintceo/redesigning-soundclouds-recommendation-feature-284361479daa",
    },
    {
      title: "Honors Academy of Excellence — Digital CX",
      description: "Redesigning the complete digital customer experience for an education organization, from user research to final implementation.",
      tags: ["CX Design", "Development"],
      href: "https://medium.com/@saintceo/redesigning-digital-customer-experience-for-honors-academy-of-excellence-b2bb279263a0",
    },
    {
      title: "The Art of Tailoring — Storytelling Through Design",
      description: "Exploring the intersection of fashion craftsmanship and digital design, bridging traditional tailoring expertise with new media practices.",
      tags: ["Storytelling", "Creative"],
      href: "https://medium.com/@saintceo/the-art-of-tailoring-1b944cac07b1",
    },
  ];

  const services = [
    { icon: "◎", title: "UX/UI Design", desc: "User-centered design from research through high-fidelity prototypes. Wireframing, interaction design, and design systems that ship." },
    { icon: "⟐", title: "User Research", desc: "Qualitative and quantitative methods — interviews, usability testing, surveys, and heuristic evaluations grounded in real user needs." },
    { icon: "⌘", title: "Frontend Development", desc: "Pixel-perfect React, Next.js, and modern CSS. Component architecture, animations, accessibility, and performance optimization." },
    { icon: "⚡", title: "Backend Development", desc: "Node.js, Express, MongoDB, PostgreSQL — RESTful APIs, authentication, database design, and server architecture." },
    { icon: "◈", title: "Full Stack Applications", desc: "End-to-end product development from concept to deployment. CI/CD pipelines, cloud infrastructure, and production code." },
    { icon: "▲", title: "Creative Technology", desc: "Interactive experiences blending design and code — motion graphics, generative art, and experimental interfaces." },
  ];

  const skills = [
    "React", "Next.js", "Node.js", "TypeScript", "JavaScript", "Python",
    "Figma", "Adobe XD", "MongoDB", "PostgreSQL", "Express.js", "REST APIs",
    "GraphQL", "Tailwind CSS", "Git", "AWS", "Docker",
    "Usability Testing", "A/B Testing", "Wireframing", "Prototyping",
    "User Interviews", "Heuristic Evaluation", "Affinity Mapping", "Spotify API",
  ];

  return (
    <div style={{ background: "#0A0A0A", color: "#F0F0F0", minHeight: "100vh", overflowX: "hidden" }}>
      <CursorDot />
      <div style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none", opacity: 0.03, backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")` }} />
      <div style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none", opacity: 0.04, backgroundImage: "linear-gradient(rgba(200,255,50,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(200,255,50,0.1) 1px, transparent 1px)", backgroundSize: "80px 80px" }} />

      {/* NAV */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, padding: "1.2rem 2.5rem",
        background: scrollY > 50 ? "rgba(10,10,10,0.85)" : "transparent",
        backdropFilter: scrollY > 50 ? "blur(20px)" : "none", transition: "all 0.4s ease",
        display: "flex", justifyContent: "space-between", alignItems: "center",
      }}>
        <div onClick={() => scrollTo("home")} style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 10 }}>
          <svg width="36" height="36" viewBox="0 0 110 110" style={{ borderRadius: 8, flexShrink: 0 }}>
              <rect width="110" height="110" rx="14" fill="#C8FF32"/>
              <path d="M60 22 L60 78 Q60 90 48 90 L34 90 Q26 90 26 80" fill="none" stroke="#0A0A0A" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round"/>
              <line x1="60" y1="22" x2="84" y2="22" stroke="#0A0A0A" strokeWidth="11" strokeLinecap="round"/>
              <line x1="60" y1="50" x2="78" y2="50" stroke="#0A0A0A" strokeWidth="11" strokeLinecap="round"/>
            </svg>
          <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "1.1rem", color: "#F0F0F0" }}>Jamar Fordham</span>
        </div>
        <div style={{ display: "flex", gap: 28, alignItems: "center" }} className="nav-sections">
          {SECTIONS.map((s) => (
            <span key={s} onClick={() => scrollTo(s)} style={{
              fontFamily: "'DM Sans', sans-serif", fontSize: "0.8rem", textTransform: "uppercase",
              letterSpacing: 2, color: activeSection === s ? "#C8FF32" : "#777",
              cursor: "pointer", transition: "color 0.3s ease", position: "relative",
            }}>
              {s === "sono" ? "SONO" : s}
              {activeSection === s && <div style={{ position: "absolute", bottom: -6, left: "50%", transform: "translateX(-50%)", width: 4, height: 4, borderRadius: "50%", background: "#C8FF32" }} />}
            </span>
          ))}
        </div>
        <div onClick={() => setIsMenuOpen(!isMenuOpen)} className="hamburger" style={{ cursor: "pointer", display: "none" }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#F0F0F0" strokeWidth="2">
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
        </div>
      </nav>

      {isMenuOpen && (
        <div className="mobile-menu" style={{
          position: "fixed", top: 60, left: 0, right: 0, zIndex: 99,
          background: "rgba(10,10,10,0.95)", backdropFilter: "blur(20px)",
          padding: "1rem 1.2rem", display: "flex", flexDirection: "column", gap: 16,
        }}>
          {SECTIONS.map((s) => (
            <span key={s} onClick={() => { scrollTo(s); setIsMenuOpen(false); }} style={{
              fontFamily: "'DM Sans', sans-serif", fontSize: "0.9rem", textTransform: "uppercase",
              letterSpacing: 2, color: activeSection === s ? "#C8FF32" : "#F0F0F0",
              cursor: "pointer", transition: "color 0.3s ease", padding: "0.5rem 0",
            }}>
              {s === "sono" ? "SONO" : s}
            </span>
          ))}
        </div>
      )}

      {/* HERO */}
      <section id="home" style={{ minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", position: "relative", padding: "0 2rem", textAlign: "center" }}>
        <div style={{ position: "absolute", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(200,255,50,0.08) 0%, transparent 70%)", top: "10%", left: "-10%", filter: "blur(60px)", animation: "float 8s ease-in-out infinite" }} />
        <div style={{ position: "absolute", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(50,255,212,0.06) 0%, transparent 70%)", bottom: "10%", right: "-5%", filter: "blur(60px)", animation: "float 10s ease-in-out infinite reverse" }} />
        <Reveal>
          <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: 6, color: "#C8FF32", marginBottom: 24, display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 40, height: 1, background: "#C8FF32" }} />
            UX Designer · Full Stack Developer · Creative Technologist
            <div style={{ width: 40, height: 1, background: "#C8FF32" }} />
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(2.5rem, 7vw, 6rem)", fontWeight: 800, lineHeight: 1.05, margin: "0 auto", maxWidth: 900, background: "linear-gradient(135deg, #F0F0F0 0%, #C8FF32 50%, #32FFD4 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
            Crafting Digital<br />Experiences That<br />Matter
          </h1>
        </Reveal>
        <Reveal delay={0.3}>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "1.15rem", color: "#888", lineHeight: 1.8, maxWidth: 560, margin: "2rem auto 2.5rem" }}>
            I bridge the gap between design and engineering — building interfaces
            that are researched, designed, and developed with intention from pixel to production.
          </p>
        </Reveal>
        <Reveal delay={0.45}>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap", justifyContent: "center" }}>
            <button onClick={() => scrollTo("sono")} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.9rem", fontWeight: 600, padding: "14px 36px", background: "#C8FF32", color: "#0A0A0A", border: "none", borderRadius: 100, cursor: "pointer", transition: "transform 0.3s ease, box-shadow 0.3s ease", boxShadow: "0 0 30px rgba(200,255,50,0.2)" }}
              onMouseEnter={(e) => { e.target.style.transform = "scale(1.05)"; e.target.style.boxShadow = "0 0 50px rgba(200,255,50,0.35)"; }}
              onMouseLeave={(e) => { e.target.style.transform = "scale(1)"; e.target.style.boxShadow = "0 0 30px rgba(200,255,50,0.2)"; }}
            >View My Capstone</button>
            <button onClick={() => scrollTo("work")} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.9rem", fontWeight: 500, padding: "14px 36px", background: "transparent", color: "#F0F0F0", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 100, cursor: "pointer", transition: "all 0.3s ease" }}
              onMouseEnter={(e) => { e.target.style.borderColor = "rgba(200,255,50,0.4)"; e.target.style.color = "#C8FF32"; }}
              onMouseLeave={(e) => { e.target.style.borderColor = "rgba(255,255,255,0.15)"; e.target.style.color = "#F0F0F0"; }}
            >Case Studies</button>
          </div>
        </Reveal>
        <div style={{ position: "absolute", bottom: 40, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 8, animation: "bounce 2s ease-in-out infinite" }}>
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.7rem", color: "#555", letterSpacing: 3, textTransform: "uppercase" }}>Scroll</span>
          <div style={{ width: 1, height: 40, background: "linear-gradient(to bottom, #555, transparent)" }} />
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" style={{ padding: "8rem 2rem", maxWidth: 1100, margin: "0 auto" }}>
        <SectionHeader label="About Me" title="Design Meets" accent="Engineering" />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "start" }}>
          <div>
            <Reveal delay={0.15}>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "1.05rem", color: "#999", lineHeight: 1.9, marginBottom: 20 }}>
                I'm Jamar Fordham — a multidisciplinary designer and developer based in
                Atlanta, currently completing my Master's in Emerging Media at UGA. I build
                at the intersection of user experience, visual design, and full-stack engineering.
              </p>
            </Reveal>
            <Reveal delay={0.25}>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "1.05rem", color: "#999", lineHeight: 1.9, marginBottom: 32 }}>
                My approach starts with research — understanding users through interviews,
                testing, and data — then translating those insights into interfaces that are
                both beautiful and functional. I care about the entire stack, from database schema to motion design.
              </p>
            </Reveal>
            <Reveal delay={0.35}>
              <div style={{ display: "flex", flexWrap: "wrap" }}>
                {skills.map((s, i) => <SkillTag key={i} label={s} />)}
              </div>
            </Reveal>
          </div>
          <div>
            <Reveal delay={0.2}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
                <Counter end={30} suffix="+" label="Projects Delivered" />
                <Counter end={4} suffix="+" label="Years Experience" />
                <Counter end={8} suffix="+" label="UX Case Studies" />
                <Counter end={100} suffix="%" label="Passion Driven" />
              </div>
            </Reveal>
            <Reveal delay={0.35}>
              <div style={{ marginTop: 40, padding: "2rem", background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 16 }}>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.7rem", textTransform: "uppercase", letterSpacing: 3, color: "#C8FF32", marginBottom: 12 }}>Education</div>
                <div style={{ fontFamily: "'Syne', sans-serif", fontSize: "1.1rem", fontWeight: 700, color: "#F0F0F0" }}>M.A. Emerging Media</div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.9rem", color: "#777", marginTop: 4 }}>University of Georgia · New Media Institute · 2026</div>
                <div style={{ width: "100%", height: 1, background: "rgba(255,255,255,0.06)", margin: "16px 0" }} />
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.7rem", textTransform: "uppercase", letterSpacing: 3, color: "#32FFD4", marginBottom: 12 }}>Focus Areas</div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.9rem", color: "#999", lineHeight: 1.8 }}>
                  Human-Computer Interaction · Digital Product Design · UX Research Methods · Creative Technology · Mass Communication
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" style={{ padding: "8rem 2rem", maxWidth: 1100, margin: "0 auto" }}>
        <SectionHeader label="What I Do" title="Services &" accent="Expertise" />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
          {services.map((s, i) => <ServiceCard key={i} {...s} index={i} />)}
        </div>
      </section>

      {/* SONO CAPSTONE SPOTLIGHT */}
      <section id="sono" style={{ padding: "8rem 2rem", position: "relative" }}>
        <div style={{ position: "absolute", width: 600, height: 600, borderRadius: "50%", background: "radial-gradient(circle, rgba(167,139,250,0.08) 0%, transparent 70%)", top: "0%", right: "-10%", filter: "blur(80px)", pointerEvents: "none" }} />
        <div style={{ maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 1 }}>
          <SectionHeader label="Featured Capstone" title="" accent="SONO" accentColor="#A78BFA" />

          <Reveal delay={0.15}>
            <div style={{
              background: "linear-gradient(135deg, rgba(167,139,250,0.06) 0%, rgba(200,255,50,0.02) 100%)",
              border: "1px solid rgba(167,139,250,0.15)", borderRadius: 24, padding: "3.5rem",
              position: "relative", overflow: "hidden",
            }}>
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: "linear-gradient(90deg, #A78BFA, #C8FF32, #32FFD4)" }} />

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3rem", alignItems: "start" }}>
                <div>
                  <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
                    <RolePill label="AI" color="#A78BFA" />
                    <RolePill label="UX Design" color="#C8FF32" />
                    <RolePill label="Backend Dev" color="#32FFD4" />
                    <RolePill label="Graphic Design" color="#FF6B6B" />
                  </div>

                  <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "2.8rem", fontWeight: 800, lineHeight: 1.1, marginBottom: 8 }}>
                    <span style={{ color: "#A78BFA" }}>SONO</span>
                  </h2>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "1.1rem", color: "#AAA", fontStyle: "italic", marginBottom: 20 }}>
                    AI-Powered Music Discovery
                  </p>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "1rem", color: "#999", lineHeight: 1.8, marginBottom: 24 }}>
                    SONO is a mood-based music discovery experience built as my Masters capstone at UGA's New Media Institute.
                    It learns your listening habits and emotional state to deliver personalized recommendations that evolve with you.
                    The platform integrates with Spotify and uses AI to detect emotional tone, matching listeners with the perfect soundtrack.
                  </p>

                  <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                    <a href="https://projects.nmi.cool/2026/em/sono/" target="_blank" rel="noopener noreferrer"
                      style={{
                        fontFamily: "'DM Sans', sans-serif", fontSize: "0.85rem", fontWeight: 600,
                        padding: "12px 28px", background: "#A78BFA", color: "#0A0A0A",
                        border: "none", borderRadius: 100, cursor: "pointer", textDecoration: "none",
                        display: "inline-flex", alignItems: "center", gap: 8,
                        boxShadow: "0 0 25px rgba(167,139,250,0.25)",
                      }}>
                      View Capstone Page
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M7 17L17 7M17 7H7M17 7V17" /></svg>
                    </a>
                    <a href="https://hanniekwak.com/sono/" target="_blank" rel="noopener noreferrer"
                      style={{
                        fontFamily: "'DM Sans', sans-serif", fontSize: "0.85rem", fontWeight: 500,
                        padding: "12px 28px", background: "transparent", color: "#A78BFA",
                        border: "1px solid rgba(167,139,250,0.3)", borderRadius: 100,
                        cursor: "pointer", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 8,
                      }}>
                      Live SONO Site
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M7 17L17 7M17 7H7M17 7V17" /></svg>
                    </a>
                    <a href="https://github.com/hannah2520/SONO" target="_blank" rel="noopener noreferrer"
                      style={{
                        fontFamily: "'DM Sans', sans-serif", fontSize: "0.85rem", fontWeight: 500,
                        padding: "12px 28px", background: "transparent", color: "#999",
                        border: "1px solid rgba(255,255,255,0.1)", borderRadius: 100,
                        cursor: "pointer", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 8,
                      }}>
                      GitHub Repo
                    </a>
                  </div>
                </div>

                <div>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.7rem", textTransform: "uppercase", letterSpacing: 3, color: "#A78BFA", marginBottom: 16 }}>My Role</div>
                  <div style={{ padding: "1.5rem", background: "rgba(167,139,250,0.06)", border: "1px solid rgba(167,139,250,0.1)", borderRadius: 12, marginBottom: 24 }}>
                    <div style={{ fontFamily: "'Syne', sans-serif", fontSize: "1.1rem", fontWeight: 700, color: "#F0F0F0", marginBottom: 8 }}>Backend Developer & Graphic Designer</div>
                    <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.9rem", color: "#888", lineHeight: 1.7 }}>
                      Built the server-side architecture, API integrations, and Spotify auth flow.
                      Led graphic design for the brand identity, poster, and promotional materials.
                    </p>
                  </div>

                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.7rem", textTransform: "uppercase", letterSpacing: 3, color: "#32FFD4", marginBottom: 16 }}>Key Features</div>
                  {[
                    { icon: "🎭", label: "Mood-Based Discovery", desc: "AI detects emotional tone to match music" },
                    { icon: "✦", label: "Personalized Experiences", desc: "Dynamic UI adapts uniquely to each user" },
                    { icon: "🧠", label: "Smart Recommendations", desc: "Learns listening habits over time" },
                    { icon: "📊", label: "Listening Insights", desc: "Mood calendar, trends, and badges" },
                  ].map((f, i) => (
                    <div key={i} style={{ display: "flex", gap: 14, alignItems: "flex-start", padding: "12px 0", borderBottom: i < 3 ? "1px solid rgba(255,255,255,0.04)" : "none" }}>
                      <span style={{ fontSize: "1.2rem", flexShrink: 0, marginTop: 2 }}>{f.icon}</span>
                      <div>
                        <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.95rem", fontWeight: 600, color: "#F0F0F0" }}>{f.label}</div>
                        <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.85rem", color: "#777", marginTop: 2 }}>{f.desc}</div>
                      </div>
                    </div>
                  ))}
                  <div style={{ marginTop: 20, display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {["Node.js", "Spotify API", "AI/ML", "Figma", "React", "Express", "MongoDB"].map((t, i) => (
                      <span key={i} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.7rem", padding: "4px 10px", background: "rgba(167,139,250,0.1)", borderRadius: 6, color: "#A78BFA" }}>{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CASE STUDIES */}
      <section id="work" style={{ padding: "8rem 2rem", maxWidth: 1100, margin: "0 auto" }}>
        <SectionHeader label="Case Studies" title="Selected" accent="Work" />
        <Reveal delay={0.15}>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "1.05rem", color: "#777", lineHeight: 1.8, marginBottom: 40, marginTop: -32, maxWidth: 600 }}>
            Each project links to a full case study on Medium — covering research, process, design decisions, and outcomes.
          </p>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
          {caseStudies.map((cs, i) => <CaseStudyCard key={i} {...cs} index={i} />)}
        </div>
        <Reveal delay={0.3}>
          <div style={{ textAlign: "center", marginTop: 48 }}>
            <a href="https://medium.com/@saintceo" target="_blank" rel="noopener noreferrer" style={{
              fontFamily: "'DM Sans', sans-serif", fontSize: "0.9rem", fontWeight: 500,
              padding: "14px 36px", background: "transparent", color: "#C8FF32",
              border: "1px solid rgba(200,255,50,0.25)", borderRadius: 100,
              cursor: "pointer", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 8,
            }}>
              View All Writing on Medium
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M7 17L17 7M17 7H7M17 7V17" /></svg>
            </a>
          </div>
        </Reveal>
      </section>

      {/* INTERACTIVE RESUME */}
      <ResumeSection />

      {/* CONTACT */}
      <section id="contact" style={{ padding: "8rem 2rem", maxWidth: 800, margin: "0 auto", textAlign: "center" }}>
        <Reveal>
          <div style={{ display: "flex", alignItems: "center", gap: 16, justifyContent: "center", marginBottom: 20 }}>
            <div style={{ width: 60, height: 1, background: "#C8FF32" }} />
            <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: 4, color: "#C8FF32" }}>Get In Touch</span>
            <div style={{ width: 60, height: 1, background: "#C8FF32" }} />
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "3rem", fontWeight: 800, lineHeight: 1.15, marginBottom: 20 }}>
            Let's Build Something<br /><span style={{ color: "#C8FF32" }}>Together</span>
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "1.1rem", color: "#888", lineHeight: 1.8, marginBottom: 40, maxWidth: 500, margin: "0 auto 40px" }}>
            Currently open to freelance projects, full-time roles, and creative collaborations. Let's talk about your next idea.
          </p>
        </Reveal>
        <Reveal delay={0.3}>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <a href="mailto:fordhamjamar@gmail.com" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.9rem", fontWeight: 600, padding: "16px 40px", background: "#C8FF32", color: "#0A0A0A", border: "none", borderRadius: 100, cursor: "pointer", textDecoration: "none", boxShadow: "0 0 30px rgba(200,255,50,0.2)", display: "inline-block" }}>Say Hello →</a>
            <a href="https://medium.com/@saintceo" target="_blank" rel="noopener noreferrer" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.9rem", fontWeight: 500, padding: "16px 40px", background: "transparent", color: "#F0F0F0", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 100, cursor: "pointer", textDecoration: "none", display: "inline-block" }}>Read My Writing</a>
          </div>
        </Reveal>
        <Reveal delay={0.4}>
          <div style={{ display: "flex", justifyContent: "center", gap: 24, marginTop: 60 }}>
            {[
              { label: "LinkedIn", href: "#" },
              { label: "GitHub", href: "https://github.com/hannah2520/SONO" },
              { label: "Medium", href: "https://medium.com/@saintceo" },
              { label: "Dribbble", href: "#" },
            ].map((link, i) => (
              <a key={i} href={link.href} target="_blank" rel="noopener noreferrer" style={{
                fontFamily: "'DM Sans', sans-serif", fontSize: "0.8rem", textTransform: "uppercase",
                letterSpacing: 2, color: "#666", textDecoration: "none", transition: "color 0.3s ease",
              }}
                onMouseEnter={(e) => e.target.style.color = "#C8FF32"}
                onMouseLeave={(e) => e.target.style.color = "#666"}
              >{link.label}</a>
            ))}
          </div>
        </Reveal>
      </section>

      <footer style={{ padding: "3rem 2rem", textAlign: "center", borderTop: "1px solid rgba(255,255,255,0.04)" }}>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8rem", color: "#444" }}>© 2026 Jamar Fordham · Designed & Developed with intention</p>
      </footer>

      <style>{`
        @keyframes float { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-30px); } }
        @keyframes bounce { 0%, 100% { transform: translateX(-50%) translateY(0); } 50% { transform: translateX(-50%) translateY(10px); } }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        ::selection { background: rgba(200,255,50,0.3); color: #fff; }
        @media (max-width: 768px) {
          section { padding: 4rem 1.2rem !important; }
          div[style*="grid-template-columns: repeat(3"] { grid-template-columns: 1fr !important; }
          div[style*="grid-template-columns: 1fr 1fr"] { grid-template-columns: 1fr !important; }
          nav { padding: 1rem 1.2rem !important; }
          .nav-sections { display: none !important; }
          .hamburger { display: block !important; }
        }
      `}</style>
    </div>
  );
}
