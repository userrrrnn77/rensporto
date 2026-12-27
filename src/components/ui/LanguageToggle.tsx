import { useLocale, type Locale } from "@/context/LocaleContext";
import { cn } from "@/lib/cn";

const OPTIONS: { value: Locale; label: string }[] = [
  { value: "id", label: "ID" },
  { value: "en", label: "EN" },
];

export function LanguageToggle() {
  const { locale, setLocale, t } = useLocale();

  return (
    <div
      role="group"
      aria-label={t.common.languageLabel}
      className="flex h-9 items-center rounded-sm border border-gray-alpha-400 bg-background-100 p-0.5">
      {OPTIONS.map((option) => (
        <button
          key={option.value}
          type="button"
          onClick={() => setLocale(option.value)}
          aria-pressed={locale === option.value}
          className={cn(
            "flex h-full items-center rounded-xs px-2 font-sans text-xs font-medium transition-colors",
            locale === option.value
              ? "bg-gray-1000 text-background-100"
              : "text-gray-800 hover:text-gray-1000",
          )}>
          {option.label}
        </button>
      ))}
    </div>
  );
}
