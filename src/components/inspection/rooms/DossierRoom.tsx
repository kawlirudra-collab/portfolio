import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { DROPS } from '../../../data/drops';
import { CAPABILITIES, EDUCATION, EXPERIENCE, LANGUAGES } from '../../../data/profile';
import { usePortfolio } from '../../../state/PortfolioContext';
import { SplitLayout } from '../InspectionPrimitives';

export function DossierRoom() {
  const drop = DROPS.C1;
  const { openDirect } = usePortfolio();
  const timeline = [...EXPERIENCE, ...EDUCATION];

  return (
    <SplitLayout
      stageBg="#141517"
      left={
        <div className="scroll-panel p-5 text-alabaster desk:h-full desk:overflow-y-auto desk:p-10">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
            <span className="font-mono text-[10px] font-bold tracking-[0.16em] text-alabaster">
              EXPERIENCE & EDUCATION
            </span>
          </div>

          <div className="relative space-y-6 border-l border-white/15 pl-6">
            {timeline.map((entry) => (
              <article key={`${entry.org}-${entry.period}`} className="relative">
                <span
                  aria-hidden="true"
                  className={`absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-obsidian ${
                    entry.type === 'work' ? 'bg-enamel' : 'bg-alabaster/70'
                  }`}
                />
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[10px] tracking-[0.12em] text-alabaster/60">
                    {entry.period}
                  </span>
                  {entry.verifiedLetter && (
                    <span className="inline-flex items-center gap-1 rounded border border-emerald-400/30 bg-emerald-500/15 px-2 py-0.5 font-mono text-[8.5px] font-medium tracking-[0.08em] text-emerald-300">
                      <CheckCircle2 className="h-2.5 w-2.5" />
                      VERIFIED · LETTER ON REQUEST
                    </span>
                  )}
                </div>

                <h3 className="mt-1.5 font-display text-[22px] font-medium leading-tight text-alabaster">
                  {entry.org}
                </h3>
                <div className="mt-0.5 font-mono text-[10.5px] text-alabaster/75">
                  {entry.role} · {entry.location}
                </div>
                {entry.summary && (
                  <p className="mt-2 font-sans text-[13.5px] leading-relaxed text-alabaster/70">
                    {entry.summary}
                  </p>
                )}
              </article>
            ))}
          </div>
        </div>
      }
      right={
        <div className="flex flex-col desk:min-h-full">
          <div className="font-mono text-[10px] tracking-[0.16em] text-stone desk:text-[10.5px]">
            {drop.eyebrow}
          </div>
          <h2 className="mt-3 font-display text-[clamp(40px,5vw,72px)] font-normal leading-[0.98] tracking-[-0.025em] text-obsidian">
            {drop.title}
          </h2>
          <p className="mt-3 font-display text-[17px] italic text-stone">
            {drop.subtitle}
          </p>

          <div className="mt-8 space-y-5">
            <div className="font-mono text-[10px] font-bold tracking-[0.16em] text-obsidian">
              SKILLS & TOOLS
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {CAPABILITIES.map((cap) => (
                <div
                  key={cap.group}
                  className="rounded-lg border border-obsidian/12 bg-white/55 p-4"
                >
                  <div className="font-mono text-[9.5px] font-bold tracking-[0.12em] text-enamel">
                    {cap.group}
                  </div>
                  <ul className="mt-2.5 space-y-1.5">
                    {cap.items.map((item) => (
                      <li
                        key={item}
                        className="font-sans text-[13px] leading-snug text-obsidian/85"
                      >
                        · {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-7 border-t border-obsidian/12 pt-5">
            <div className="font-mono text-[9.5px] tracking-[0.14em] text-stone">
              LANGUAGES
            </div>
            <div className="mt-1.5 font-sans text-[14px] text-obsidian">
              {LANGUAGES}
            </div>
          </div>

          <div className="mt-8 pt-2">
            <button
              type="button"
              onClick={() => openDirect('C2')}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 bg-enamel px-5 py-3.5 font-sans text-[14px] font-semibold tracking-normal text-alabaster transition-colors hover:bg-enamel-bright"
            >
              Dispense C2 · Hire Rudra
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      }
    />
  );
}
