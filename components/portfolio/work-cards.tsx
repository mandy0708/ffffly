"use client";

import { useLanguage } from "@/components/i18n/language-provider";

import { coverImages } from "@/lib/work-images";
import sketchbookImage from "@/public/images/gradients/portfolio-sketchbook.jpg";
import contactImage from "@/public/images/gradients/portfolio-content me.png";
import brandImage from "@/public/images/portfolio/brand-bag.jpg";
import brandImageMobile from "@/public/images/portfolio/brand-bag-phone.png";
import aboutImage from "@/public/images/portfolio/about-me.jpg";
// Replace this asset import to change the AI in Practice homepage cover.
import aiPracticeCover from "@/public/images/home/ai-in-practice-cat.webp";
import { WorkCard } from "@/components/portfolio/work-card";
import { AwardsBadgeCard } from "@/components/portfolio/awards-badge-card";

export function WorkCards() {
  const { locale } = useLanguage();
  return (
    <div id="work" className="works" aria-label="Selected work">
      <WorkCard
        className="card-sketchbook"
        href="/sketchbook"
        image={sketchbookImage}
        imageAlt="Soft green gradient"
        title="Sketchbook"
        subtitle="Illustration, 3D and motion — loose, unbriefed exploration."
      />

      <WorkCard
        className="card-brand"
        href="/work"
        image={brandImage}
        mobileImage={brandImageMobile}
        slides={[brandImage, coverImages["zhipu-brand-upgrade"], coverImages["emonster-branding"], coverImages["4paradigm-mahjong"]]}
        imageAlt="Selected brand design projects"
        objectPosition="center 65%"
        title="Portfolio"
        subtitle={locale === "zh" ? "从品牌定位到视觉系统，打造完整品牌。" : "Building brands from positioning to system."}
      />

      <WorkCard
        className="card-about"
        href="/about"
        image={aboutImage}
        imageAlt="Portrait of Mandy ZhangMan"
        title="About Me"
        subtitle={locale === "zh" ? "品牌设计师、AI 探索者，也擅长解决问题。" : "Brand designer, AI tinkerer, and problem-solver."}
      />

      <WorkCard
        className="card-contact"
        href="/about#contact"
        image={contactImage}
        objectPosition="center 92%"
        imageAlt="Soft green gradient with light streaks"
        title="Contact Me"
      />

      <WorkCard
        className="card-culture"
        href="/sketchbook?tag=motion&ai=1"
        image={aiPracticeCover}
        imageAlt="A knitted cat skiing through snow"
        title="AI in Practice"
      />

      <div className="mandy-badge" aria-hidden="true">
        👋 Hello, I&apos;m Mandy !
      </div>

      <AwardsBadgeCard />
    </div>
  );
}
