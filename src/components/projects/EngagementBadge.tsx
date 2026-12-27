import { useLocale } from "@/context/LocaleContext";
import type { ProjectEngagement } from "@/lib/api/projects";
import { cn } from "@/lib/cn";

export function EngagementBadge({
  engagement,
  className,
}: {
  engagement?: ProjectEngagement;
  className?: string;
}) {
  const { t } = useLocale();

  if (!engagement) return null;
  const label = t.engagement[engagement];
  if (!label) return null;

  return (
    <span
      className={cn(
        "inline-flex w-fit shrink-0 items-center rounded-full border border-gray-alpha-400 bg-background-100 px-2 py-0.5 font-sans text-[11px] font-medium text-gray-900",
        className,
      )}>
      {label}
    </span>
  );
}
