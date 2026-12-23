import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { DROPS, ORDER, type SlotId } from '../../data/drops';
import { EASE } from '../../config/motion';
import { usePortfolio } from '../../state/PortfolioContext';
import { FumblRoom } from './rooms/FumblRoom';
import { YellowTagRoom } from './rooms/YellowTagRoom';
import { XenieRoom } from './rooms/XenieRoom';
import { EneavorRoom } from './rooms/EneavorRoom';
import { DossierRoom } from './rooms/DossierRoom';
import { HireRoom } from './rooms/HireRoom';

function renderRoom(id: SlotId) {
  switch (id) {
    case 'A1':
      return <FumblRoom key="A1" />;
    case 'A2':
      return <YellowTagRoom key="A2" />;
    case 'B1':
      return <XenieRoom key="B1" />;
    case 'B2':
      return <EneavorRoom key="B2" />;
    case 'C1':
      return <DossierRoom key="C1" />;
    case 'C2':
      return <HireRoom key="C2" />;
  }
}

export function InspectionRoom() {
  const { phase, activeId, closeRoom, next, prev, isDesktop } = usePortfolio();
  const prefersReduced = useReducedMotion();

  const showScrim = phase === 'zooming' || phase === 'inspect';
  const showRoom = phase === 'inspect';
  const drop = DROPS[activeId];
  const idx = ORDER.indexOf(activeId);
  const prevId = ORDER[(idx - 1 + ORDER.length) % ORDER.length];
  const nextId = ORDER[(idx + 1) % ORDER.length];

  return (
    <>
      {/* Studio-matched dissolve scrim between camera zoom and room */}
      <AnimatePresence>
        {showScrim && isDesktop && !prefersReduced && (
          <motion.div
            key="zoom-scrim"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, delay: phase === 'zooming' ? 0.15 : 0, ease: EASE }}
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-30"
            style={{
              background: `linear-gradient(135deg, #EBE7DF 0%, ${drop.theme.stageBg} 48%, #F6F3E6 100%)`,
            }}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showRoom && (
          <motion.section
            key="inspection-room"
            role="dialog"
            aria-modal="true"
            aria-label={`${drop.id} ${drop.title}`}
            initial={isDesktop && !prefersReduced ? { opacity: 0 } : { y: '100%', opacity: 0.9 }}
            animate={isDesktop && !prefersReduced ? { opacity: 1 } : { y: 0, opacity: 1 }}
            exit={isDesktop && !prefersReduced ? { opacity: 0 } : { y: '100%', opacity: 0.85 }}
            transition={{ duration: isDesktop ? 0.35 : 0.32, ease: EASE }}
            className="fixed inset-0 z-40 flex flex-col bg-alabaster"
          >
            {/* Persistent Top Navigation Bar */}
            <header className="flex h-14 shrink-0 items-center justify-between gap-2 border-b border-obsidian/10 bg-alabaster px-3 desk:px-6">
              <button
                type="button"
                onClick={closeRoom}
                className="inline-flex cursor-pointer items-center gap-1.5 font-sans text-[13px] font-medium tracking-normal text-obsidian transition-colors hover:text-enamel"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">
                  Back to Machine
                  <kbd className="ml-1 rounded border border-obsidian/20 px-1 font-mono text-[10px]">
                    Esc
                  </kbd>
                </span>
                <span className="sm:hidden">Back</span>
              </button>

              <div className="inline-flex items-center gap-2 rounded-full bg-obsidian px-3 py-1 font-mono text-[9.5px] font-medium tracking-[0.12em] text-alabaster desk:px-3.5 desk:text-[10px]">
                <span className="h-1.5 w-1.5 rounded-full bg-enamel" />
                <span>
                  DROP {drop.id} · {drop.index} / 06
                </span>
              </div>

              <div className="flex items-center gap-1.5 desk:gap-2">
                <button
                  type="button"
                  onClick={prev}
                  aria-label={`Previous drop ${prevId}`}
                  className="inline-flex cursor-pointer items-center gap-1 border border-obsidian/15 px-2.5 py-1.5 font-sans text-[12.5px] font-medium tracking-normal text-obsidian transition-colors hover:border-obsidian hover:bg-obsidian hover:text-alabaster"
                >
                  <ArrowLeft className="h-3 w-3" />
                  <span className="hidden sm:inline">Prev · {prevId}</span>
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label={`Next drop ${nextId}`}
                  className="inline-flex cursor-pointer items-center gap-1 border border-obsidian/15 px-2.5 py-1.5 font-sans text-[12.5px] font-medium tracking-normal text-obsidian transition-colors hover:border-obsidian hover:bg-obsidian hover:text-alabaster"
                >
                  <span className="hidden sm:inline">Next · {nextId}</span>
                  <ArrowRight className="h-3 w-3" />
                </button>
              </div>
            </header>

            {/* Drop Content */}
            <div className="relative min-h-0 flex-1 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeId}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.24, ease: EASE }}
                  className="h-full"
                >
                  {renderRoom(activeId)}
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
}
