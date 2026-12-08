import type { Metadata, Viewport } from "next";
import { Geist_Mono, Instrument_Sans, Instrument_Serif } from "next/font/google";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/effects/SmoothScroll";
import GlassShatterIntro from "@/components/effects/GlassShatterIntro";
import { site } from "@/content/site";
import "./globals.css";

const display = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});
const sans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument-sans",
  display: "swap",
});
const mono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} — ${site.title}`, template: `%s · ${site.name}` },
  description: site.description,
  openGraph: {
    type: "website",
    title: `${site.name} — ${site.title}`,
    description: site.description,
    siteName: site.name,
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f0e6" },
    { media: "(prefers-color-scheme: dark)", color: "#0f0d0b" },
  ],
  colorScheme: "dark light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        {/* Runs before first paint: theme + palette (stored choice, ?theme= / ?palette= override, else system). */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var d=document.documentElement,q=location.search,m=q.match(/[?&]theme=(light|dark)/),p=q.match(/[?&]palette=(ember|cobalt|moss|plum|tide)/),t=m?m[1]:localStorage.getItem("pb-theme"),l=p?p[1]:localStorage.getItem("pb-palette");if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";if(!/^(ember|cobalt|moss|plum|tide)$/.test(l))l="ember";d.dataset.theme=t;d.dataset.palette=l}catch(e){}`,
          }}
        />
        {/* Runs before first paint: first visit this session + motion allowed → hold the hero reveal behind the glass.
            The 4.5s timer is a failsafe so content can never stay hidden if JS fails. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var d=document.documentElement;if(!sessionStorage.getItem("pb-intro")&&!/[?&]nointro/.test(location.search)&&!matchMedia("(prefers-reduced-motion: reduce)").matches){d.dataset.intro="hold";setTimeout(function(){if(d.dataset.intro==="hold")d.dataset.intro="done"},4500)}}catch(e){}`,
          }}
        />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[2000] focus:bg-main focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-on-main"
        >
          Skip to content
        </a>
        <div className="intro-veil" aria-hidden="true">
          <div className="glass-etch">
            <span>PB</span>
            <small>Peter Babalola</small>
          </div>
        </div>
        <GlassShatterIntro />
        <Nav />
        <SmoothScroll />
        <main id="main" className="md:pl-[60px]">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
