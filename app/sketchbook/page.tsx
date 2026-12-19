import { getLocale } from "@/lib/i18n/server";
import { mediaEnglish } from "@/lib/i18n/media.en";
import { translate } from "@/lib/i18n/messages";
import type { Metadata } from "next";
import { DotField } from "@/components/portfolio/dot-field";
import { SiteNav } from "@/components/site/site-nav";
import { SiteFooter } from "@/components/site/site-footer";
import { SketchbookBrowser } from "@/components/site/sketchbook-browser";
import { sketchbookMedia } from "@/lib/sketchbook-media";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return { title: "Sketchbook — Mandy ZhangMan", description: translate("记录创作过程中的视觉碎片、想法与实验", locale) };
}

export default async function SketchbookPage({ searchParams }: { searchParams: Promise<{ tag?: string; ai?: string }> }) {
  await searchParams;
  const locale = await getLocale();
  const items = sketchbookMedia.map(item => locale === "en" ? { ...item, alt: mediaEnglish[item.id] || (item.form === "motion" ? "Motion experiment" : "Visual experiment") } : item);
  return (
    <main className="site-shell">
      <DotField fixed />
      <SiteNav />
      <div className="site-main sketchbook-main">
        <SketchbookBrowser items={items} />
      </div>
      <SiteFooter />
    </main>
  );
}
