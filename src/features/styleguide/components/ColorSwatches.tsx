import { useEffect, useState, useSyncExternalStore } from 'react';

import type { ColorToken } from '../data/profile';

type Props = { tokens: ColorToken[]; copiedLabel: string };

const noopSubscribe = () => () => {};

/** Reads the live value of a CSS custom property, so swatches always match global.css. */
function useCssToken(token: string): string {
  return useSyncExternalStore(
    noopSubscribe,
    () => getComputedStyle(document.documentElement).getPropertyValue(token).trim(),
    () => '',
  );
}

function Swatch({ token, name, copiedLabel }: ColorToken & { copiedLabel: string }) {
  const value = useCssToken(token);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const id = setTimeout(() => setCopied(false), 1500);
    return () => clearTimeout(id);
  }, [copied]);

  const copy = async () => {
    if (!value) return;
    await navigator.clipboard.writeText(value);
    setCopied(true);
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="group w-full overflow-hidden rounded-card border border-line bg-surface text-left shadow-card transition hover:-translate-y-0.5"
    >
      <span className="block h-20" style={{ background: `var(${token})` }} />
      <span className="block p-3">
        <span className="block text-sm font-semibold text-ink">{name}</span>
        <span className="block font-mono text-xs text-ink-subtle uppercase" aria-live="polite">
          {copied ? copiedLabel : value || '…'}
        </span>
      </span>
    </button>
  );
}

export function ColorSwatches({ tokens, copiedLabel }: Props) {
  return (
    <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
      {tokens.map((t) => (
        <li key={t.token}>
          <Swatch {...t} copiedLabel={copiedLabel} />
        </li>
      ))}
    </ul>
  );
}
