import { useState, useEffect, useRef, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, FileText, Loader2 } from 'lucide-react';
import type { DropItem } from '../../data/drops';
import { DECK_REQUEST_TOAST, fileExists } from '../../lib/files';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { RichText, SpecChips, TabPills } from '../ui/Primitives';
import { useToast } from '../ui/ToastProvider';

export function SplitLayout({
  left,
  right,
  stageBg,
}: {
  left: ReactNode;
  right: ReactNode;
  stageBg: string;
}) {
  return (
    <div className="scroll-panel h-full overflow-y-auto overscroll-contain desk:grid desk:grid-cols-[55fr_45fr] desk:overflow-hidden">
      <div
        className="relative flex flex-col desk:h-full desk:overflow-hidden"
        style={{ backgroundColor: stageBg }}
      >
        {left}
      </div>
      <div className="scroll-panel bg-alabaster px-5 pb-[calc(4rem+env(safe-area-inset-bottom))] pt-7 desk:h-full desk:overflow-y-auto desk:px-14 desk:py-12">
        {right}
      </div>
    </div>
  );
}

export function DossierPanel({
  drop,
  onOpenExternal,
  onOpenDeck,
}: {
  drop: DropItem;
  onOpenExternal?: () => void;
  onOpenDeck?: () => void;
}) {
  const [tab, setTab] = useState<'craft' | 'strategy'>('craft');

  return (
    <div className="flex flex-col desk:min-h-full">
      <div className="font-mono text-[10px] tracking-[0.16em] text-stone desk:text-[10.5px]">
        {drop.eyebrow}
      </div>

      {/* Keep exact brand casing */}
      <h2 className="mt-3 font-display text-[clamp(40px,5vw,76px)] font-normal leading-[0.98] tracking-[-0.025em] text-obsidian">
        {drop.title}
      </h2>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <span className="inline-flex items-center rounded border border-obsidian/15 bg-obsidian/[0.04] px-2.5 py-1 font-mono text-[9.5px] font-medium tracking-[0.12em] text-obsidian">
          {drop.kindLabel}
        </span>
        <span className="font-display text-[17px] italic text-stone">
          {drop.subtitle}
        </span>
      </div>

      <div className="mt-8">
        <TabPills
          tabs={[
            { id: 'craft', label: 'Craft & Build' },
            { id: 'strategy', label: 'Strategy' },
          ]}
          active={tab}
          onChange={setTab}
          accent={drop.theme.accent === '#F6F6F4' ? '#15263C' : drop.theme.accent}
          layoutGroup={`dossier-tab-${drop.id}`}
        />

        <div className="mt-6 desk:min-h-[150px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
            >
              <RichText text={tab === 'craft' ? drop.craft : drop.strategy} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <SpecChips chips={drop.chips} />

      {(drop.externalUrl || drop.deckUrl) && (
        <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-obsidian/10 pt-6">
          {drop.externalUrl && (
            <a
              href={drop.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-obsidian px-4 py-2.5 font-sans text-[13px] font-medium tracking-normal text-alabaster transition-colors hover:bg-enamel"
            >
              {drop.externalLabel || 'Visit Live Site'}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
          {onOpenExternal && (
            <button
              type="button"
              onClick={onOpenExternal}
              className="cursor-pointer border border-obsidian/20 px-3.5 py-2.5 font-sans text-[13px] font-medium tracking-normal text-obsidian transition-colors hover:border-obsidian"
            >
              Interact Live
            </button>
          )}
          {onOpenDeck && (
            <button
              type="button"
              onClick={onOpenDeck}
              className="inline-flex cursor-pointer items-center gap-1.5 border border-obsidian/20 px-3.5 py-2.5 font-sans text-[13px] font-medium tracking-normal text-obsidian transition-colors hover:border-obsidian"
            >
              <FileText className="h-3.5 w-3.5" />
              {drop.deckLabel || 'Open Pitch Deck'}
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export function LiveFrame({
  url,
  title,
  accent = '#890205',
  fallbackImage,
  fallbackImage2,
  autoFallbackMs = 9000,
  dark = true,
}: {
  url: string;
  title: string;
  accent?: string;
  fallbackImage?: string;
  fallbackImage2?: string;
  autoFallbackMs?: number;
  dark?: boolean;
}) {
  const isDesktop = useMediaQuery('(min-width: 900px)');
  const [loaded, setLoaded] = useState(false);
  const [mode, setMode] = useState<'live' | 'static'>('live');
  const [imgSrc, setImgSrc] = useState(fallbackImage);
  const desktopW = isDesktop ? 1440 : 1280;
  const desktopH = isDesktop ? 810 : 720;
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(0.5);

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const update = () => {
      const w = el.getBoundingClientRect().width;
      if (w > 0) setScale(w / desktopW);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [desktopW]);

  useEffect(() => {
    setLoaded(false);
    setMode('live');
  }, [url]);

  useEffect(() => {
    if (!fallbackImage || mode !== 'live' || loaded) return;
    const id = window.setTimeout(() => {
      setMode('static');
    }, autoFallbackMs);
    return () => window.clearTimeout(id);
  }, [fallbackImage, mode, loaded, autoFallbackMs]);

  return (
    <div className="flex w-full flex-col items-center justify-center p-4 desk:h-full desk:p-6">
      {fallbackImage && (
        <div className="mb-3 flex items-center gap-2 self-center">
          <button
            type="button"
            onClick={() => setMode('live')}
            className={`cursor-pointer rounded px-2.5 py-1 font-sans text-[12px] font-semibold tracking-normal transition-colors ${
              mode === 'live'
                ? 'bg-white text-obsidian'
                : 'bg-white/10 text-white/70 hover:bg-white/20'
            }`}
          >
            Live Site
          </button>
          <button
            type="button"
            onClick={() => setMode('static')}
            className={`cursor-pointer rounded px-2.5 py-1 font-sans text-[12px] font-semibold tracking-normal transition-colors ${
              mode === 'static'
                ? 'bg-white text-obsidian'
                : 'bg-white/10 text-white/70 hover:bg-white/20'
            }`}
          >
            Static Preview
          </button>
        </div>
      )}

      <div
        className={`flex flex-col overflow-hidden rounded-lg border shadow-2xl ${
          dark ? 'border-white/15 bg-[#121316]' : 'border-obsidian/15 bg-white'
        }`}
        style={{
          width: isDesktop ? 'min(100%, calc((100vh - 220px) * 16 / 9))' : '100%',
        }}
      >
        {/* Browser Chrome Bar */}
        <div
          className={`flex items-center justify-between gap-2 border-b px-3 py-2 ${
            dark ? 'border-white/10 bg-[#1A1C20]' : 'border-obsidian/10 bg-[#F2EFE4]'
          }`}
        >
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]" />
          </div>
          <div
            className={`min-w-0 flex-1 truncate rounded px-2.5 py-0.5 text-center font-mono text-[10px] ${
              dark ? 'bg-black/35 text-white/70' : 'bg-white text-stone'
            }`}
          >
            {url}
          </div>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex shrink-0 items-center gap-1 rounded px-2 py-0.5 font-sans text-[11px] font-medium tracking-normal transition-colors ${
              dark
                ? 'bg-white/10 text-white hover:bg-white/20'
                : 'bg-obsidian text-alabaster hover:bg-enamel'
            }`}
          >
            Open Fullscreen
            <ExternalLink className="h-2.5 w-2.5" />
          </a>
        </div>

        {/* 16:9 Viewport */}
        <div ref={viewportRef} className="relative aspect-video w-full overflow-hidden bg-[#0D0D0F]">
          {mode === 'static' && imgSrc ? (
            <img
              src={imgSrc}
              alt={`${title} screenshot`}
              onError={() => {
                if (fallbackImage2 && imgSrc !== fallbackImage2) {
                  setImgSrc(fallbackImage2);
                }
              }}
              className="h-full w-full object-cover"
            />
          ) : (
            <>
              {!loaded && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-alabaster/70">
                  <Loader2
                    className="h-5 w-5 animate-spin"
                    style={{ color: accent }}
                  />
                  <span className="font-sans text-[12px] tracking-normal">
                    Loading live site…
                  </span>
                </div>
              )}
              <iframe
                src={url}
                title={title}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allow="fullscreen; autoplay"
                onLoad={() => setLoaded(true)}
                className="absolute left-0 top-0 z-10 border-0 bg-white"
                style={{
                  width: `${desktopW}px`,
                  height: `${desktopH}px`,
                  transform: `scale(${scale})`,
                  transformOrigin: 'top left',
                }}
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export function PdfEmbed({
  url,
  label,
  accent = '#890205',
  dark = true,
}: {
  url: string;
  label: string;
  accent?: string;
  dark?: boolean;
}) {
  const isDesktop = useMediaQuery('(min-width: 900px)');
  const [exists, setExists] = useState<boolean | null>(null);
  const { showToast } = useToast();

  useEffect(() => {
    let alive = true;
    setExists(null);
    fileExists(url).then((ok) => {
      if (alive) setExists(ok);
    });
    return () => {
      alive = false;
    };
  }, [url]);

  const filename = url.split('/').pop() || 'deck.pdf';

  if (exists === null) {
    return (
      <div className="flex h-full items-center justify-center p-8">
        <Loader2 className="h-5 w-5 animate-spin" style={{ color: accent }} />
      </div>
    );
  }

  if (exists) {
    if (!isDesktop) {
      return (
        <div className="p-4">
          <div
            className={`w-full rounded-xl border p-5 text-center ${
              dark
                ? 'border-white/15 bg-white/[0.04] text-alabaster'
                : 'border-obsidian/15 bg-white/85 text-obsidian'
            }`}
          >
            <div
              className="mx-auto flex h-11 w-11 items-center justify-center rounded-full"
              style={{ backgroundColor: dark ? 'rgba(255,255,255,0.1)' : 'rgba(20,21,23,0.06)' }}
            >
              <FileText className="h-5 w-5" style={{ color: accent === '#F6F6F4' ? '#F6F3E6' : '#141517' }} />
            </div>
            <div className="mt-3 truncate font-mono text-[11px] opacity-80">
              {filename}
            </div>
            <p className={`mt-1 font-sans text-[12.5px] ${dark ? 'text-white/65' : 'text-stone'}`}>
              PDF · Tap to view full deck
            </p>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex w-full items-center justify-center gap-1.5 rounded px-4 py-3 font-sans text-[13px] font-semibold tracking-normal text-obsidian transition-opacity hover:opacity-90"
              style={{ backgroundColor: accent === '#F6F6F4' ? '#F6F3E6' : accent }}
            >
              {label} ↗
            </a>
          </div>
        </div>
      );
    }

    return (
      <div className="flex h-full flex-col p-4 desk:p-6">
        <div className="mb-3 flex items-center justify-between gap-3">
          <span
            className={`truncate font-mono text-[10px] tracking-[0.14em] ${
              dark ? 'text-white/70' : 'text-stone'
            }`}
          >
            {filename}
          </span>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded px-3 py-1.5 font-sans text-[12.5px] font-semibold tracking-normal text-obsidian transition-opacity hover:opacity-90"
            style={{ backgroundColor: accent === '#F6F6F4' ? '#F6F3E6' : accent }}
          >
            {label} ↗
          </a>
        </div>
        <iframe
          src={`${url}#view=FitH`}
          title={label}
          className="h-full min-h-[420px] w-full flex-1 rounded-lg border border-white/10 bg-white"
        />
      </div>
    );
  }

  return (
    <div className="flex h-full items-center justify-center p-6 desk:p-10">
      <div
        className={`w-full max-w-md rounded-xl border border-dashed p-8 text-center ${
          dark
            ? 'border-white/25 bg-black/35 text-alabaster'
            : 'border-obsidian/25 bg-white/75 text-obsidian'
        }`}
      >
        <div
          className="mx-auto flex h-12 w-12 items-center justify-center rounded-full"
          style={{ backgroundColor: 'rgba(137, 2, 5, 0.14)' }}
        >
          <FileText className="h-5 w-5" style={{ color: accent === '#F6F6F4' ? '#890205' : accent }} />
        </div>
        <div className="mt-4 font-sans text-[15px] font-semibold tracking-normal">
          Deck Available on Request
        </div>
        <p className={`mt-2 font-sans text-[13px] leading-relaxed ${dark ? 'text-white/65' : 'text-stone'}`}>
          The full deck is shared directly with hiring teams. Request it and I'll send it the same day.
        </p>
        <button
          type="button"
          onClick={() => showToast(DECK_REQUEST_TOAST)}
          className="mt-5 inline-flex cursor-pointer items-center gap-1.5 rounded px-4 py-2 font-sans text-[13px] font-semibold tracking-normal transition-opacity hover:opacity-90"
          style={{
            backgroundColor: accent === '#890205' ? '#890205' : accent,
            color: accent === '#890205' ? '#F6F3E6' : '#141517',
          }}
        >
          Request Deck
        </button>
      </div>
    </div>
  );
}
