import { useState, type ReactNode } from 'react';

type Background = 'light' | 'muted' | 'dark';

const backgrounds: Record<Background, string> = {
  light: 'bg-surface text-ink',
  muted: 'bg-surface-muted text-ink',
  dark: 'bg-brand-950 text-white',
};

type Props = { children?: ReactNode; labels: Record<Background, string> };

/** Lets the viewer preview the (placeholder) logo on the allowed backgrounds. */
export function LogoPreview({ children, labels }: Props) {
  const [bg, setBg] = useState<Background>('light');

  return (
    <div className="overflow-hidden rounded-card border border-line">
      <div className={`flex h-56 items-center justify-center transition-colors ${backgrounds[bg]}`}>
        {children}
      </div>
      <div role="radiogroup" className="flex gap-2 border-t border-line bg-surface p-3">
        {(Object.keys(backgrounds) as Background[]).map((key) => (
          <button
            key={key}
            type="button"
            role="radio"
            aria-checked={bg === key}
            onClick={() => setBg(key)}
            className={`rounded-button px-4 py-1.5 text-sm font-medium ${
              bg === key ? 'bg-brand-700 text-white' : 'text-ink-muted hover:bg-surface-muted'
            }`}
          >
            {labels[key]}
          </button>
        ))}
      </div>
    </div>
  );
}
