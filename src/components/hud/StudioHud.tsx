import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { usePortfolio } from '../../state/PortfolioContext';

function formatIstTime(): string {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return '--:--';
  }
}

export function StudioHud() {
  const { phase, setView, hasDispensed, dispense, openDirect, keypadZoomed } = usePortfolio();
  const [istTime, setIstTime] = useState<string>(formatIstTime);

  useEffect(() => {
    const id = window.setInterval(() => setIstTime(formatIstTime()), 30_000);
    return () => window.clearInterval(id);
  }, []);

  const visible = phase === 'idle' && !keypadZoomed;
  const interactiveCls = visible ? 'pointer-events-auto' : 'pointer-events-none';

  return (
    <motion.div
      initial={false}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.25 }}
      className="pointer-events-none fixed inset-0 z-20"
    >
      {/* Mobile Compact Top Bar (< 900px) */}
      <div
        className={`${interactiveCls} absolute inset-x-4 top-[max(0.85rem,env(safe-area-inset-top))] desk:hidden`}
      >
        <div className="flex items-start justify-between gap-2">
          <h1 className="font-display text-[25px] font-medium leading-none tracking-[-0.02em] text-obsidian">
            Rudra Kawli<span className="text-enamel">.</span>
          </h1>
          <nav aria-label="Portfolio shortcuts" className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={() => setView('index')}
              className="cursor-pointer whitespace-nowrap border border-obsidian/25 bg-alabaster/85 px-2.5 py-1.5 font-sans text-[12px] font-medium tracking-normal text-obsidian backdrop-blur-sm transition-colors hover:border-obsidian hover:bg-obsidian hover:text-alabaster"
            >
              Quick Overview
            </button>
            <button
              type="button"
              onClick={() => (phase === 'idle' ? dispense('C2') : openDirect('C2'))}
              className="cursor-pointer whitespace-nowrap bg-enamel px-2.5 py-1.5 font-sans text-[12px] font-semibold tracking-normal text-alabaster transition-colors hover:bg-enamel-bright"
            >
              Hire Me · CV
            </button>
          </nav>
        </div>
        <div className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
          <p className="font-sans text-[11.5px] leading-snug tracking-normal text-stone">
            Brand Strategy · Design · Creative Technology
          </p>
          <div className="inline-flex items-center gap-1.5 rounded-full border border-obsidian/12 bg-alabaster/85 px-2.5 py-1 backdrop-blur-sm">
            <span className="relative flex h-1.5 w-1.5 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-enamel opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-enamel" />
            </span>
            <span className="font-sans text-[11px] font-medium tracking-normal text-obsidian">
              Available Full-Time · Mumbai or Remote
            </span>
          </div>
        </div>
      </div>

      {/* Desktop Top-Left Editorial Header (>= 900px, unchanged) */}
      <header className={`${interactiveCls} absolute left-6 top-6 hidden max-w-[300px] desk:block lg:left-10 lg:top-8 lg:max-w-[360px]`}>
        <h1 className="font-display text-[29px] font-medium leading-none tracking-[-0.02em] text-obsidian lg:text-[34px]">
          Rudra Kawli<span className="text-enamel">.</span>
        </h1>
        <p className="mt-2 font-sans text-[13px] leading-snug tracking-normal text-stone">
          Brand Strategy · Design · Creative Technology
        </p>
        <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-obsidian/12 bg-alabaster/85 px-3 py-1.5 backdrop-blur-sm">
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-enamel opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-enamel" />
          </span>
          <span className="font-sans text-[12px] font-medium tracking-normal text-obsidian">
            Available Full-Time · Mumbai or Remote
          </span>
        </div>
      </header>

      {/* Desktop Top-Right Recruiter Utility Bar (>= 900px, unchanged) */}
      <nav
        aria-label="Portfolio shortcuts"
        className={`${interactiveCls} absolute right-6 top-6 hidden items-center gap-2 desk:flex lg:right-10 lg:top-8`}
      >
        <button
          type="button"
          onClick={() => setView('index')}
          className="cursor-pointer border border-obsidian/25 bg-alabaster/85 px-3 py-2 font-sans text-[13px] font-medium tracking-normal text-obsidian backdrop-blur-sm transition-colors hover:border-obsidian hover:bg-obsidian hover:text-alabaster lg:px-3.5"
        >
          Quick Overview
        </button>
        <button
          type="button"
          onClick={() => (phase === 'idle' ? dispense('C2') : openDirect('C2'))}
          className="cursor-pointer bg-enamel px-3 py-2 font-sans text-[13px] font-semibold tracking-normal text-alabaster transition-colors hover:bg-enamel-bright lg:px-3.5"
        >
          Hire Me · CV
        </button>
      </nav>

      {/* Bottom-Center Micro-Prompt (fades out once a drop is dispensed) */}
      <motion.div
        initial={false}
        animate={{ opacity: hasDispensed ? 0 : 1, y: hasDispensed ? 6 : 0 }}
        transition={{ duration: 0.35 }}
        className="pointer-events-none absolute inset-x-0 bottom-[calc(0.9rem+env(safe-area-inset-bottom))] flex justify-center px-4 desk:bottom-6 lg:bottom-7"
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-obsidian/10 bg-alabaster/85 px-4 py-1.5 font-sans text-[12.5px] font-medium tracking-normal text-obsidian shadow-sm backdrop-blur-sm">
          <span className="desk:hidden">Tap any shelf to dispense</span>
          <span className="hidden desk:inline">Click any shelf or type a code (A1–C2) to dispense</span>
          <span className="inline-block h-3 w-[1.5px] animate-pulse bg-enamel" />
        </div>
      </motion.div>

      {/* Bottom Corners Telemetry */}
      <div className="pointer-events-none absolute bottom-6 left-6 hidden font-mono text-[9px] tracking-[0.14em] text-stone/80 lg:bottom-7 lg:left-10 lg:block">
        SELECTED WORK · 2023–2026
      </div>
      <div className="pointer-events-none absolute bottom-6 right-6 hidden font-mono text-[9px] tracking-[0.14em] text-stone/80 lg:bottom-7 lg:right-10 lg:block">
        MUMBAI · IST {istTime}
      </div>
    </motion.div>
  );
}
