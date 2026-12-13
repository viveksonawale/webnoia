
"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  Monitor,
  Smartphone,
  ChevronDown,
} from "lucide-react";

const PROJECTS = [
  {
    id: "metnoia",
    title: "Metanoia B2B Website",
    year: "2026",
    category: "Websites",
    tags: ["B2B", "Corporate"],
    image: "/website-images/webshowcase-image8.avif",
    link: "https://metanoiaglobal.com",
    fit: "cover",
  },
  {
    id: "micasa-doors",
    title: "Micasa Doors",
    year: "2026",
    category: "Websites",
    tags: ["B2B", "Corporate"],
    image: "/website-images/micasa-doors.avif",
    link: "https://www.micasadoor.com/",
    fit: "cover",
  },
  {
    id: "alie-surfboards",
    title: "ALIE Surfboards",
    year: "2026",
    category: "Websites",
    tags: ["B2C", "E-Commerce"],
    image: "/website-images/alie-surfboards.avif",
    comingSoon: true,
    fit: "cover",
  },
  // {
  //   id: "sms",
  //   title: "SMS - Society Management System",
  //   year: "2026",
  //   category: "Websites",
  //   tags: ["SaaS", "Management"],
  //   image: "/website-images/website-smspng.avif",
  //   hideIcon: true,
  //   fit: "cover",
  // },
  {
    id: "sms-app",
    title: "SMS - Society Management System",
    year: "2026",
    category: "Apps & More",
    tags: ["App", "Mobile", "SaaS"],
    image: "/app-images/app1.avif",
    hideIcon: true,
    fit: "cover",
  },
];

const TABS = [
  { id: "Websites", label: "Websites", icon: Monitor },
  { id: "Apps & More", label: "Apps & More", icon: Smartphone },
];

const INITIAL_PROJECT_COUNT = 3;

export default function Work() {
  const [activeTab, setActiveTab] = useState("Websites");
  const [showAll, setShowAll] = useState(false);

  const filteredProjects = PROJECTS.filter(
    (project) => project.category === activeTab
  );

  const visibleProjects = showAll
    ? filteredProjects
    : filteredProjects.slice(0, INITIAL_PROJECT_COUNT);

  const hasMoreProjects =
    filteredProjects.length > INITIAL_PROJECT_COUNT;

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    setShowAll(false);
  };

  // Keep one or two cards centered without stretching them.
  const gridLayout =
    visibleProjects.length === 1
      ? "max-w-[420px] grid-cols-1"
      : visibleProjects.length === 2
        ? "max-w-[850px] grid-cols-1 sm:grid-cols-2"
        : "max-w-6xl grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";

  return (
    <section
      id="work"
      className="relative w-full overflow-hidden border-y border-brand-border/40 bg-brand-white py-16 md:py-24"
    >
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center px-4 sm:px-6 md:px-8">

        {/* Header */}
        <div className="mb-10 max-w-3xl text-center md:mb-14">
          <div className="mb-4 flex justify-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-jade/20 bg-brand-jade/10 px-4 py-1.5 font-display text-xs font-bold uppercase tracking-[0.2em] text-brand-jade sm:text-sm">
              <Monitor className="h-3.5 w-3.5" />
              Work
            </span>
          </div>

          <h2 className="mb-4 font-display text-3xl font-bold tracking-tight text-ink-primary sm:text-4xl md:text-5xl">
            Our Work.{" "}
            <span className="font-serif font-normal italic text-brand-jade">
              Your Profits.
            </span>
          </h2>

          <p className="mx-auto max-w-xl px-4 font-sans text-sm leading-relaxed text-ink-secondary md:text-base">
            Don&apos;t take our word for it, see it for yourself.
            Here are some of our most impactful projects.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="mb-10 flex flex-wrap justify-center gap-3 md:mb-12">
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            const Icon = tab.icon;

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleTabChange(tab.id)}
                aria-pressed={isActive}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-full border-2 px-5 py-3 text-sm font-semibold transition-all duration-300 sm:px-6 ${
                  isActive
                    ? "border-brand-jade bg-brand-jade text-white shadow-[0_8px_20px_rgba(20,92,82,0.20)]"
                    : "border-brand-border bg-white text-ink-secondary hover:border-brand-jade/30 hover:text-ink-primary"
                }`}
              >
                <Icon className="h-4 w-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div
          className={`mx-auto grid w-full items-stretch justify-center gap-5 md:gap-6 ${gridLayout}`}
        >
          {visibleProjects.length > 0 ? (
            visibleProjects.map((project) => {
              const ImageContent = (
                <div className="relative mb-4 aspect-[4/3] w-full overflow-hidden rounded-xl border border-brand-border/40 bg-gray-50/80">

                  {/* Project Image */}
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className={`transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      project.comingSoon
                        ? "scale-[1.04] blur-[3px]"
                        : "group-hover:scale-[1.03]"
                    } ${
                      project.fit === "contain"
                        ? "object-contain p-4 object-center"
                        : "object-cover object-top"
                    }`}
                  />

                  {/* Centered Coming Soon Overlay */}
                  {project.comingSoon && (
                    <div className="absolute inset-0 z-20 flex items-center justify-center bg-white/20">
                      <div className="rounded-full border border-white/80 bg-white/85 px-7 py-3.5 shadow-xl backdrop-blur-md sm:px-8 sm:py-4">
                        <span className="whitespace-nowrap text-xs font-bold uppercase tracking-[0.25em] text-brand-jade sm:text-sm">
                          Coming Soon
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Normal Hover Overlay */}
                  {!project.hideIcon && !project.comingSoon && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <div className="flex h-12 w-12 scale-0 items-center justify-center rounded-full bg-brand-jade text-white shadow-lg transition-transform duration-300 ease-out group-hover:scale-100">
                        <ArrowUpRight className="h-5 w-5" />
                      </div>
                    </div>
                  )}
                </div>
              );

              return (
                <article
                  key={project.id}
                  className="group flex h-full min-w-0 flex-col rounded-2xl border border-brand-border/60 bg-[#F9F9F9] p-3 transition-all duration-300 hover:border-brand-jade/30 hover:shadow-xl"
                >
                  {/* Image Block */}
                  {project.link && !project.comingSoon ? (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${project.title} website`}
                      className="block w-full"
                    >
                      {ImageContent}
                    </a>
                  ) : (
                    ImageContent
                  )}

                  {/* Project Information */}
                  <div className="flex flex-1 items-center justify-between gap-3 px-2 pb-2">
                    <div className="flex min-w-0 flex-col">
                      <h3 className="truncate font-display text-sm font-bold text-ink-primary sm:text-base md:text-lg">
                        {project.title}
                      </h3>

                      <span className="mt-1 text-xs font-medium text-ink-secondary sm:text-sm">
                        {project.year}
                      </span>
                    </div>

                    <div className="flex shrink-0 flex-wrap items-center justify-end gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="whitespace-nowrap rounded-full bg-brand-border/40 px-2.5 py-1 text-[10px] font-semibold text-ink-primary sm:text-[11px]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })
          ) : (
            <div className="col-span-full flex items-center justify-center py-16">
              <p className="text-base text-ink-secondary">
                No projects available in this category yet.
              </p>
            </div>
          )}
        </div>

        {/* View All / Show Less */}
        {hasMoreProjects && (
          <div className="mt-9 flex w-full justify-center md:mt-12">
            <button
              type="button"
              onClick={() => setShowAll((previous) => !previous)}
              aria-expanded={showAll}
              className="group inline-flex items-center justify-center gap-2.5 rounded-full border border-brand-jade/30 bg-white px-7 py-3.5 text-sm font-semibold text-brand-jade shadow-sm transition-all duration-300 hover:border-brand-jade hover:bg-brand-jade hover:text-white hover:shadow-[0_8px_24px_rgba(20,92,82,0.16)]"
            >
              {showAll ? "Show Less" : "View All Projects"}

              <ChevronDown
                className={`h-4 w-4 transition-transform duration-300 ${
                  showAll
                    ? "rotate-180"
                    : "group-hover:translate-y-0.5"
                }`}
              />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
