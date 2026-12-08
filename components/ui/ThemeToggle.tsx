"use client";

import { Moon, Sun } from "lucide-react";
import { currentTheme, setTheme } from "@/lib/theme";
import { cn } from "@/lib/cn";

/** Both icons are in the markup; CSS shows the right one from <html data-theme>, so SSR and client always match. */
export default function ThemeToggle({ className }: { className?: string }) {
  return (
    <button
      type="button"
      aria-label="Switch between light and dark theme"
      onClick={() => setTheme(currentTheme() === "dark" ? "light" : "dark")}
      className={cn("grid h-10 w-10 place-items-center rounded-md text-muted transition-colors hover:text-main", className)}
    >
      <Sun size={17} className="ti-sun" aria-hidden />
      <Moon size={17} className="ti-moon" aria-hidden />
    </button>
  );
}
