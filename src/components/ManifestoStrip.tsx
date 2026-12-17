import { MANIFESTO_ITEMS } from '../data/siteContent';
import { CoralStar } from './Icons';

export function ManifestoStrip() {
  return (
    <div className="border-y border-[var(--border-subtle)] bg-[var(--bg-surface)]/70">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-4 px-5 py-6 sm:grid-cols-2 sm:px-8 lg:grid-cols-4 lg:items-center">
        <div className="text-sm leading-snug">
          <p className="font-medium text-[var(--text-primary)]">Para quem empreende.</p>
          <p className="text-[var(--text-secondary)]">Com quem desenvolve.</p>
        </div>

        {MANIFESTO_ITEMS.map((item) => (
          <div
            key={item}
            className="flex items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-3 text-sm font-medium text-[var(--text-primary)] sm:border-t-0 sm:pt-0 lg:justify-start"
          >
            <span>{item}</span>
            <CoralStar className="h-3.5 w-3.5 shrink-0 text-[var(--accent-coral)]" />
          </div>
        ))}
      </div>
    </div>
  );
}
