"use client";

import { useId } from 'react';

export function AIFilterSwitch({ active, onChange }: { active: boolean; onChange: (active: boolean) => void }) {
  const gradient = useId();
  return <button className="ai-filter-switch" type="button" role="switch" aria-checked={active} aria-label="With AI" onClick={() => onChange(!active)}>
    <span className="ai-filter-spark" aria-hidden="true">
      <svg viewBox="0 0 32 32" fill="none">
        <defs><linearGradient id={gradient} x1="3" y1="3" x2="30" y2="28" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8CEBEB" /><stop offset=".45" stopColor="#B99AFF" /><stop offset=".75" stopColor="#F4A8DC" /><stop offset="1" stopColor="#FFD9A2" />
        </linearGradient></defs>
        <path className="ai-spark-main" d="M15 2.5c1.6 8.5 4 11 12.5 12.5C19 16.6 16.6 19 15 27.5 13.4 19 11 16.6 2.5 15 11 13.4 13.4 11 15 2.5Z" fill={`url(#${gradient})`} />
        <path className="ai-spark-satellite" d="m26 2 1.1 3.9L31 7l-3.9 1.1L26 12l-1.1-3.9L21 7l3.9-1.1L26 2Z" fill={`url(#${gradient})`} />
        <circle className="ai-spark-dot" cx="27" cy="25" r="1.5" fill={`url(#${gradient})`} />
      </svg>
    </span>
    <span className="ai-filter-label">With AI</span>
  </button>;
}
