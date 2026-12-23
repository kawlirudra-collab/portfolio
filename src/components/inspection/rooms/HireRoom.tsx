import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Copy, Download, MessageCircle, Phone } from 'lucide-react';
import { DROPS } from '../../../data/drops';
import { CONTACT, CV_TRACKS, type CvTrackId } from '../../../data/profile';
import { assetUrl, copyText, downloadIfExists, MISSING_CV_TOAST } from '../../../lib/files';
import { useToast } from '../../ui/ToastProvider';
import { SplitLayout } from '../InspectionPrimitives';

export function HireRoom() {
  const drop = DROPS.C2;
  const [trackId, setTrackId] = useState<CvTrackId>('founders');
  const [pressed, setPressed] = useState(false);
  const [showStamp, setShowStamp] = useState(false);
  const stampTimerRef = useRef<number | null>(null);
  const { showToast } = useToast();

  const track = CV_TRACKS.find((t) => t.id === trackId) || CV_TRACKS[0];
  const today = new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(new Date());

  const triggerAcquire = async () => {
    setPressed(true);
    window.setTimeout(() => setPressed(false), 180);

    setShowStamp(true);
    if (stampTimerRef.current !== null) window.clearTimeout(stampTimerRef.current);
    stampTimerRef.current = window.setTimeout(() => {
      setShowStamp(false);
      stampTimerRef.current = null;
    }, 2600);

    await downloadIfExists(track.url, track.filename, () => {
      showToast(MISSING_CV_TOAST);
    });
  };

  return (
    <SplitLayout
      stageBg="#0D0D0F"
      left={
        <div
          className="relative flex flex-col items-center justify-center px-5 py-7 text-alabaster desk:h-full desk:p-10"
          style={{
            background:
              'radial-gradient(circle at 50% 38%, rgba(137, 2, 5, 0.24) 0%, rgba(13, 13, 15, 0) 58%), #0D0D0F',
          }}
        >
          {/* Interactive button on dark studio pedestal */}
          <div className="relative flex flex-col items-center">
            <motion.button
              type="button"
              onClick={triggerAcquire}
              aria-label="Press to download Rudra's CV"
              animate={{
                scale: pressed ? 0.96 : 1,
                y: pressed ? 4 : 0,
              }}
              transition={{ type: 'spring', stiffness: 450, damping: 22 }}
              className="group relative z-10 cursor-pointer focus:outline-none"
            >
              <img
                src={assetUrl('/assets/vending/cutouts/slot-hire.png')}
                alt="Big red button under a flip-up glass cover"
                draggable={false}
                className="h-auto w-[170px] select-none object-contain transition-all duration-200 desk:w-[270px]"
                style={{
                  filter: pressed
                    ? 'drop-shadow(0 0 36px rgba(168,6,10,0.85)) drop-shadow(0 16px 24px rgba(0,0,0,0.9))'
                    : 'drop-shadow(0 24px 30px rgba(0,0,0,0.85))',
                }}
              />
            </motion.button>

            {/* CSS Studio Pedestal */}
            <div className="relative -mt-6 flex flex-col items-center" aria-hidden="true">
              <div
                className="h-7 w-44 rounded-[50%] border border-white/10 desk:w-72"
                style={{
                  background:
                    'radial-gradient(ellipse at center, #2A2C32 0%, #15161A 72%, #0D0D0F 100%)',
                }}
              />
              <div
                className="h-14 w-44 -mt-3.5 rounded-b-[12px] desk:w-72"
                style={{
                  background:
                    'linear-gradient(90deg, #0E0F12 0%, #24262C 38%, #1B1C20 65%, #0D0D0F 100%)',
                }}
              />
            </div>

            <div className="mt-4 font-sans text-[12.5px] font-medium tracking-normal text-alabaster/65">
              Go on, press it.
            </div>
          </div>

          {/* Role Track Selector */}
          <div className="mt-8 w-full max-w-[520px]">
            <div className="mb-2.5 text-center font-mono text-[9.5px] tracking-[0.14em] text-alabaster/50">
              SELECT A ROLE TRACK
            </div>
            <div className="flex flex-wrap justify-center gap-2">
              {CV_TRACKS.map((t) => {
                const active = t.id === trackId;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTrackId(t.id)}
                    className={`cursor-pointer whitespace-nowrap rounded border px-3 py-2 font-sans text-[12.5px] font-medium tracking-normal transition-colors ${
                      active
                        ? 'border-enamel bg-enamel text-alabaster'
                        : 'border-white/15 bg-white/[0.04] text-alabaster/75 hover:border-white/35 hover:text-white'
                    }`}
                  >
                    {t.shortLabel}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      }
      right={
        <div className="flex flex-col desk:min-h-full">
          <div className="font-mono text-[10px] tracking-[0.16em] text-stone desk:text-[10.5px]">
            {drop.eyebrow}
          </div>
          <h2 className="mt-2 font-display text-[clamp(38px,4.5vw,66px)] font-normal leading-[0.98] tracking-[-0.025em] text-obsidian">
            {drop.title}
          </h2>

          {/* Deadpan Thermal Receipt */}
          <motion.div
            animate={showStamp ? { x: [0, -4, 4, -2, 0] } : { x: 0 }}
            transition={{ duration: 0.25 }}
            className="receipt-perf relative my-8 border-x border-obsidian/10 px-6 py-7 font-mono text-[12px] text-obsidian shadow-[0_20px_50px_-20px_rgba(20,21,23,0.22)] desk:px-7 desk:text-[12.5px]"
          >
            {/* Kinetic Red Stamp Overlay */}
            <AnimatePresence>
              {showStamp && (
                <div className="pointer-events-none absolute inset-x-0 bottom-10 z-20 flex justify-center">
                  <motion.div
                    initial={{ scale: 2.4, opacity: 0, rotate: -18 }}
                    animate={{ scale: 1, opacity: 0.94, rotate: -10 }}
                    exit={{ opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 22 }}
                    className="rounded border-[3px] border-enamel bg-[#FBFAF3]/92 px-4 py-1.5 text-center font-mono text-[12px] font-bold tracking-[0.14em] text-enamel shadow-sm"
                  >
                    GOOD
                    <br />
                    CHOICE
                  </motion.div>
                </div>
              )}
            </AnimatePresence>

            <div className="text-center">
              <div className="text-[11px] font-bold tracking-[0.14em]">
                RUDRA KAWLI · HIRING RECEIPT
              </div>
              <div className="mt-1 text-[9.5px] tracking-[0.1em] text-stone">
                {today} · ORDER #C2 · MUMBAI
              </div>
            </div>

            <div className="my-4 border-t border-dashed border-obsidian/30" />

            <div className="space-y-3">
              {[
                { k: 'Role Track', v: track.receiptLabel },
                { k: 'Location', v: 'Mumbai (In-Office / Hybrid) or Remote' },
                { k: 'Notice Period', v: '0 Days, Immediate Joining' },
                { k: 'Core Focus', v: 'Brand, Design & Creative Tech' },
                { k: 'Experience Letters', v: 'Eneavor (Mumbai) + Kiddobee (Paris)' },
              ].map((row) => (
                <div key={row.k} className="flex flex-col gap-0.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="shrink-0 text-[10.5px] text-stone">{row.k}:</span>
                    <span className="hidden flex-1 border-b border-dotted border-obsidian/25 sm:block" />
                    <span className="text-right text-[11px] font-bold text-obsidian">
                      {row.v}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="my-4 border-t border-dashed border-obsidian/30" />

            <div className="flex items-center justify-between text-[12px] font-bold">
              <span>TOTAL DUE</span>
              <span className="text-enamel">ONE INTERVIEW</span>
            </div>

            <div className="mt-5">
              <div className="receipt-barcode mx-auto w-4/5 opacity-80" aria-hidden="true" />
              <div className="mt-1.5 text-center text-[9px] tracking-[0.2em] text-stone">
                *THANK YOU, COME AGAIN*
              </div>
            </div>
          </motion.div>

          {/* Primary CTA */}
          <button
            type="button"
            onClick={triggerAcquire}
            className="flex w-full cursor-pointer items-center justify-center gap-2 border-2 border-enamel bg-enamel px-5 py-3.5 font-sans text-[14px] font-semibold tracking-normal text-alabaster transition-colors hover:bg-alabaster hover:text-enamel"
          >
            <Download className="h-4 w-4" />
            {track.buttonLabel}
          </button>

          {/* Secondary Action Strip */}
          <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
            <button
              type="button"
              onClick={async () => {
                await copyText(CONTACT.email);
                showToast('Email copied to clipboard');
              }}
              className="flex cursor-pointer items-center justify-center gap-1.5 border border-obsidian/20 bg-white/60 px-2.5 py-2.5 font-sans text-[12.5px] font-medium tracking-normal text-obsidian transition-colors hover:border-obsidian hover:bg-obsidian hover:text-alabaster"
            >
              <Copy className="h-3 w-3 shrink-0" />
              <span className="truncate">Copy Email</span>
            </button>

            <a
              href={CONTACT.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 border border-obsidian/20 bg-white/60 px-2.5 py-2.5 font-sans text-[12.5px] font-medium tracking-normal text-obsidian transition-colors hover:border-obsidian hover:bg-obsidian hover:text-alabaster"
            >
              <MessageCircle className="h-3 w-3 shrink-0" />
              <span className="truncate">WhatsApp</span>
            </a>

            <a
              href={CONTACT.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 border border-obsidian/20 bg-white/60 px-2.5 py-2.5 font-sans text-[12.5px] font-medium tracking-normal text-obsidian transition-colors hover:border-obsidian hover:bg-obsidian hover:text-alabaster"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3 w-3 shrink-0" />
            </a>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[9.5px] text-stone">
            <span>{CONTACT.email}</span>
            <a
              href={CONTACT.phoneHref}
              className="inline-flex items-center gap-1 hover:text-enamel"
            >
              <Phone className="h-3 w-3" />
              {CONTACT.phoneDisplay}
            </a>
          </div>
        </div>
      }
    />
  );
}
