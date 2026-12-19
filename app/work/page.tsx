import { getLocale } from "@/lib/i18n/server";
import { localizeProject } from "@/lib/i18n/projects";
import type { Metadata } from "next";
import { DotField } from "@/components/portfolio/dot-field";
import { SiteNav } from "@/components/site/site-nav";
import { SiteFooter } from "@/components/site/site-footer";
import { WorkGrid, type WorkProject } from "@/components/site/work-grid";
import { workProjects, comingSoonProjects } from "@/lib/work-projects";
import { coverImages } from "@/lib/work-images";

export const metadata: Metadata = {
  title: "Work — Mandy ZhangMan",
  description: "Selected brand design work for Zhipu AI and 4Paradigm.",
};

function getProjects(locale: Awaited<ReturnType<typeof getLocale>>): WorkProject[] { return [
  ...comingSoonProjects.map((project) => ({
    slug: project.slug,
    tag: project.tag,
    title: project.title,
    description: project.description,
    image: coverImages[project.slug as keyof typeof coverImages],
    comingSoon: true,
  })),
  ...workProjects.map((item) => localizeProject(item, locale)).map((project) => ({
    slug: project.slug,
    tag: project.tag,
    categories: project.categories,
    title: project.title,
    description: project.description,
    date: project.date,
    image: coverImages[project.slug as keyof typeof coverImages],
  })),
]; }

export default async function WorkPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  // Resolve query parameters on the server so the first response matches a deep link.
  await searchParams;
  const projects = getProjects(await getLocale());
  return (
    <main className="site-shell">
      <DotField fixed />
      <SiteNav />
      <div className="site-main">
        <WorkGrid projects={projects} />
      </div>
      <SiteFooter />
    </main>
  );
}
