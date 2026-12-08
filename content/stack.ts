export type StackGroup = {
  title: string;
  /** 1–6: which palette category colour this group uses (--cat-N) */
  cat: 1 | 2 | 3 | 4 | 5 | 6;
  items: string[];
};

export const stack: StackGroup[] = [
  {
    title: "Languages & Frameworks",
    cat: 1,
    items: ["React.js", "Next.js (App Router)", "TypeScript", "React Native", "Expo", "JavaScript (ES6+)", "HTML5", "CSS3"],
  },
  {
    title: "Styling & Design Systems",
    cat: 2,
    items: ["Tailwind CSS", "shadcn/ui", "Chakra UI", "Material UI", "Framer Motion", "Component design systems", "Responsive design"],
  },
  {
    title: "State & Data",
    cat: 3,
    items: ["Redux Toolkit", "React Query", "Zustand", "TanStack Table", "Zod", "REST integration", "WebSockets"],
  },
  {
    title: "Data Visualisation",
    cat: 4,
    items: ["Chart.js", "Recharts", "Live-updating dashboards"],
  },
  {
    title: "Quality & Performance",
    cat: 5,
    items: ["Jest", "React Testing Library", "Semantic HTML", "WCAG / a11y", "Code splitting", "Lazy loading", "Image optimisation"],
  },
  {
    title: "Cloud & Workflow",
    cat: 6,
    items: ["AWS", "Vercel", "Git", "GitHub Actions (CI/CD)", "Azure DevOps", "Figma", "Agile / Scrum", "Code review"],
  },
];
