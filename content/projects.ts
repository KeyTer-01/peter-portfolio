import type { StaticImageData } from "next/image";
import blacque from "@/assets/images/projects/blacque.jpg";
import villastep from "@/assets/images/projects/villastep.jpg";
import shine from "@/assets/images/projects/shine-mfb.jpg";
import logos from "@/assets/images/projects/logos-and-heart.jpg";

export type Project = {
  slug: string;
  title: string;
  /** Short category line, e.g. "Artist portfolio" */
  kind: string;
  /** The one-line result shown next to the title */
  headline: string;
  summary: string;
  highlights: string[];
  tech: string[];
  /** 1–6: palette category colour (--cat-N) */
  cat: 1 | 2 | 3 | 4 | 5 | 6;
  image: StaticImageData;
  live: string;
  github?: string;
};

// Images are screenshots of the live sites (1440×1000). Villastep's dashboard is behind a login, so its image is the
// login screen — swap in a dashboard screenshot (same filename) when you have one.
export const projects: Project[] = [
  {
    slug: "blacque",
    title: "Blacque",
    kind: "Artist portfolio",
    headline: "Six-chapter scroll story for a Lagos painter",
    summary:
      "A scroll-driven storytelling portfolio for a Lagos contemporary painter, told in six numbered chapters and designed to drive commission enquiries.",
    highlights: [
      "Gallery with per-work details (title, year, medium, dimensions), a five-step studio process and an exhibitions section",
      "Swipe gallery on mobile",
      "Artwork served through Cloudinary transformations and Next.js image optimisation",
      "WhatsApp CTAs open with a pre-filled enquiry message",
    ],
    tech: ["Next.js", "Cloudinary", "Scroll storytelling"],
    cat: 1,
    image: blacque,
    live: "https://blacqueart.vercel.app/",
  },
  {
    slug: "villastep",
    title: "Villastep",
    kind: "Estate management admin portal",
    headline: "Dashboard + four CRUD modules on one shared pattern",
    summary:
      "An estate and community management admin portal for Nigerian estates, built with a feature-based architecture on Next.js App Router, React 19 and Tailwind CSS. Still in active development.",
    highlights: [
      "Dashboard with stats grid, Recharts revenue chart, outstanding levies and recent payments",
      "Residents, Levies, Payments and Announcements modules using Zustand stores, Zod-validated React Hook Form forms and TanStack Table",
      "Reusable primitives: shared DataTable, status badges, grouped collapsible sidebar, light/dark theming",
    ],
    tech: ["Next.js", "TypeScript", "TanStack Table", "Zustand", "Zod", "Recharts"],
    cat: 3,
    image: villastep,
    live: "https://villastep.vercel.app/",
  },
  {
    slug: "shine-mfb",
    title: "SHINE MFB",
    kind: "Microfinance bank website",
    headline: "Interactive loan calculator: ₦50K – ₦5M over 1–4 months",
    summary:
      "A rebuild of a CBN-licensed microfinance bank's WordPress site in Next.js, with product pages for loans, fixed deposits, savings, current and salary accounts.",
    highlights: [
      "Loan repayment calculator showing monthly instalment, equity contribution, interest and total repayment",
      "Apply CTAs open a contact form pre-filled with the chosen loan terms",
      "NDPA 2023 privacy, terms, cookies and complaints pages, plus Open Graph metadata for link previews",
    ],
    tech: ["Next.js", "Fintech UI", "Vercel"],
    cat: 2,
    image: shine,
    live: "https://shine-mfb.vercel.app/",
  },
  {
    slug: "logos-and-heart",
    title: "Logos & Heart",
    kind: "Event landing page",
    headline: "Brief to production without mocks, loading in under 2s",
    summary:
      "A multi-section marketing landing page with speaker profiles, an event schedule and registration CTAs, shipped from brief to production without design mocks.",
    highlights: ["Sub-2s load time", "Speaker profiles, event schedule and registration CTAs", "Fully responsive"],
    tech: ["React.js", "Marketing UI", "Responsive"],
    cat: 5,
    image: logos,
    live: "https://www.logosandheart.com/",
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
