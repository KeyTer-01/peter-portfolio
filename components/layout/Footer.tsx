import { site } from "@/content/site";
import PaletteSwitch from "@/components/ui/PaletteSwitch";

export default function Footer() {
  return (
    <footer className="border-t border-line py-8 md:pl-[60px]">
      <div className="pad-x flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <p className="t-small text-muted">
          © {new Date().getFullYear()} {site.name}. Designed and built in Lagos.
        </p>
        <PaletteSwitch />
      </div>
    </footer>
  );
}
