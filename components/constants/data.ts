export const SITE_URL = "https://www.preeta.dev";

export const profile = {
  name: "Anannya Preeta",
  shortName: "Anannya",
  role: "Full-Stack Engineer & Interface Designer",
  shortRole: "Full-Stack Engineer",
  email: "anannyapreeta2022@gmail.com",
  location: "Dhaka, Bangladesh",
  timezone: "UTC+6",
  availability: "Open to full-stack roles",
  workPreference: "Remote-friendly · UTC+6",
  github: "https://github.com/pretzel2001",
  linkedin: "https://linkedin.com/in/anannyapreeta",
  resumeUrl: "/AnannyaPreeta_FullStackDeveloper_Resume.pdf",
  resumeFileName: "AnannyaPreeta_FullStackDeveloper_Resume.pdf",
  pitch:
    "I build enterprise-grade web applications end to end — .NET and React, from API and data layer to the interface. I care about clean architecture, measurable outcomes, and details people can feel.",
  shortBio:
    "Full-stack engineer with a designer's eye and systems-level rigor. I have shipped three enterprise applications in the ASP.NET Core and React ecosystem, and I build developer tooling in Rust when the problem calls for it.",
  /* View-model summary of what I'm doing now — edit freely. */
  currently: [
    "Open to full-stack engineering roles",
    "Building .NET / ASP.NET Core side projects",
    "Maintaining StateGap, a Rust CLI for Docker drift",
    "Writing about SAP, .NET and developer tooling",
  ],
} as const;

export const stats = [
  { value: 3, suffix: "", label: "Enterprise apps shipped" },
  { value: 500, suffix: "+", label: "Dealers on the analytics platform" },
  { value: 35, prefix: "~", suffix: "%", label: "Faster SQL data retrieval" },
  { value: 60, prefix: "~", suffix: "%", label: "Procurement efficiency gain" },
  { value: 10, suffix: "+ hrs/wk", label: "Manual data entry reclaimed" },
] as const;

export const navItems = [
  { label: "About", href: "#about", id: "about" },
  { label: "Experience", href: "#experience", id: "experience" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Writing", href: "#blog", id: "blog" },
  { label: "Contact", href: "#contact", id: "contact" },
] as const;

export const experience = [
  {
    title: "Software Engineer",
    company: "Berger Paints Bangladesh Limited",
    period: "June 2024 – May 2026",
    monogram: "BP",
    summary:
      "Engineered three enterprise web applications with ASP.NET Core and React, owning features from SQL Server data models to production UI.",
    highlights: [
      "Built a dealer analytics platform used across a 500+ dealer network, cutting regional reporting turnaround from 2 days to under 30 minutes.",
      "Optimized SQL Server queries and data access paths, reducing data retrieval time by ~35%.",
      "Integrated SAP OData services for real-time ERP synchronization, including CSRF-safe state-changing flows.",
      "Automated R&D and QA process logging, reclaiming 10+ hours of manual operational time every week.",
      "Digitized vendor onboarding and multi-stage approvals, improving procurement efficiency by ~60%.",
    ],
    tags: ["ASP.NET Core", "React", "SQL Server", "SAP OData", "REST APIs"],
  },
  {
    title: "UI/UX Design Intern",
    company: "Digicon Technologies Limited",
    period: "April 2024 – May 2024",
    monogram: "DC",
    summary:
      "Designed interfaces and interactive prototypes for two web products, tightening the design-to-development handoff.",
    highlights: [
      "Produced UI mockups and clickable prototypes in Figma for 2 web products.",
      "Built reusable component patterns that made design-to-development handoff faster and more consistent.",
    ],
    tags: ["Figma", "Prototyping", "UI Design", "Design Handoff"],
  },
  {
    title: "Operations Support & Virtual Assistant",
    company: "All American Home Group",
    period: "January 2019 – June 2020",
    monogram: "AA",
    summary:
      "Owned high-value tax record audits and data categorization with strict accuracy on sensitive documentation.",
    highlights: [
      "Audited and categorized tax records and legal documentation with 100% accuracy.",
      "Maintained database updates and reporting for sensitive client records.",
    ],
    tags: ["Data Accuracy", "Documentation", "Operations"],
  },
] as const;

export const skillGroups = [
  {
    title: "Backend & Data",
    icon: "server",
    description: "Services, data modeling and integrations that hold up in production.",
    items: ["C#", ".NET / ASP.NET Core", "REST APIs", "SQL Server", "SAP OData", "Entity Framework"],
  },
  {
    title: "Frontend & Design",
    icon: "pen",
    description: "Interfaces that feel considered, accessible and fast.",
    items: ["React", "TypeScript", "Next.js", "Tailwind CSS", "Figma", "Design Systems", "Accessibility"],
  },
  {
    title: "Systems & Tooling",
    icon: "terminal",
    description: "Developer tooling, containers and the command line.",
    items: ["Rust", "Docker", "Linux", "Git", "CI/CD", "CLI Design"],
  },
  {
    title: "Currently Leveling Up",
    icon: "sparkles",
    description: "Where I'm investing time next.",
    items: [".NET service architecture", "Distributed systems", "Rust tooling", "Test automation"],
  },
] as const;

export const socials = [
  { label: "Email", href: "mailto:anannyapreeta2022@gmail.com" },
  { label: "LinkedIn", href: "https://linkedin.com/in/anannyapreeta" },
  { label: "GitHub", href: "https://github.com/pretzel2001" },
] as const;

export const LAST_UPDATED = "December 2026";
