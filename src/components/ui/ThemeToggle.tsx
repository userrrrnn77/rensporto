import { Moon, Sun } from "lucide-react";
import { FiGithub } from "react-icons/fi";
import { useTheme } from "@/context/ThemeContext";
import { useLocale } from "@/context/LocaleContext";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const { t } = useLocale();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? t.common.switchToLight : t.common.switchToDark}
      aria-pressed={isDark}
      className="relative flex h-9 w-9 items-center justify-center rounded-sm border border-gray-alpha-400 bg-background-100 text-gray-900 transition-colors hover:bg-gray-100 active:bg-gray-200">
      <Sun
        className="absolute h-4 w-4 scale-100 transition-all duration-150 dark:scale-0"
        strokeWidth={1.75}
      />
      <Moon
        className="absolute h-4 w-4 scale-0 transition-all duration-150 dark:scale-100"
        strokeWidth={1.75}
      />
    </button>
  );
}

export const GithubRepo = () => {
  const { t } = useLocale();
  const urlRepo = "https://github.com/userrrrnn77/rensporto";

  const handleClik = () => {
    window.open(urlRepo, "_blank", "noopener,noreferrer");
  };

  return (
    <button
      type="button"
      onClick={handleClik}
      aria-label={t.common.viewRepo}
      className="relative flex h-9 w-9 items-center justify-center rounded-sm border border-gray-alpha-400 bg-background-100 text-gray-900 transition-colors hover:bg-gray-100 active:bg-gray-200">
      <FiGithub className="h-4 w-4" strokeWidth={1.75} />
    </button>
  );
};
