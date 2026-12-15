"use client";

export function AIFilterSwitch({ active, onChange }: { active: boolean; onChange: (active: boolean) => void }) {
  return <button className="ai-filter-switch" type="button" role="switch" aria-checked={active} aria-label="With AI" onClick={() => onChange(!active)}>
    <span className="ai-filter-label ai-filter-mixed">Mixed</span>
    <span className="ai-filter-track" aria-hidden="true">
      <span className="ai-filter-thumb" />
    </span>
    <span className="ai-filter-label ai-filter-ai">With AI</span>
  </button>;
}
