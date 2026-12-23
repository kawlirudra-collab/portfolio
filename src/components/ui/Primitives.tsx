import { motion } from 'framer-motion';
import type { SpecChip } from '../../data/drops';

/**
 * Renders prose with backtick-wrapped fragments turned into crisp inline mono chips.
 */
export function RichText({ text, className = '' }: { text: string; className?: string }) {
  const parts = text.split(/(`[^`]+`)/g);
  return (
    <p className={`font-sans text-[16px] leading-[1.65] text-obsidian/85 desk:text-[16.5px] ${className}`}>
      {parts.map((part, idx) => {
        if (part.startsWith('`') && part.endsWith('`')) {
          return (
            <code
              key={idx}
              className="mx-0.5 inline-block rounded border border-obsidian/12 bg-obsidian/[0.05] px-1.5 py-[1px] font-mono text-[12.5px] font-medium text-obsidian"
            >
              {part.slice(1, -1)}
            </code>
          );
        }
        return <span key={idx}>{part}</span>;
      })}
    </p>
  );
}

export function SpecChips({ chips }: { chips: SpecChip[] }) {
  if (!chips.length) return null;
  return (
    <div className="mt-8 grid grid-cols-2 border-l border-t border-obsidian/12">
      {chips.map((chip) => (
        <div
          key={chip.k}
          className="border-b border-r border-obsidian/12 bg-alabaster/70 px-3.5 py-3"
        >
          <div className="font-mono text-[9.5px] tracking-[0.14em] text-stone">
            {chip.k}
          </div>
          <div className="mt-1 font-sans text-[13.5px] font-medium leading-snug text-obsidian">
            {chip.v}
          </div>
        </div>
      ))}
    </div>
  );
}

export interface TabOption<T extends string> {
  id: T;
  label: string;
}

export function TabPills<T extends string>({
  tabs,
  active,
  onChange,
  accent = '#890205',
  layoutGroup,
  dark = false,
}: {
  tabs: TabOption<T>[];
  active: T;
  onChange: (id: T) => void;
  accent?: string;
  layoutGroup: string;
  dark?: boolean;
}) {
  return (
    <div
      role="tablist"
      className={`flex items-center gap-1 overflow-x-auto whitespace-nowrap border-b ${
        dark ? 'border-white/12' : 'border-obsidian/12'
      }`}
    >
      {tabs.map((tab) => {
        const isActive = tab.id === active;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(tab.id)}
            className={`relative shrink-0 cursor-pointer px-3 py-2.5 font-sans text-[13px] font-medium tracking-normal transition-colors ${
              isActive
                ? dark
                  ? 'text-white'
                  : 'text-obsidian'
                : dark
                  ? 'text-white/50 hover:text-white/80'
                  : 'text-stone hover:text-obsidian'
            }`}
          >
            {tab.label}
            {isActive && (
              <motion.span
                layoutId={layoutGroup}
                transition={{ type: 'spring', stiffness: 450, damping: 36 }}
                className="absolute inset-x-2 bottom-[-1px] h-[2px]"
                style={{ backgroundColor: accent }}
              />
            )}
          </button>
        );
      })}
    </div>
  );
}

export function Grain() {
  return <div className="grain" aria-hidden="true" />;
}
