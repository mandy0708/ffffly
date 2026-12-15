"use client";

export type FilterOption<T extends string> = { value: T; label: string };

/** Shared Work/Sketchbook capsule: same markup, colors and hit targets. */
export function FilterPills<T extends string>({ options, value, onChange, label }: {
  options: readonly FilterOption<T>[];
  value: T;
  onChange: (value: T) => void;
  label: string;
}) {
  return <div className="work-filter" role="radiogroup" aria-label={label}>
    {options.map((option,index) => <button
      key={option.value} type="button" role="radio" aria-checked={value === option.value}
      tabIndex={value === option.value ? 0 : -1} data-active={value === option.value}
      onClick={() => onChange(option.value)}
      onKeyDown={event => {
        let next = index;
        if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % options.length;
        else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index + options.length - 1) % options.length;
        else if (event.key === 'Home') next = 0;
        else if (event.key === 'End') next = options.length - 1;
        else return;
        event.preventDefault();
        onChange(options[next].value);
        (event.currentTarget.parentElement?.children[next] as HTMLButtonElement)?.focus();
      }}
    >{option.label}</button>)}
  </div>;
}
