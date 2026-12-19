"use client";
import { useLanguage } from "@/components/i18n/language-provider";

import Image from "next/image";
import { FilterPills } from "./filter-pills";
import { BrowseHeading } from "./browse-heading";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import type { StaticImageData } from "next/image";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "2026-03-18" → "Mar 18, 2026" */
function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${MONTHS[m - 1]} ${d}, ${y}`;
}

export type WorkProject = {
  slug: string;
  tag: string;
  categories?: string[];
  title: string;
  description: string;
  date?: string;
  image: StaticImageData;
  comingSoon?: boolean;
};

const CATEGORIES = ["All Projects", "Branding", "Marketing", "Culture&IP", "Packaging"] as const;
const SUBTITLES: Record<string,string> = {
  "All Projects": "从品牌定位到视觉系统，为 AI 公司打造品牌",
  Branding: "品牌定位、视觉识别与设计系统",
  Marketing: "品牌发布、活动与传播视觉",
  "Culture&IP": "企业文化、IP 形象与周边设计",
  Packaging: "包装与实物设计，把品牌带到用户手中",
};

// Under the Branding filter, 4Paradigm should lead ahead of Zhipu — the
// reverse of their order in "All Projects" — so this list overrides it there.
const BRANDING_ORDER = [
  "northeastern-choice-branding",
  "yuanhuan-intelligent",
  "4paradigm-branding",
  "zhipu-brand-upgrade",
  "tetellus-branding",
  "product-packaging-design",
  "meizhibao-branding",
  "emonster-branding",
];

export function WorkGrid({ projects }: { projects: WorkProject[] }) {
  const { t } = useLanguage();
  const searchParams = useSearchParams();
  const requested = searchParams.get("category");
  const active = requested && CATEGORIES.some(category => category === requested) ? requested : CATEGORIES[0];
  function selectCategory(category: string) {
    const url = new URL(window.location.href);
    if (category === CATEGORIES[0]) url.searchParams.delete('category');
    else url.searchParams.set('category', category);
    window.history.pushState(null, '', `${url.pathname}${url.search}${url.hash}`);
  }
  const [showComingSoon, setShowComingSoon] = useState(false);

  useEffect(() => {
    if (!showComingSoon) return;
    const timer = setTimeout(() => setShowComingSoon(false), 2000);
    return () => clearTimeout(timer);
  }, [showComingSoon]);

  const filtered =
    active === "All Projects" ? projects : projects.filter((p) => (p.categories ?? [p.tag]).includes(active));
  const visible =
    active === "Branding"
      ? [...filtered].sort((a, b) => BRANDING_ORDER.indexOf(a.slug) - BRANDING_ORDER.indexOf(b.slug))
      : filtered;

  return (
    <>
      <BrowseHeading title="Projects & creative endeavors" subtitle={t(SUBTITLES[active])} />
      <div className="browse-filters">
        <FilterPills options={CATEGORIES.map(category => ({ value: category, label: category }))} value={active} onChange={selectCategory} label="Project category" />
      </div>

      <div className="work-grid">
        {visible.map((project) =>
          project.comingSoon ? (
            <button
              type="button"
              className="work-item work-item--coming-soon"
              key={project.title}
              onClick={() => setShowComingSoon(true)}
            >
              <div className="work-item-image">
                <Image src={project.image} alt={project.title} fill sizes="(max-width: 640px) 100vw, 420px" style={{ objectFit: "cover" }} />
              </div>
              <div className="work-item-body">
                <div className="work-item-head">
                  <h3>{project.title}</h3>
                </div>
                <p>{project.description}</p>
                <div className="work-item-meta">
                  <span className="work-item-cat">{project.tag}</span>
                  {project.date && <time className="work-item-date" dateTime={project.date}>{formatDate(project.date)}</time>}
                </div>
              </div>
            </button>
          ) : (
            <a className="work-item" href={`/work/${project.slug}`} key={project.title}>
              <div className="work-item-image">
                <Image src={project.image} alt={project.title} fill sizes="(max-width: 640px) 100vw, 420px" style={{ objectFit: "cover" }} />
              </div>
              <div className="work-item-body">
                <div className="work-item-head">
                  <h3>{project.title}</h3>
                </div>
                <p>{project.description}</p>
                <div className="work-item-meta">
                  <span className="work-item-cat">{project.tag}</span>
                  {project.date && <time className="work-item-date" dateTime={project.date}>{formatDate(project.date)}</time>}
                </div>
              </div>
            </a>
          ),
        )}
      </div>

      {showComingSoon && (
        <div className="coming-soon-toast" role="status">
          {t("筹备中")}
        </div>
      )}
    </>
  );
}
