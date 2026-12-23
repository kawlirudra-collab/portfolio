import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { useReducedMotion } from 'framer-motion';
import {
  CALIBRATION_STORAGE_KEY,
  DEFAULT_CONFIG,
  type VendingConfig,
} from '../config/vendingConfig';
import { RETURN_MS, TOTAL, ZOOM_START } from '../config/motion';
import { DROPS, ORDER, type SlotId } from '../data/drops';
import { useMediaQuery } from '../hooks/useMediaQuery';

export type ViewMode = 'machine' | 'index';
export type StagePhase = 'idle' | 'dropping' | 'zooming' | 'inspect' | 'returning';

export interface CalibrationTarget {
  kind: 'slots' | 'tags' | 'bays' | 'lcd' | 'keypad' | 'chute' | 'glass';
  id?: SlotId;
}

interface PortfolioContextValue {
  view: ViewMode;
  setView: (v: ViewMode) => void;
  phase: StagePhase;
  activeId: SlotId;
  hoveredId: SlotId | null;
  setHoveredId: (id: SlotId | null) => void;
  keypadZoomed: boolean;
  setKeypadZoomed: (zoomed: boolean) => void;
  codeBuffer: string;
  lcdFlash: string | null;
  hasDispensed: boolean;
  calibrationOpen: boolean;
  setCalibrationOpen: (open: boolean) => void;
  calTarget: CalibrationTarget;
  setCalTarget: (t: CalibrationTarget) => void;
  config: VendingConfig;
  setConfig: (next: VendingConfig) => void;
  resetConfig: () => void;
  isDesktop: boolean;
  dispense: (id: SlotId) => void;
  openDirect: (id: SlotId) => void;
  closeRoom: () => void;
  next: () => void;
  prev: () => void;
  pressKey: (key: string) => void;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

function loadInitialConfig(): VendingConfig {
  if (typeof window === 'undefined') return DEFAULT_CONFIG;
  try {
    const raw = window.localStorage.getItem(CALIBRATION_STORAGE_KEY);
    if (!raw) return DEFAULT_CONFIG;
    const parsed = JSON.parse(raw) as Partial<VendingConfig>;
    return {
      slots: { ...DEFAULT_CONFIG.slots, ...parsed.slots },
      tags: { ...DEFAULT_CONFIG.tags, ...parsed.tags },
      bays: { ...DEFAULT_CONFIG.bays, ...parsed.bays },
      lcd: { ...DEFAULT_CONFIG.lcd, ...parsed.lcd },
      keypad: { ...DEFAULT_CONFIG.keypad, ...parsed.keypad },
      chute: { ...DEFAULT_CONFIG.chute, ...parsed.chute },
      glass: { ...DEFAULT_CONFIG.glass, ...parsed.glass },
    };
  } catch {
    return DEFAULT_CONFIG;
  }
}

export function PortfolioProvider({ children }: { children: ReactNode }) {
  const isDesktop = useMediaQuery('(min-width: 900px)');
  const prefersReduced = useReducedMotion();

  const [view, setViewState] = useState<ViewMode>('machine');
  const [phase, setPhase] = useState<StagePhase>('idle');
  const [activeId, setActiveId] = useState<SlotId>('A1');
  const [hoveredId, setHoveredIdState] = useState<SlotId | null>(null);
  const [keypadZoomed, setKeypadZoomed] = useState(false);
  const [codeBuffer, setCodeBuffer] = useState('');
  const [lcdFlash, setLcdFlash] = useState<string | null>(null);
  const [hasDispensed, setHasDispensed] = useState(false);
  const [calibrationOpen, setCalibrationOpen] = useState(false);
  const [calTarget, setCalTarget] = useState<CalibrationTarget>({ kind: 'slots', id: 'A1' });
  const [config, setConfigState] = useState<VendingConfig>(loadInitialConfig);

  const timersRef = useRef<number[]>([]);
  const bufferTimerRef = useRef<number | null>(null);
  const flashTimerRef = useRef<number | null>(null);
  const preloadedRef = useRef<Set<string>>(new Set());

  const clearPhaseTimers = useCallback(() => {
    for (const id of timersRef.current) window.clearTimeout(id);
    timersRef.current = [];
  }, []);

  useEffect(() => {
    return () => {
      clearPhaseTimers();
      if (bufferTimerRef.current !== null) window.clearTimeout(bufferTimerRef.current);
      if (flashTimerRef.current !== null) window.clearTimeout(flashTimerRef.current);
    };
  }, [clearPhaseTimers]);

  useEffect(() => {
    if (isDesktop) setKeypadZoomed(false);
  }, [isDesktop]);

  const setView = useCallback((v: ViewMode) => {
    if (v === 'index') setKeypadZoomed(false);
    setViewState(v);
  }, []);

  const setConfig = useCallback((next: VendingConfig) => {
    setConfigState(next);
    try {
      window.localStorage.setItem(CALIBRATION_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage quota errors
    }
  }, []);

  const resetConfig = useCallback(() => {
    setConfigState(DEFAULT_CONFIG);
    try {
      window.localStorage.removeItem(CALIBRATION_STORAGE_KEY);
    } catch {
      // ignore
    }
  }, []);

  const flashLcd = useCallback((msg: string, durationMs = 900) => {
    setLcdFlash(msg);
    if (flashTimerRef.current !== null) window.clearTimeout(flashTimerRef.current);
    flashTimerRef.current = window.setTimeout(() => {
      setLcdFlash(null);
      flashTimerRef.current = null;
    }, durationMs);
  }, []);

  const setHoveredId = useCallback((id: SlotId | null) => {
    setHoveredIdState(id);
    if (id && !preloadedRef.current.has(id)) {
      preloadedRef.current.add(id);
      for (const src of DROPS[id].preloadMedia) {
        const img = new Image();
        img.src = src;
      }
    }
  }, []);

  const dispense = useCallback(
    (id: SlotId) => {
      if (phase !== 'idle') return;
      clearPhaseTimers();
      setActiveId(id);
      setHasDispensed(true);
      setHoveredIdState(null);
      setKeypadZoomed(false);
      setCodeBuffer('');
      setLcdFlash(null);

      if (prefersReduced) {
        setPhase('inspect');
        return;
      }

      setPhase('dropping');
      timersRef.current.push(
        window.setTimeout(() => {
          setPhase('zooming');
        }, ZOOM_START),
        window.setTimeout(() => {
          setPhase('inspect');
        }, TOTAL),
      );
    },
    [phase, clearPhaseTimers, prefersReduced],
  );

  const openDirect = useCallback(
    (id: SlotId) => {
      clearPhaseTimers();
      setViewState('machine');
      setActiveId(id);
      setHasDispensed(true);
      setHoveredIdState(null);
      setKeypadZoomed(false);
      setCodeBuffer('');
      setLcdFlash(null);
      setPhase('inspect');
    },
    [clearPhaseTimers],
  );

  const closeRoom = useCallback(() => {
    if (phase !== 'inspect' && phase !== 'zooming' && phase !== 'dropping') return;
    clearPhaseTimers();
    setCodeBuffer('');
    setLcdFlash(null);
    if (prefersReduced) {
      setPhase('idle');
      return;
    }
    setPhase('returning');
    timersRef.current.push(
      window.setTimeout(() => {
        setPhase('idle');
      }, RETURN_MS),
    );
  }, [phase, clearPhaseTimers, prefersReduced]);

  const next = useCallback(() => {
    setActiveId((cur) => ORDER[(ORDER.indexOf(cur) + 1) % ORDER.length]);
  }, []);

  const prev = useCallback(() => {
    setActiveId((cur) => ORDER[(ORDER.indexOf(cur) - 1 + ORDER.length) % ORDER.length]);
  }, []);

  const scheduleBufferReset = useCallback(() => {
    if (bufferTimerRef.current !== null) window.clearTimeout(bufferTimerRef.current);
    bufferTimerRef.current = window.setTimeout(() => {
      setCodeBuffer('');
      bufferTimerRef.current = null;
    }, 4000);
  }, []);

  const triggerCode = useCallback(
    (code: string) => {
      if (ORDER.includes(code as SlotId)) {
        const slot = code as SlotId;
        setCodeBuffer(slot);
        if (keypadZoomed) {
          flashLcd(`CODE: ${slot}`, 520);
          timersRef.current.push(
            window.setTimeout(() => {
              setKeypadZoomed(false);
            }, 220),
            window.setTimeout(() => {
              dispense(slot);
            }, 480),
          );
        } else {
          flashLcd(`CODE: ${slot}`, 280);
          timersRef.current.push(
            window.setTimeout(() => {
              dispense(slot);
            }, 250),
          );
        }
      } else {
        setCodeBuffer('');
        flashLcd('NO SUCH SHELF', 900);
      }
    },
    [dispense, flashLcd, keypadZoomed],
  );

  const pressKey = useCallback(
    (key: string) => {
      if (phase !== 'idle') return;
      const upper = key.toUpperCase();

      if (upper === 'CLR') {
        setCodeBuffer('');
        if (bufferTimerRef.current !== null) window.clearTimeout(bufferTimerRef.current);
        return;
      }
      if (upper === 'A1' || upper === 'C2') {
        triggerCode(upper);
        return;
      }
      if (upper === 'GO') {
        if (codeBuffer.length === 2) {
          triggerCode(codeBuffer);
        } else {
          flashLcd('ENTER A CODE', 900);
        }
        return;
      }
      if (upper === 'A' || upper === 'B' || upper === 'C') {
        setCodeBuffer(upper);
        scheduleBufferReset();
        return;
      }
      if (/^[0-9]$/.test(upper)) {
        if (codeBuffer.length === 1 && ['A', 'B', 'C'].includes(codeBuffer)) {
          const full = `${codeBuffer}${upper}`;
          triggerCode(full);
        } else {
          flashLcd('NO SUCH SHELF', 900);
        }
      }
    },
    [phase, codeBuffer, triggerCode, flashLcd, scheduleBufferReset],
  );

  const nudgeTarget = useCallback(
    (dx: number, dy: number, resize: boolean) => {
      const round1 = (n: number) => Math.round(n * 10) / 10;
      const clampPct = (n: number) => Math.max(0, Math.min(100, round1(n)));
      const nextCfg: VendingConfig = structuredClone(config);

      if (calTarget.kind === 'slots' && calTarget.id) {
        const b = nextCfg.slots[calTarget.id];
        if (resize) {
          b.width = clampPct(b.width + dx);
          b.maxHeight = clampPct(b.maxHeight + dy);
        } else {
          b.left = clampPct(b.left + dx);
          b.top = clampPct(b.top + dy);
        }
      } else if (calTarget.kind === 'tags' && calTarget.id) {
        const b = nextCfg.tags[calTarget.id];
        if (resize) {
          b.width = clampPct(b.width + dx);
        } else {
          b.left = clampPct(b.left + dx);
          b.top = clampPct(b.top + dy);
        }
      } else if (calTarget.kind === 'bays' && calTarget.id) {
        const b = nextCfg.bays[calTarget.id];
        if (resize) {
          b.width = clampPct(b.width + dx);
          b.height = clampPct(b.height + dy);
        } else {
          b.left = clampPct(b.left + dx);
          b.top = clampPct(b.top + dy);
        }
      } else if (
        calTarget.kind === 'lcd' ||
        calTarget.kind === 'keypad' ||
        calTarget.kind === 'chute' ||
        calTarget.kind === 'glass'
      ) {
        const b = nextCfg[calTarget.kind];
        if (resize) {
          b.width = clampPct(b.width + dx);
          b.height = clampPct(b.height + dy);
        } else {
          b.left = clampPct(b.left + dx);
          b.top = clampPct(b.top + dy);
        }
      }
      setConfig(nextCfg);
    },
    [config, calTarget, setConfig],
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isRange =
        target instanceof HTMLInputElement && target.type === 'range';
      const isEditable =
        target &&
        !isRange &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);
      if (isEditable || e.metaKey || e.ctrlKey) return;

      // Shift+D toggles calibration drawer in machine view (desktop)
      if (e.shiftKey && e.key.toLowerCase() === 'd' && view === 'machine' && isDesktop && phase === 'idle') {
        e.preventDefault();
        setCalibrationOpen((o) => !o);
        return;
      }

      if (e.key === 'Escape') {
        if (calibrationOpen) {
          e.preventDefault();
          setCalibrationOpen(false);
        } else if (keypadZoomed) {
          e.preventDefault();
          setKeypadZoomed(false);
        } else if (phase === 'inspect' || phase === 'zooming' || phase === 'dropping') {
          e.preventDefault();
          closeRoom();
        } else if (view === 'index') {
          e.preventDefault();
          setView('machine');
        }
        return;
      }

      if (phase === 'inspect') {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          next();
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          prev();
        }
        return;
      }

      if (view === 'machine' && phase === 'idle' && calibrationOpen) {
        const step = 0.2;
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          nudgeTarget(-step, 0, e.altKey);
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          nudgeTarget(step, 0, e.altKey);
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          nudgeTarget(0, -step, e.altKey);
        } else if (e.key === 'ArrowDown') {
          e.preventDefault();
          nudgeTarget(0, step, e.altKey);
        }
        return;
      }

      if (view === 'machine' && phase === 'idle' && !calibrationOpen && isDesktop) {
        const k = e.key.toLowerCase();
        if (['a', 'b', 'c', '1', '2'].includes(k)) {
          pressKey(k);
        } else if (e.key === 'Backspace') {
          e.preventDefault();
          pressKey('CLR');
        } else if (e.key === 'Enter') {
          e.preventDefault();
          pressKey('GO');
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [view, setView, isDesktop, phase, calibrationOpen, keypadZoomed, closeRoom, next, prev, pressKey, nudgeTarget]);

  return (
    <PortfolioContext.Provider
      value={{
        view,
        setView,
        phase,
        activeId,
        hoveredId,
        setHoveredId,
        keypadZoomed,
        setKeypadZoomed,
        codeBuffer,
        lcdFlash,
        hasDispensed,
        calibrationOpen,
        setCalibrationOpen,
        calTarget,
        setCalTarget,
        config,
        setConfig,
        resetConfig,
        isDesktop,
        dispense,
        openDirect,
        closeRoom,
        next,
        prev,
        pressKey,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) throw new Error('usePortfolio must be used within PortfolioProvider');
  return ctx;
}
