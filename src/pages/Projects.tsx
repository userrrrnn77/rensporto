import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Smartphone,
  Globe,
  LayoutGrid,
  List,
  AlignJustify,
} from "lucide-react";
import {
  projectCardTitle,
  projectShortDesc,
  projectsApi,
  type Project,
  type ProjectCategory,
} from "@/lib/api/projects";
import { Title } from "@/components/common/Title";
import { useLocale } from "@/context/LocaleContext";
import { EngagementBadge } from "@/components/projects/EngagementBadge";
import type { Dictionary } from "@/i18n/dictionary";

const fadeUp = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0 },
};

type Filter = "all" | ProjectCategory;
type ViewMode = "grid" | "list" | "detail";

function filters(t: Dictionary): { label: string; value: Filter }[] {
  return [
    { label: t.projects.filterAll, value: "all" },
    { label: t.projects.sectionWeb, value: "web" },
    { label: t.projects.sectionMobile, value: "mobile" },
  ];
}

function viewModes(t: Dictionary): {
  icon: React.ElementType;
  value: ViewMode;
  label: string;
}[] {
  return [
    { icon: LayoutGrid, value: "grid", label: t.projects.viewGrid },
    { icon: List, value: "list", label: t.projects.viewList },
    { icon: AlignJustify, value: "detail", label: t.projects.viewDetail },
  ];
}

// ─── Card variants ────────────────────────────────────────────────────────────

function ProjectCardGrid({ project }: { project: Project }) {
  const { locale, t } = useLocale();
  const title = projectCardTitle(project, locale);
  const isMobile = project.category === "mobile";
  return (
    <Link
      to={`/projects/${project.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-md border border-gray-alpha-400 bg-background-200 shadow-raised transition-all duration-300 hover:-translate-y-1 hover:shadow-modal">
      <div
        className={`relative w-full overflow-hidden bg-gray-100 ${isMobile ? "aspect-9/16" : "aspect-video"}`}>
        <img
          src={project.card.coverCard}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h2 className="font-sans text-base font-semibold text-gray-1000">
          {title}
        </h2>
        <EngagementBadge engagement={project.engagement} className="mt-2" />
        <p className="mt-2 flex-1 text-sm leading-6 text-gray-900">
          {projectShortDesc(project, locale)}
        </p>
        <div className="mt-4 flex items-center gap-1 font-sans text-xs font-medium text-blue-700">
          {t.projects.viewProject}
          <ArrowRight
            className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
            strokeWidth={2}
          />
        </div>
      </div>
    </Link>
  );
}

function ProjectCardList({ project }: { project: Project }) {
  const { locale } = useLocale();
  const title = projectCardTitle(project, locale);
  const isMobile = project.category === "mobile";
  return (
    <Link
      to={`/projects/${project.slug}`}
      className="group flex items-center gap-4 rounded-md border border-gray-alpha-400 bg-background-200 p-3 shadow-raised transition-all duration-200 hover:shadow-menu">
      <div
        className={`shrink-0 overflow-hidden rounded-sm border border-gray-alpha-300 bg-gray-100 ${isMobile ? "h-16 w-9" : "h-12 w-20"}`}>
        <img
          src={project.card.coverCard}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
        />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span className="truncate font-sans text-sm font-semibold text-gray-1000">
            {title}
          </span>
          <EngagementBadge engagement={project.engagement} />
        </div>
        <p className="mt-0.5 truncate text-xs text-gray-800">
          {projectShortDesc(project, locale)}
        </p>
      </div>
      <ArrowRight
        className="h-3.5 w-3.5 shrink-0 text-gray-600 transition-transform group-hover:translate-x-0.5"
        strokeWidth={2}
      />
    </Link>
  );
}

function ProjectCardDetail({ project }: { project: Project }) {
  const { locale, t } = useLocale();
  const title = projectCardTitle(project, locale);
  const isMobile = project.category === "mobile";
  return (
    <Link
      to={`/projects/${project.slug}`}
      className="group flex gap-6 rounded-md border border-gray-alpha-400 bg-background-200 p-5 shadow-raised transition-all duration-200 hover:shadow-menu">
      <div
        className={`shrink-0 overflow-hidden rounded-sm border border-gray-alpha-300 bg-gray-100 ${isMobile ? "h-40 w-22.5" : "h-32 w-52"}`}>
        <img
          src={project.card.coverCard}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex min-w-0 flex-1 flex-col justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="font-sans text-base font-semibold text-gray-1000">
              {title}
            </h2>
            <EngagementBadge engagement={project.engagement} />
          </div>
          <p className="mt-2 text-sm leading-6 text-gray-900">
            {projectShortDesc(project, locale)}
          </p>
        </div>
        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center gap-3 text-xs text-gray-700">
            <span className="capitalize">{project.category}</span>
            {project.details.demo?.href && (
              <span className="text-green-700">{t.projects.liveDemo}</span>
            )}
            {project.details.repo?.href && <span>{t.projects.repoAvailable}</span>}
          </div>
          <div className="flex items-center gap-1 font-sans text-xs font-medium text-blue-700">
            {t.projects.viewProject}
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
              strokeWidth={2}
            />
          </div>
        </div>
      </div>
    </Link>
  );
}

// ─── Skeleton ─────────────────────────────────────────────────────────────────

function SkeletonCard({ viewMode }: { viewMode: ViewMode }) {
  if (viewMode === "list") {
    return (
      <div className="flex items-center gap-4 rounded-md border border-dashed border-gray-alpha-400 bg-background-200 p-3">
        <div className="h-12 w-20 shrink-0 rounded-sm bg-gray-alpha-100" />
        <div className="flex-1 space-y-2">
          <div className="h-3 w-1/3 rounded-sm bg-gray-alpha-200" />
          <div className="h-3 w-2/3 rounded-sm bg-gray-alpha-100" />
        </div>
      </div>
    );
  }
  if (viewMode === "detail") {
    return (
      <div className="flex gap-6 rounded-md border border-dashed border-gray-alpha-400 bg-background-200 p-5">
        <div className="h-32 w-52 shrink-0 rounded-sm bg-gray-alpha-100" />
        <div className="flex-1 space-y-3 pt-1">
          <div className="h-4 w-1/3 rounded-sm bg-gray-alpha-200" />
          <div className="space-y-2">
            <div className="h-3 w-full rounded-sm bg-gray-alpha-100" />
            <div className="h-3 w-4/5 rounded-sm bg-gray-alpha-100" />
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="flex flex-col overflow-hidden rounded-md border border-dashed border-gray-alpha-400 bg-background-200">
      <div className="aspect-video w-full bg-gray-alpha-100" />
      <div className="flex flex-col gap-3 p-5">
        <div className="h-4 w-2/3 rounded-sm bg-gray-alpha-200" />
        <div className="space-y-2">
          <div className="h-3 w-full rounded-sm bg-gray-alpha-100" />
          <div className="h-3 w-4/5 rounded-sm bg-gray-alpha-100" />
        </div>
      </div>
    </div>
  );
}

// ─── Section ──────────────────────────────────────────────────────────────────

function Section({
  eyebrow,
  category,
  icon: Icon,
  projects,
  viewMode,
  isSkeleton = false,
}: {
  eyebrow: string;
  category: ProjectCategory;
  icon: React.ElementType;
  projects: Project[];
  viewMode: ViewMode;
  isSkeleton?: boolean;
}) {
  const { t } = useLocale();
  const isMobileSection = category === "mobile";
  const gridClass =
    viewMode === "grid"
      ? isMobileSection
        ? "grid gap-4 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4"
        : "grid gap-4 sm:grid-cols-2"
      : "flex flex-col gap-3";

  return (
    <div className="mt-16 first:mt-0">
      <div className="mb-5 flex items-center gap-3">
        <div className="flex items-center gap-2">
          <Icon className="h-3.5 w-3.5 text-gray-700" strokeWidth={2} />
          <span className="font-sans text-xs font-medium uppercase tracking-wide text-gray-800">
            {eyebrow}
          </span>
        </div>
        <div className="h-px flex-1 bg-gray-alpha-300" />
        <span className="font-mono text-[10px] tabular-nums text-gray-600">
          {isSkeleton
            ? t.projects.loading
            : `${String(projects.length).padStart(2, "0")} ${t.projects.countSuffix}`}
        </span>
      </div>
      <div className={gridClass}>
        {isSkeleton ? (
          <>
            <SkeletonCard viewMode={viewMode} />
            <SkeletonCard viewMode={viewMode} />
          </>
        ) : (
          projects.map((project) => {
            if (viewMode === "list")
              return <ProjectCardList key={project.slug} project={project} />;
            if (viewMode === "detail")
              return <ProjectCardDetail key={project.slug} project={project} />;
            return <ProjectCardGrid key={project.slug} project={project} />;
          })
        )}
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export function Projects() {
  const { t } = useLocale();
  const [activeFilter, setActiveFilter] = useState<Filter>("all");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [fetchError, setFetchError] = useState(false);

  useEffect(() => {
    projectsApi
      .list()
      .then(setProjects)
      .catch(() => setFetchError(true))
      .finally(() => setIsLoading(false));
  }, []);

  // The public API only returns public projects; the !p.private filter
  // is kept as a second line of defence.
  const webProjects = projects.filter((p) => p.category === "web" && !p.private);
  const mobileProjects = projects.filter(
    (p) => p.category === "mobile" && !p.private,
  );

  const showWeb = activeFilter === "all" || activeFilter === "web";
  const showMobile = activeFilter === "all" || activeFilter === "mobile";

  return (
    <section className="mx-auto max-w-300 px-6 py-20 sm:py-28">
      <Title
        title={t.meta.projectsTitle}
        description={t.meta.projectsDescription}
        path="/projects"
      />
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        transition={{ duration: 0.4, ease: [0.175, 0.885, 0.32, 1.1] }}
        className="flex items-center gap-2">
        <span className="h-1.5 w-1.5 rounded-full bg-blue-700" />
        <span className="font-sans text-xs font-medium uppercase tracking-wide text-gray-900">
          {t.projects.eyebrow}
        </span>
      </motion.div>

      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        transition={{
          duration: 0.4,
          delay: 0.05,
          ease: [0.175, 0.885, 0.32, 1.1],
        }}
        className="mt-4 flex flex-wrap items-end justify-between gap-4">
        <h1 className="text-3xl font-semibold tracking-[-1.28px] text-gray-1000 sm:text-4xl sm:tracking-[-2.4px]">
          {t.projects.heading}
        </h1>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 rounded-sm border border-gray-alpha-400 bg-background-200 p-1">
            {filters(t).map((f) => (
              <button
                key={f.value}
                onClick={() => setActiveFilter(f.value)}
                className={`rounded-xs px-3 py-1 font-sans text-xs font-medium transition-colors duration-150 ${
                  activeFilter === f.value
                    ? "bg-gray-1000 text-background-100"
                    : "text-gray-800 hover:text-gray-1000"
                }`}>
                {f.label}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-1 rounded-sm border border-gray-alpha-400 bg-background-200 p-1">
            {viewModes(t).map(({ icon: Icon, value, label }) => (
              <button
                key={value}
                onClick={() => setViewMode(value)}
                aria-label={label}
                className={`flex h-6 w-7 items-center justify-center rounded-xs transition-colors duration-150 ${
                  viewMode === value
                    ? "bg-gray-1000 text-background-100"
                    : "text-gray-800 hover:text-gray-1000"
                }`}>
                <Icon className="h-3.5 w-3.5" strokeWidth={2} />
              </button>
            ))}
          </div>
        </div>
      </motion.div>

      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        transition={{
          duration: 0.4,
          delay: 0.1,
          ease: [0.175, 0.885, 0.32, 1.1],
        }}
        className="mt-12">
        {fetchError ? (
          <p className="py-20 text-center text-sm text-gray-700">
            {t.projects.loadError}
          </p>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeFilter}-${viewMode}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}>
              {showWeb && (isLoading || webProjects.length > 0) && (
                <Section
                  eyebrow={t.projects.sectionWeb}
                  category="web"
                  icon={Globe}
                  projects={webProjects}
                  viewMode={viewMode}
                  isSkeleton={isLoading}
                />
              )}
              {showMobile && (isLoading || mobileProjects.length > 0) && (
                <Section
                  eyebrow={t.projects.sectionMobile}
                  category="mobile"
                  icon={Smartphone}
                  projects={mobileProjects}
                  viewMode={viewMode}
                  isSkeleton={isLoading}
                />
              )}
            </motion.div>
          </AnimatePresence>
        )}
      </motion.div>
    </section>
  );
}
