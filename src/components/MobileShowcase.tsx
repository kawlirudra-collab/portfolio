import { ArrowRight } from 'lucide-react';
import { DROPS, ORDER } from '../data/drops';
import { usePortfolio } from '../state/PortfolioContext';

export function MobileShowcase() {
  const { setView, openDirect } = usePortfolio();

  return (
    <div className="scroll-panel fixed inset-0 overflow-y-auto bg-alabaster px-4 pb-14 pt-6 text-obsidian">
      {/* Editorial Header */}
      <header className="border-b border-obsidian/12 pb-5">
        <h1 className="font-display text-[32px] font-medium leading-none tracking-[-0.02em]">
          Rudra Kawli<span className="text-enamel">.</span>
        </h1>
        <p className="mt-2 font-sans text-[13px] tracking-normal text-stone">
          Brand Strategy · Design · Creative Technology
        </p>
        <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-obsidian/12 bg-white/75 px-3 py-1">
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-enamel opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-enamel" />
          </span>
          <span className="font-sans text-[12px] font-medium tracking-normal">
            Available Full-Time · Mumbai or Remote
          </span>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setView('index')}
            className="cursor-pointer border border-obsidian/25 bg-white/75 py-2.5 font-sans text-[13px] font-medium tracking-normal text-obsidian"
          >
            Quick Overview
          </button>
          <button
            type="button"
            onClick={() => openDirect('C2')}
            className="cursor-pointer bg-enamel py-2.5 font-sans text-[13px] font-semibold tracking-normal text-alabaster"
          >
            Hire Me · CV
          </button>
        </div>
      </header>

      {/* 2-Column Tactile Specimen Grid */}
      <div className="mt-5 grid grid-cols-2 gap-3">
        {ORDER.map((id) => {
          const d = DROPS[id];
          return (
            <button
              key={id}
              type="button"
              onClick={() => openDirect(id)}
              className="group flex cursor-pointer flex-col overflow-hidden rounded-xl border border-obsidian/12 bg-white text-left shadow-sm transition-transform active:scale-[0.98]"
            >
              <div className="relative flex aspect-square items-center justify-center bg-obsidian p-4">
                <span className="absolute left-2 top-2 rounded bg-white/12 px-1.5 py-0.5 font-mono text-[9px] font-bold text-alabaster">
                  {d.id}
                </span>
                {d.tagBadge && (
                  <span className="absolute right-2 top-2 rounded bg-enamel px-1.5 py-0.5 font-mono text-[7.5px] font-bold text-alabaster">
                    {d.tagBadge}
                  </span>
                )}
                <img
                  src={d.cutout}
                  alt={d.title}
                  className="max-h-[82%] w-auto object-contain"
                  style={{ filter: 'drop-shadow(0 8px 14px rgba(0,0,0,0.65))' }}
                />
              </div>
              <div className="flex flex-1 flex-col p-3">
                {/* Keep exact brand casing */}
                <div className="font-mono text-[10px] font-bold text-obsidian">
                  {d.tagLabel}
                </div>
                <div className="mt-0.5 font-mono text-[8.5px] tracking-[0.08em] text-stone">
                  {d.tagSub}
                </div>
                <div className="mt-auto inline-flex items-center gap-1 pt-2.5 font-sans text-[12px] font-semibold text-enamel">
                  Open
                  <ArrowRight className="h-3 w-3" />
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <p className="mt-6 text-center font-sans text-[12px] tracking-normal text-stone">
        Open on desktop for the full interactive vending machine.
      </p>
    </div>
  );
}
