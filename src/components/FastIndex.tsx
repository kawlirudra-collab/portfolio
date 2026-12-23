import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, Copy, Download } from 'lucide-react';
import { DROPS, PROJECT_ORDER } from '../data/drops';
import {
  CAPABILITIES,
  CONTACT,
  CV_TRACKS,
  EDUCATION,
  EXPERIENCE,
  LANGUAGES,
} from '../data/profile';
import { copyText, downloadIfExists, MISSING_CV_TOAST } from '../lib/files';
import { usePortfolio } from '../state/PortfolioContext';
import { useToast } from './ui/ToastProvider';

export function FastIndex() {
  const { setView, openDirect, isDesktop } = usePortfolio();
  const { showToast } = useToast();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="scroll-panel fixed inset-0 z-30 overflow-y-auto overscroll-contain bg-alabaster text-obsidian"
    >
      <div className="mx-auto max-w-6xl px-6 pb-[calc(5rem+env(safe-area-inset-bottom))] pt-8 desk:px-10 desk:pt-10">
        {/* Top Bar */}
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-obsidian/12 pb-6">
          <div>
            <h1 className="font-display text-[32px] font-medium leading-none tracking-[-0.02em] desk:text-[40px]">
              Rudra Kawli<span className="text-enamel">.</span>
            </h1>
            <p className="mt-2 font-sans text-[13.5px] tracking-normal text-stone">
              Executive Summary · Available Full-Time in Mumbai or Remote
            </p>
          </div>
          <button
            type="button"
            onClick={() => setView('machine')}
            className="inline-flex cursor-pointer items-center gap-2 border border-obsidian px-4 py-2.5 font-sans text-[13px] font-medium tracking-normal text-obsidian transition-colors hover:bg-obsidian hover:text-alabaster"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {isDesktop ? 'Back to Machine' : 'Back to Showcase'}
          </button>
        </header>

        {/* Contact & Positioning Strip */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-obsidian/10 bg-white/55 px-5 py-4">
          <p className="max-w-xl font-sans text-[14.5px] leading-relaxed text-obsidian/85">
            Brand strategist, designer and creative technologist based in Mumbai. I take brands from zero to launch, covering naming, identity, web and the commercial model behind them. Available to join immediately.
          </p>
          <div className="flex flex-wrap items-center gap-3 font-sans text-[13px]">
            <button
              type="button"
              onClick={async () => {
                await copyText(CONTACT.email);
                showToast('Email copied to clipboard');
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 hover:text-enamel"
            >
              <Copy className="h-3 w-3" />
              {CONTACT.email}
            </button>
            <a href={CONTACT.phoneHref} className="hover:text-enamel">
              {CONTACT.phoneDisplay}
            </a>
            <a
              href={CONTACT.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-enamel hover:underline"
            >
              LinkedIn
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>
        </div>

        {/* Selected Work */}
        <section className="mt-12">
          <div className="mb-5 font-mono text-[10.5px] font-bold tracking-[0.18em] text-stone">
            SELECTED WORK
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {PROJECT_ORDER.map((id) => {
              const d = DROPS[id];
              return (
                <article
                  key={id}
                  className="group flex flex-col overflow-hidden rounded-xl border border-obsidian/12 bg-white/65 transition-all hover:border-obsidian/35 hover:shadow-xl"
                >
                  <div className="grid grid-cols-[120px_1fr] sm:grid-cols-[150px_1fr]">
                    <div className="relative flex h-full min-h-[120px] min-w-0 items-center justify-center bg-obsidian p-4">
                      <span className="absolute left-2.5 top-2.5 z-10 rounded bg-white/10 px-1.5 py-0.5 font-mono text-[9px] font-bold text-alabaster">
                        {d.id}
                      </span>
                      <img
                        src={d.cutout}
                        alt={d.title}
                        className="max-h-24 max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-col p-5">
                      <div className="font-mono text-[9px] tracking-[0.12em] text-stone">
                        {d.kindLabel}
                      </div>
                      <h2 className="mt-1 font-display text-[26px] font-medium leading-tight text-obsidian">
                        {d.title}
                      </h2>
                      <p className="mt-2 font-sans text-[13px] leading-relaxed text-stone">
                        {d.oneLiner}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {d.chips.slice(0, 3).map((c) => (
                          <span
                            key={c.k}
                            className="rounded border border-obsidian/10 bg-alabaster px-2 py-0.5 font-mono text-[8.5px] text-obsidian/80"
                          >
                            {c.v}
                          </span>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() => openDirect(id)}
                        className="mt-auto inline-flex cursor-pointer items-center gap-1.5 pt-5 font-sans text-[13px] font-semibold tracking-normal text-enamel hover:underline"
                      >
                        Open Drop {d.id}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Verified Experience */}
        <section className="mt-14">
          <div className="mb-5 font-mono text-[10.5px] font-bold tracking-[0.18em] text-stone">
            VERIFIED EXPERIENCE
          </div>
          <div className="divide-y divide-obsidian/12 border-y border-obsidian/12">
            {EXPERIENCE.map((e) => (
              <div
                key={e.org}
                className="grid grid-cols-1 gap-2 py-5 md:grid-cols-[200px_1fr]"
              >
                <div className="font-mono text-[10.5px] text-stone">
                  <div>{e.period}</div>
                  <div className="mt-0.5 text-[9.5px] opacity-80">{e.location}</div>
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-[21px] font-medium text-obsidian">
                      {e.org}
                    </h3>
                    <span className="font-mono text-[10px] text-stone">· {e.role}</span>
                    {e.verifiedLetter && (
                      <span className="inline-flex items-center gap-1 rounded border border-emerald-700/25 bg-emerald-50 px-2 py-0.5 font-mono text-[8.5px] font-medium text-emerald-800">
                        <CheckCircle2 className="h-2.5 w-2.5" />
                        LETTER ON REQUEST
                      </span>
                    )}
                  </div>
                  {e.summary && (
                    <p className="mt-1.5 font-sans text-[13.5px] leading-relaxed text-obsidian/80">
                      {e.summary}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Education & Capabilities */}
        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.1fr]">
          <section>
            <div className="mb-4 font-mono text-[10.5px] font-bold tracking-[0.18em] text-stone">
              EDUCATION
            </div>
            <div className="space-y-5">
              {EDUCATION.map((ed) => (
                <div key={ed.org} className="rounded-lg border border-obsidian/10 bg-white/55 p-4">
                  <div className="font-mono text-[9.5px] text-stone">{ed.period}</div>
                  <h3 className="mt-1 font-display text-[19px] font-medium text-obsidian">
                    {ed.org}
                  </h3>
                  <div className="mt-0.5 font-mono text-[10px] text-enamel">{ed.role}</div>
                  {ed.summary && (
                    <p className="mt-2 font-sans text-[13px] leading-relaxed text-stone">
                      {ed.summary}
                    </p>
                  )}
                </div>
              ))}
            </div>
            <div className="mt-4 font-mono text-[10px] text-stone">
              LANGUAGES: <span className="text-obsidian">{LANGUAGES}</span>
            </div>
          </section>

          <section>
            <div className="mb-4 font-mono text-[10.5px] font-bold tracking-[0.18em] text-stone">
              SKILLS & TOOLS
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {CAPABILITIES.map((c) => (
                <div key={c.group} className="rounded-lg border border-obsidian/10 bg-white/55 p-4">
                  <div className="font-mono text-[9.5px] font-bold tracking-[0.12em] text-enamel">
                    {c.group}
                  </div>
                  <p className="mt-2 font-sans text-[13px] leading-relaxed text-obsidian/85">
                    {c.items.join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* CV Downloads */}
        <section className="mt-14 rounded-xl border border-obsidian/12 bg-obsidian p-6 text-alabaster desk:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="font-mono text-[9.5px] tracking-[0.16em] text-alabaster/60">
                TAILORED CVS
              </div>
              <h2 className="mt-1 font-display text-[26px] font-medium">
                Choose a Role Track
              </h2>
            </div>
            <button
              type="button"
              onClick={() => openDirect('C2')}
              className="cursor-pointer font-sans text-[13px] font-medium tracking-normal text-yt hover:underline"
            >
              Open Hire Rudra (C2) →
            </button>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {CV_TRACKS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() =>
                  downloadIfExists(t.url, t.filename, () => showToast(MISSING_CV_TOAST))
                }
                className="flex cursor-pointer items-center justify-center gap-2 rounded border border-enamel bg-enamel px-4 py-3 font-sans text-[13px] font-semibold tracking-normal text-alabaster transition-colors hover:bg-enamel-bright"
              >
                <Download className="h-3.5 w-3.5 shrink-0" />
                <span>{t.shortLabel} CV</span>
              </button>
            ))}
          </div>
        </section>
      </div>
    </motion.div>
  );
}
