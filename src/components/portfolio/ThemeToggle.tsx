import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/hooks/use-theme";

export function ThemeToggle({ className = "" }: { className?: string }) {
  const { theme, toggle, mounted } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={`relative inline-grid h-10 w-10 place-items-center rounded-xl border border-border bg-surface hover:border-accent/50 hover:bg-surface-2 transition-colors ${className}`}
    >
      <Sun
        className={`h-4 w-4 absolute transition-all duration-500 ${
          !isDark ? "opacity-100 rotate-0 scale-100" : "opacity-0 -rotate-90 scale-75"
        }`}
        strokeWidth={1.75}
      />
      <Moon
        className={`h-4 w-4 absolute transition-all duration-500 ${
          isDark ? "opacity-100 rotate-0 scale-100" : "opacity-0 rotate-90 scale-75"
        }`}
        strokeWidth={1.75}
      />
      <span className="sr-only">{mounted ? "" : "Theme"}</span>
    </button>
  );
}
