export const site = {
  name: "Peter Babalola",
  first: "Peter",
  last: "Babalola",
  title: "Frontend Engineer",
  description:
    "Frontend Engineer with 4+ years building production-grade web and mobile interfaces with React, Next.js, React Native and TypeScript. Micro-interactions, component architecture, pixel-perfect delivery.",
  url: "https://peter-babalola.vercel.app",
  location: "Lagos, Nigeria",
  email: "peterbabalola44@gmail.com",
  phone: "+234 907 769 8077",
  phoneHref: "tel:+2349077698077",
  resume:
    "https://drive.google.com/file/d/1rrOMwxqvwaIMA6hzG0V9dkthnQq3LDMI/view?usp=drive_link",
  github: "https://github.com/KeyTer-01",
  linkedin: "https://www.linkedin.com/in/babalola-peter/",
  roles: ["Frontend Engineer", "React Native Developer", "Next.js Specialist", "Interface Craftsman"],
  /** One-line pitch under the name */
  lede: "I build production-grade web and mobile interfaces: fast, accessible and finished to the pixel.",
  about: {
    lead: "I specialise in micro-interactions, component architecture and pixel-perfect implementation, the last 10% that makes a product feel considered.",
    body: [
      "Four years of shipping complex, interactive UIs (dashboards, data tables, real-time views and authenticated flows) for fintech and public-sector teams, working in agile sprints alongside designers, PMs and backend engineers.",
      "I'm hands-on with WebSockets, Chart.js data visualisation and AWS deployment, and I care about Core Web Vitals, WCAG accessibility, performance and CI/CD as much as the visual layer.",
    ],
  },
  stats: [
    { value: "4+", label: "Years building production UIs" },
    { value: "35%", label: "Faster page loads on data-heavy government portals" },
    { value: "~25%", label: "Lower onboarding drop-off in a mobile banking app" },
    { value: "90+", label: "Lighthouse accessibility scores, consistently" },
  ],
  education: {
    degree: "B.Sc. Systems Engineering",
    school: "University of Lagos",
    period: "2017 – 2023",
  },
} as const;

export const nav = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "stack", label: "Stack" },
  { id: "contact", label: "Contact" },
] as const;
