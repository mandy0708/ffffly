"use client";

import { coverImages } from "@/lib/work-images";
import sketchbookImage from "@/public/images/gradients/portfolio-sketchbook.jpg";
import contactImage from "@/public/images/gradients/portfolio-content me.png";
import brandImage from "@/public/images/portfolio/brand-bag.jpg";
import brandImageMobile from "@/public/images/portfolio/brand-bag-phone.png";
import aboutImage from "@/public/images/portfolio/about-me.jpg";
import cultureImage from "@/public/images/portfolio/culture-cover.jpg";
import cultureImageMobile from "@/public/images/portfolio/culture-cover-phone.jpeg";
import { WorkCard } from "@/components/portfolio/work-card";
import { AwardsBadgeCard } from "@/components/portfolio/awards-badge-card";

export function WorkCards() {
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
        subtitle="Building brands from positioning to system."
      />

      <WorkCard
        className="card-about"
        href="/about"
        image={aboutImage}
        imageAlt="Portrait of Mandy ZhangMan"
        title="About Me"
        subtitle="Brand designer, AI tinkerer, and problem-solver."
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
        href="/work?category=Culture%26IP"
        image={cultureImage}
        mobileImage={cultureImageMobile}
        imageAlt="Backpack with 4Paradigm brand patches"
        title="Culture & IP"
        subtitle="Corporate culture, IP and merchandise design."
      />

      <div className="mandy-badge" aria-hidden="true">
        👋 Hello, I&apos;m Mandy !
      </div>

      <AwardsBadgeCard />
    </div>
  );
}
