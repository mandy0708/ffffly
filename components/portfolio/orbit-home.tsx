"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { coverImages } from "@/lib/work-images";

const works = [
  { slug: "yuanhuan-intelligent", title: "MetaCircle", type: "Brand identity", ratio: "landscape" },
  { slug: "4paradigm-mahjong", title: "4Paradigm", type: "Culture & IP", ratio: "square" },
  { slug: "zhipu-brand-upgrade", title: "Zhipu AI", type: "Brand identity", ratio: "portrait" },
  { slug: "emonster-branding", title: "Emonster", type: "Packaging", ratio: "landscape" },
  { slug: "4paradigm-culture-ip", title: "4Paradigm IP", type: "Character design", ratio: "square" },
  { slug: "tetellus-branding", title: "Tetellus", type: "Brand identity", ratio: "landscape" },
  { slug: "meizhibao-branding", title: "Meizhibao", type: "Brand & packaging", ratio: "portrait" },
  { slug: "4paradigm-onboarding-gifts", title: "Welcome kit", type: "Culture & experience", ratio: "landscape" },
] as const;

function subscribeMotion(callback: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}
const motionSnapshot = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function OrbitHome() {
  const scene = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLAnchorElement | null)[]>([]);
  const phase = useRef(0);
  const [paused, setPaused] = useState(false);
  const reducedMotion = useSyncExternalStore(subscribeMotion, motionSnapshot, () => false);

  useEffect(() => {
    const element = scene.current;
    if (!element) return;
    let frame = 0;
    let previous = 0;
    let rendered = 0;
    let width = element.clientWidth;
    let height = element.clientHeight;
    const draw = () => {
      const mobile = width < 700;
      const radiusX = mobile ? width * 0.66 : Math.min(width * 0.455, 860);
      const radiusY = mobile ? Math.min(height * 0.365, 430) : Math.max(270, Math.min(height * 0.48, 430));
      cards.current.forEach((card, index) => {
        if (!card) return;
        const angle = phase.current + index * Math.PI * 2 / works.length - Math.PI / 2 + 0.16;
        const depth = (Math.sin(angle) + 1) / 2;
        const cosine = Math.cos(angle);
        const sine = Math.sin(angle);
        // A soft rectangular orbit keeps the central reading area clear.
        const x = Math.sign(cosine) * Math.pow(Math.abs(cosine), 0.6) * radiusX;
        const y = Math.sign(sine) * Math.pow(Math.abs(sine), 0.6) * radiusY;
        const scale = 0.83 + depth * 0.21;
        const tilt = Math.cos(angle) * -9;
        card.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) rotate(${tilt}deg) scale(${scale})`;
        card.style.opacity = String(0.7 + depth * 0.3);
        card.style.zIndex = String(Math.round(depth * 10));
      });
      element.dataset.ready = "true";
    };
    const observer = new ResizeObserver(() => {
      width = element.clientWidth;
      height = element.clientHeight;
      draw();
    });
    observer.observe(element);
    const tick = (now: number) => {
      const delta = previous ? Math.min(now - previous, 64) : 0;
      previous = now;
      if (!paused && !reducedMotion && !document.hidden) phase.current += delta * Math.PI * 2 / 110000;
      if (now - rendered >= 32) { draw(); rendered = now; }
      frame = requestAnimationFrame(tick);
    };
    draw();
    if (!paused && !reducedMotion) frame = requestAnimationFrame(tick);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, [paused, reducedMotion]);

  return (
    <section className="orbit-home" aria-label="Mandy ZhangMan — Brand and creative designer">
      <div ref={scene} className="orbit-scene" onFocusCapture={() => setPaused(true)}>
        {works.map((work, index) => (
          <Link href={`/work/${work.slug}`} key={work.slug} className={`orbit-card orbit-card--${work.ratio}`} ref={(node) => { cards.current[index] = node; }} aria-label={`View ${work.title} — ${work.type}`}>
            <div className="orbit-card-image"><Image src={coverImages[work.slug]} alt={work.title} fill sizes="(max-width: 700px) 140px, (max-width: 1200px) 180px, 220px" quality={85} loading="eager" draggable={false} /></div>
            <span className="orbit-card-caption"><span>{work.title}</span><span>{work.type}</span></span>
          </Link>
        ))}
      </div>
      <div className="orbit-intro">
        <p className="orbit-eyebrow">HELLO, I&apos;M MANDY ZHANGMAN</p>
        <h1>Making brands<br /><span>for AI, with AI.</span></h1>
        <p className="orbit-description">品牌策略、创意与视觉设计。<br />以清晰的想法，构建完整的品牌体验。</p>
        <div className="orbit-actions"><Link href="/work" className="orbit-primary">Explore my work</Link><Link href="/about" className="orbit-secondary">A little about me</Link></div>
      </div>
      <div className="orbit-bottom"><span className="orbit-signature">BRAND. DESIGN. EXPERIENCE.</span><button type="button" className="orbit-motion-control" onClick={() => setPaused(!paused)} disabled={reducedMotion} aria-label={reducedMotion ? "已遵循系统减少动态效果设置" : paused ? "播放图片旋转" : "暂停图片旋转"} aria-pressed={paused || reducedMotion}><svg viewBox="0 0 16 16" fill="none" aria-hidden="true">{paused || reducedMotion ? <path d="m5 3 7 5-7 5V3Z" fill="currentColor" /> : <><path d="M5 3v10M11 3v10" stroke="currentColor" strokeWidth="2" /></>}</svg><span>{reducedMotion ? "Motion off" : paused ? "Play motion" : "Pause motion"}</span></button></div>
    </section>
  );
}
