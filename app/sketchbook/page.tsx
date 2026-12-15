import type { Metadata } from "next";
import { DotField } from "@/components/portfolio/dot-field";
import { SiteNav } from "@/components/site/site-nav";
import { SiteFooter } from "@/components/site/site-footer";
import { SketchbookBrowser } from "@/components/site/sketchbook-browser";
import { sketchbookMedia } from "@/lib/sketchbook-media";

export const metadata: Metadata = {
  title: "Sketchbook — Mandy ZhangMan",
  description: "记录创作过程中的视觉碎片、想法与实验",
};

export default async function SketchbookPage({ searchParams }: { searchParams: Promise<{ tag?: string; ai?: string }> }) {
  await searchParams;
  return (
    <main className="site-shell">
      <DotField fixed />
      <SiteNav />
      <div className="site-main sketchbook-main">
        <SketchbookBrowser items={sketchbookMedia} />
      </div>
      <SiteFooter />
    </main>
  );
}
