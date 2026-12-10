// All site copy lives here so it is easy to edit without touching layout code.

export const PROFILE = {
  name: "Jamar Fordham",
  role: "Instructional Designer & LMS Administrator",
  headline: "I build training people finish, and run the LMS that delivers it.",
  intro:
    "I design interactive learning, administer learning management systems, and turn training data into decisions. My background spans instructional technology, LMS administration, project management and front-end development, so I can take a training from needs analysis to a SCORM package to a reporting dashboard.",
  email: "fordhamjamar@gmail.com",
  links: [
    { label: "Medium", href: "https://medium.com/@saintceo" },
    { label: "GitHub", href: "https://github.com/Saintdawg" },
  ],
  location: "Stone Mountain, Georgia",
};

export const STATS = [
  { n: "270+", label: "learners administered in Absorb LMS" },
  { n: "17", label: "regional workforce areas served" },
  { n: "200+", label: "employees trained across 12 sites" },
  { n: "25%", label: "faster deployment from SOPs and guides" },
];

export const HIGHLIGHTS = [
  "Absorb LMS administration",
  "SCORM 2004 packages",
  "Interactive software simulations",
  "Training reporting and analytics",
];

export const CAPABILITIES = [
  {
    title: "Learning experience design",
    desc: "Needs analysis, learning objectives, storyboards and assessments. I design around what learners must do on the job, not what is easy to present.",
  },
  {
    title: "Interactive e-learning",
    desc: "Software simulations, scenario practice and knowledge checks built in Articulate Storyline and as custom web-based SCORM modules with real interactivity.",
  },
  {
    title: "LMS administration",
    desc: "Enrollment rules, SSO and account provisioning, curricula, re-enrollment, certificates, badges and user support in Absorb LMS, plus prior Blackboard experience.",
  },
  {
    title: "Reporting and analytics",
    desc: "Turning completion, progress, score and engagement data into clear reports that help leaders see what training is working.",
  },
  {
    title: "Program and project management",
    desc: "Planning, stakeholder communication and documentation. I keep rollouts organized and keep training aligned with the people it serves.",
  },
  {
    title: "Documentation and enablement",
    desc: "Job aids, SOPs, quick guides and screen-recorded demos that help staff learn a system quickly and keep using it.",
  },
];

export const PROCESS = [
  { step: "Analyze", desc: "Talk to the people who do the work and find the real gap: skill, knowledge, tool or process." },
  { step: "Design", desc: "Set measurable objectives, map the learner path and storyboard the activities and checks." },
  { step: "Build", desc: "Develop the module, test it in an LMS and make sure SCORM tracking reports what it should." },
  { step: "Measure", desc: "Review completion, scores and feedback, then improve what the data points to." },
];

// status: "live" (a demo exists in /public/demos/<slug>/) or "soon"
export const FEATURED = [
  {
    slug: "scheduling-simulation",
    status: "soon",
    kind: "Software simulation · SCORM 2004",
    title: "Scheduling a Video Meeting: Interactive Software Simulation",
    summary:
      "A click-through simulation that teaches staff how to schedule and start a video meeting for a customer. Learners practice in guided, practice and scored modes with real form validation and instant feedback.",
    tools: ["SCORM 2004", "React", "Interaction design"],
    note: "Sample project built with fictional content.",
  },
  {
    slug: "lms-reporting",
    status: "soon",
    kind: "Reporting · Data storytelling",
    title: "Training Metrics Dashboard",
    summary:
      "An interactive dashboard that turns enrollment, progress and score data into a clear story, with filters, explanations and an export. Built on sample data.",
    tools: ["Data visualization", "LMS reporting", "JavaScript"],
    note: "Sample project built with fictional data.",
  },
  {
    slug: "compliance-microlearning",
    status: "soon",
    kind: "Microlearning · Scenario-based",
    title: "Scenario-Based Microlearning",
    summary:
      "A short branching scenario with feedback on each choice and a scored knowledge check. Designed to be finished in under ten minutes.",
    tools: ["Articulate Storyline", "Scenario design", "Assessment"],
    note: "Sample project built with fictional content.",
  },
];

export const UX_WORK = [
  {
    title: "SONO: AI Music Discovery",
    desc: "Capstone project at the University of Georgia: a mood-based music discovery experience, from user research through a working React and Node.js build.",
    href: "https://medium.com/@saintceo/sono-ai-music-discovery-site-9f07b5c8df8f",
    tag: "Capstone",
  },
  {
    title: "Designing a Mood-Based Music Experience",
    desc: "The research methods, testing and design decisions behind SONO.",
    href: "https://medium.com/@saintceo/designing-a-mood-based-music-discovery-experience-5fd063c07d6b",
    tag: "Research",
  },
  {
    title: "SONO Design System",
    desc: "Logo, color, typography and component documentation built from scratch.",
    href: "https://medium.com/@saintceo/design-system-case-study-sono-brand-identity-7013e-900729890b38",
    tag: "Design system",
  },
  {
    title: "Honors Academy of Excellence",
    desc: "Redesigning an education organization's digital experience, from research to launch.",
    href: "https://medium.com/@saintceo/redesigning-digital-customer-experience-for-honors-academy-of-excellence-b2bb279263a0",
    tag: "Education",
  },
  {
    title: "Redesigning SoundCloud's Recommendations",
    desc: "A UX exploration of how music is surfaced to listeners.",
    href: "https://medium.com/@saintceo/redesigning-soundclouds-recommendation-feature-284361479daa",
    tag: "UX",
  },
  {
    title: "Rebranding Blush Co.",
    desc: "End-to-end rebrand for a small business: research, strategy and visual identity.",
    href: "https://medium.com/@saintceo/final-project-case-study-rebranding-blush-co-7fe547837b81",
    tag: "Brand",
  },
];

export const EXPERIENCE = [
  {
    title: "Training Systems Coordinator",
    org: "Technical College System of Georgia",
    period: "Jul 2026 – Present",
    bullets: [
      "Administer Absorb LMS for about 270 learners across Georgia's 17 local workforce development areas: account provisioning from staff rosters, SSO troubleshooting and ongoing account validation.",
      "Automated the busywork: rules-based regional groups that fill themselves, a competency chain that unlocks the next course on completion, and scheduled reports delivered to managers each morning.",
      "Rebuilt a 47-video onboarding course into a two-course curriculum with stacking competencies, and am building a four-part WIOA curriculum with a completion badge for new hires and workforce board members.",
      "Develop SCORM 2004 interactive modules and software simulations, and tested completion, score, attempt and resume tracking in the LMS before release.",
      "Visited two career centers to learn how the work is actually done, then turned the findings into job aids, flowcharts and scenario-based training.",
      "Built access-restricted resource libraries and wrote course, curriculum and badge descriptions for the catalog.",
    ],
  },
  {
    title: "IT Project Manager",
    org: "Moove Cars Mobility",
    period: "Oct 2024 – Jun 2025",
    bullets: [
      "Collaborated cross-functionally with 6 partner organizations (Google, Uber, Geotab) to identify issues, analyze data and drive improvements that reduced service downtime by 22%.",
      "Translated complex technical findings into executive reports and stakeholder presentations.",
      "Maintained project documentation including deployment plans, risk registers and performance dashboards in Jira.",
    ],
  },
  {
    title: "Instructional Technology Specialist",
    org: "Goodwill Industries of North Georgia",
    period: "May 2023 – Feb 2024",
    bullets: [
      "Administered Blackboard LMS for 150+ users, using user feedback to improve the digital learning experience.",
      "Developed 8+ SOPs and user guides that reduced deployment time by 25% and improved technology adoption.",
      "Delivered training to 50+ staff, adapting communication to diverse audiences.",
    ],
  },
  {
    title: "IT Support Specialist (Tier I/II)",
    org: "Goodwill Industries of North Georgia",
    period: "",
    bullets: [
      "Analyzed support patterns across 300+ end users and built structured workflows that decreased repeat incidents by 20%.",
      "Created knowledge base articles that let end users solve common problems themselves.",
    ],
  },
  {
    title: "Enforcement Supervisor",
    org: "SP Plus Parking",
    period: "Jul 2025 – Jul 2026",
    bullets: [
      "Directed training programs for 200+ employees across 12 sites, tracking adoption and adjusting delivery to reach an 85% adoption rate.",
    ],
  },
];

export const EDUCATION = [
  { degree: "M.S., Emerging Media (Project Management concentration)", school: "University of Georgia, New Media Institute", date: "2026" },
  { degree: "B.S., Digital Communications & Multimedia", school: "Georgia Southern University", date: "May 2020" },
];

export const SKILLS = [
  { group: "LMS and standards", items: ["Absorb LMS", "Blackboard", "SCORM 2004", "SSO and user provisioning", "Curricula and enrollment rules", "Certificates and badges"] },
  { group: "Instructional design", items: ["Needs analysis", "Learning objectives", "Storyboarding", "Assessment design", "Scenario-based learning", "Job aids and SOPs"] },
  { group: "Authoring and media", items: ["Articulate Storyline", "Figma", "Adobe Creative Suite", "Screen recording and demos", "Interactive simulations"] },
  { group: "Data and reporting", items: ["LMS reporting", "Data visualization", "Dashboards", "Excel and CSV analysis"] },
  { group: "Web and delivery", items: ["React", "JavaScript", "HTML and CSS", "Node.js", "Git and GitHub", "Jira", "Agile and Scrum"] },
];
