export type Experience = {
  title: string;
  company: string;
  location: string;
  period: string;
  type: "Full-time" | "Contract" | "Internship";
  summary: string;
  highlights: string[];
  technologies: string[];
};

export const experience: Experience[] = [
  {
    title: "Mobile & Web Frontend Engineer",
    company: "Corestep Microfinance Bank",
    location: "Lagos",
    period: "Jul 2025 – Present",
    type: "Full-time",
    summary:
      "Own the entire UI of the Corebank mobile banking app, from design system to shipped screens, plus the internal admin web platforms behind it.",
    highlights: [
      "Multi-step KYC, biometric authentication and account dashboards, with iterative UX refinements that cut onboarding drop-off by ~25%",
      "Built a React Native Paper component library that reduced feature delivery time by ~30% and unified mobile and web",
      "Admin platforms with dense data tables, filtering and real-time state across 5+ reusable modules",
      "Loading skeletons, optimistic updates and error boundaries reduced user-reported UI confusion by 40%",
    ],
    technologies: ["React Native", "Expo", "TypeScript", "React Native Paper", "REST APIs"],
  },
  {
    title: "Frontend Developer",
    company: "Vatebra Ltd.",
    location: "Lagos",
    period: "Nov 2023 – Jun 2025",
    type: "Full-time",
    summary:
      "Built and maintained government-grade React platforms with clean, accessible component code.",
    highlights: [
      "Consistent Lighthouse accessibility scores above 90",
      "Code splitting, lazy loading and image optimisation improved average page load time by 35% on data-heavy portals",
      "Handled every API state (loading, error, empty, partial) with zero silent failures across 10+ endpoints tested in Swagger UI",
      "Turned ambiguous stakeholder requirements from Joint Application Development sessions into UI specs and component structures",
    ],
    technologies: ["React.js", "Swagger UI", "Code splitting", "WCAG", "Agile / Scrum"],
  },
  {
    title: "Frontend Developer",
    company: "Krevus",
    location: "Remote",
    period: "Aug 2023 – Feb 2024",
    type: "Contract",
    summary:
      "Built a fintech loan-application web app where every screen was designed for minimal friction across a high-stakes, multi-step flow.",
    highlights: [
      "Served 5,000+ applicants through the multi-step application flow",
      "Accessible MUI components with careful form validation, error states and responsive layout (WCAG AA)",
      "Weekly code reviews raised standards on component architecture and semantic HTML across a 6-person team",
    ],
    technologies: ["React.js", "Material UI", "Form validation", "WCAG AA"],
  },
  {
    title: "Frontend Developer Intern",
    company: "Intelligence Technologies Ltd.",
    location: "Lagos",
    period: "Mar 2019 – Oct 2019",
    type: "Internship",
    summary: "First exposure to building UI at real production scale.",
    highlights: [
      "Contributed to a health insurance marketplace serving 10,000+ Nigerian users",
      "WordPress interfaces with accessible custom themes, plus an e-commerce bidding platform",
    ],
    technologies: ["WordPress", "Custom themes", "E-commerce"],
  },
];
