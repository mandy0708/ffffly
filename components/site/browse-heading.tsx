"use client";

import { useEffect, useRef, useState } from "react";

export function BrowseHeading({ title, subtitle }: { title: string; subtitle: string }) {
  const text = useRef<HTMLParagraphElement>(null);
  const previous = useRef(subtitle);
  const [displayed, setDisplayed] = useState(subtitle);
  useEffect(() => {
    if (previous.current === subtitle) return;
    previous.current = subtitle;
    let canceled = false;
    let incoming: Animation | undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      queueMicrotask(() => { if (!canceled) setDisplayed(subtitle); });
      return () => { canceled = true; };
    }
    const outgoing = text.current?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 100, fill: 'forwards', easing: 'ease-out' });
    outgoing?.finished.then(() => {
      if (canceled) return;
      setDisplayed(subtitle);
      outgoing.cancel();
      incoming = text.current?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 180, easing: 'ease-out' });
    }).catch(() => {});
    return () => { canceled = true; outgoing?.cancel(); incoming?.cancel(); };
  }, [subtitle]);
  return <header className="browse-heading">
    <h1>{title}</h1>
    <div className="browse-subtitle-space"><p ref={text} className="browse-subtitle" aria-live="polite">{displayed}</p></div>
  </header>;
}
