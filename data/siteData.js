const profile = {
  name: "Thiran X",
  role: "Full-Stack Developer & UI Builder",
  headline:
    "I design fast, readable web products that turn ideas into polished digital experiences.",
  intro:
    "I build portfolio sites, dashboards, and product pages with a strong focus on performance, visual rhythm, and maintainable code.",
  location: "Based in India, available worldwide",
  email: "hello@thiranx.dev",
  resumeUrl: "https://example.com/resume",
  socialLinks: [
    { label: "GitHub", href: "https://github.com/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
    { label: "Email", href: "mailto:hello@thiranx.dev" },
  ],
  stats: [
    { label: "Projects shipped", value: "12+" },
    { label: "Years exploring code", value: "4" },
    { label: "Focus areas", value: "Frontend, API, UX" },
  ],
  about:
    "I like building from the interface inward: first a clear story, then a reliable API, then the database layer that keeps content easy to update.",
  skills: [
    {
      category: "Frontend",
      items: [
        "HTML5",
        "CSS3",
        "JavaScript",
        "Responsive Design",
        "Accessibility",
      ],
    },
    {
      category: "Backend",
      items: [
        "Node.js",
        "Express.js",
        "REST APIs",
        "Authentication",
        "Validation",
      ],
    },
    {
      category: "Database",
      items: ["MongoDB", "Mongoose", "Data Modeling", "Atlas Deployment"],
    },
    {
      category: "Workflow",
      items: ["Git", "CLI", "Deployment", "Performance Tuning", "Debugging"],
    },
  ],
  timeline: [
    {
      year: "2026",
      title: "Portfolio systems and product landing pages",
      description:
        "Focused on simple content management, strong visuals, and better conversions.",
    },
    {
      year: "2025",
      title: "API-first app development",
      description:
        "Built small applications with structured services, reusable components, and deployable configs.",
    },
    {
      year: "2024",
      title: "Design polish and accessibility",
      description:
        "Improved contrast, spacing, mobile layouts, and motion with a more intentional visual language.",
    },
  ],
};

const seedProjects = [
  {
    title: "Aurora Analytics Dashboard",
    summary:
      "A data-heavy dashboard for tracking campaign performance with live cards, filtered views, and clean reporting.",
    stack: ["React", "Node.js", "MongoDB"],
    year: "2026",
    featured: true,
    order: 1,
    links: {
      live: "https://example.com",
      code: "https://github.com/",
    },
  },
  {
    title: "Studio Portfolio System",
    summary:
      "A multi-section personal site with editable project data, contact capture, and polished motion.",
    stack: ["HTML", "CSS", "Express", "MongoDB"],
    year: "2026",
    featured: true,
    order: 2,
    links: {
      live: "https://example.com",
      code: "https://github.com/",
    },
  },
  {
    title: "Task Flow Workspace",
    summary:
      "A lightweight productivity app with project boards, fast interactions, and a calm visual hierarchy.",
    stack: ["JavaScript", "REST API", "MongoDB"],
    year: "2025",
    featured: false,
    order: 3,
    links: {
      code: "https://github.com/",
    },
  },
  {
    title: "Client Intake Portal",
    summary:
      "A structured intake experience that gathers requirements, surfaces next steps, and reduces back-and-forth.",
    stack: ["Node.js", "Express", "UI Design"],
    year: "2025",
    featured: false,
    order: 4,
    links: {
      live: "https://example.com",
    },
  },
];

module.exports = {
  profile,
  seedProjects,
};
