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
  const { phase, setView, hasDispensed, dispense, openDirect } = usePortfolio();
  const [istTime, setIstTime] = useState<string>(formatIstTime);

  useEffect(() => {
    const id = window.setInterval(() => setIstTime(formatIstTime()), 30_000);
    return () => window.clearInterval(id);
  }, []);

  const visible = phase === 'idle';

  return (
    <motion.div
      initial={false}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.25 }}
      className={`fixed inset-0 z-20 ${visible ? 'pointer-events-none' : 'pointer-events-none'}`}
    >
      {/* Top-Left Editorial Header */}
      <header className="pointer-events-auto absolute left-6 top-6 max-w-[300px] lg:left-10 lg:top-8 lg:max-w-[360px]">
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

      {/* Top-Right Recruiter Utility Bar */}
      <nav
        aria-label="Portfolio shortcuts"
        className="pointer-events-auto absolute right-6 top-6 flex items-center gap-2 lg:right-10 lg:top-8"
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
        className="pointer-events-none absolute inset-x-0 bottom-6 flex justify-center px-4 lg:bottom-7"
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-obsidian/10 bg-alabaster/85 px-4 py-1.5 font-sans text-[12.5px] font-medium tracking-normal text-obsidian shadow-sm backdrop-blur-sm">
          <span>Click any shelf or type a code (A1–C2) to dispense</span>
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
