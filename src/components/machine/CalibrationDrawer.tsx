import { AnimatePresence, motion } from 'framer-motion';
import { Copy, RotateCcw, X } from 'lucide-react';
import { DEFAULT_CONFIG, type VendingConfig } from '../../config/vendingConfig';
import { ORDER, type SlotId } from '../../data/drops';
import { copyText } from '../../lib/files';
import { usePortfolio, type CalibrationTarget } from '../../state/PortfolioContext';
import { useToast } from '../ui/ToastProvider';

export function DebugOutlines() {
  const { config, calTarget } = usePortfolio();

  const isSelected = (kind: CalibrationTarget['kind'], id?: SlotId) =>
    calTarget.kind === kind && calTarget.id === id;

  const boxStyle = (selected: boolean) => ({
    border: `1px dashed ${selected ? '#EF4444' : 'rgba(255, 209, 0, 0.65)'}`,
  });

  const labelCls = (selected: boolean) =>
    `absolute -top-4 left-0 whitespace-nowrap rounded px-1 font-mono text-[9px] text-white ${
      selected ? 'bg-red-500' : 'bg-obsidian/85'
    }`;

  return (
    <div className="pointer-events-none absolute inset-0 z-30">
      {/* Glass, LCD, Keypad, Chute */}
      {(['glass', 'lcd', 'keypad', 'chute'] as const).map((k) => {
        const b = config[k];
        const sel = isSelected(k);
        return (
          <div
            key={k}
            className="absolute"
            style={{
              left: `${b.left}%`,
              top: `${b.top}%`,
              width: `${b.width}%`,
              height: `${b.height}%`,
              ...boxStyle(sel),
            }}
          >
            <span className={labelCls(sel)}>{k}</span>
          </div>
        );
      })}

      {/* Bays */}
      {ORDER.map((id) => {
        const b = config.bays[id];
        const sel = isSelected('bays', id);
        return (
          <div
            key={`dbg-bay-${id}`}
            className="absolute"
            style={{
              left: `${b.left}%`,
              top: `${b.top}%`,
              width: `${b.width}%`,
              height: `${b.height}%`,
              ...boxStyle(sel),
            }}
          >
            <span className={labelCls(sel)}>bay:{id}</span>
          </div>
        );
      })}

      {/* Tags */}
      {ORDER.map((id) => {
        const t = config.tags[id];
        const sel = isSelected('tags', id);
        return (
          <div
            key={`dbg-tag-${id}`}
            className="absolute -translate-x-1/2"
            style={{
              left: `${t.left}%`,
              top: `${t.top}%`,
              width: `${t.width}%`,
              height: '2.2%',
              ...boxStyle(sel),
            }}
          >
            <span className={labelCls(sel)}>tag:{id}</span>
          </div>
        );
      })}
    </div>
  );
}

export function CalibrationDrawer() {
  const {
    calibrationOpen,
    setCalibrationOpen,
    calTarget,
    setCalTarget,
    config,
    setConfig,
    resetConfig,
  } = usePortfolio();
  const { showToast } = useToast();

  const hasOverride = JSON.stringify(config) !== JSON.stringify(DEFAULT_CONFIG);

  const getFields = (): { key: string; label: string; value: number }[] => {
    if (calTarget.kind === 'slots' && calTarget.id) {
      const b = config.slots[calTarget.id];
      return [
        { key: 'left', label: 'CENTER X (%)', value: b.left },
        { key: 'top', label: 'CENTER Y (%)', value: b.top },
        { key: 'width', label: 'MAX WIDTH (%)', value: b.width },
        { key: 'maxHeight', label: 'MAX HEIGHT (%)', value: b.maxHeight },
      ];
    }
    if (calTarget.kind === 'tags' && calTarget.id) {
      const b = config.tags[calTarget.id];
      return [
        { key: 'left', label: 'CENTER X (%)', value: b.left },
        { key: 'top', label: 'TOP Y (%)', value: b.top },
        { key: 'width', label: 'WIDTH (%)', value: b.width },
      ];
    }
    if (calTarget.kind === 'bays' && calTarget.id) {
      const b = config.bays[calTarget.id];
      return [
        { key: 'left', label: 'LEFT (%)', value: b.left },
        { key: 'top', label: 'TOP (%)', value: b.top },
        { key: 'width', label: 'WIDTH (%)', value: b.width },
        { key: 'height', label: 'HEIGHT (%)', value: b.height },
      ];
    }
    const b = config[calTarget.kind as 'lcd' | 'keypad' | 'chute' | 'glass'];
    return [
      { key: 'left', label: 'LEFT (%)', value: b.left },
      { key: 'top', label: 'TOP (%)', value: b.top },
      { key: 'width', label: 'WIDTH (%)', value: b.width },
      { key: 'height', label: 'HEIGHT (%)', value: b.height },
    ];
  };

  const updateField = (field: string, val: number) => {
    const clamped = Math.max(0, Math.min(100, Math.round(val * 10) / 10));
    const next: VendingConfig = structuredClone(config);
    if (calTarget.kind === 'slots' && calTarget.id) {
      (next.slots[calTarget.id] as unknown as Record<string, number>)[field] = clamped;
    } else if (calTarget.kind === 'tags' && calTarget.id) {
      (next.tags[calTarget.id] as unknown as Record<string, number>)[field] = clamped;
    } else if (calTarget.kind === 'bays' && calTarget.id) {
      (next.bays[calTarget.id] as unknown as Record<string, number>)[field] = clamped;
    } else {
      (next[calTarget.kind as 'lcd' | 'keypad' | 'chute' | 'glass'] as unknown as Record<string, number>)[field] = clamped;
    }
    setConfig(next);
  };

  const targets: { label: string; t: CalibrationTarget }[] = [
    ...ORDER.map((id) => ({ label: `Slot ${id}`, t: { kind: 'slots' as const, id } })),
    ...ORDER.map((id) => ({ label: `Tag ${id}`, t: { kind: 'tags' as const, id } })),
    ...ORDER.map((id) => ({ label: `Bay ${id}`, t: { kind: 'bays' as const, id } })),
    { label: 'LCD Screen', t: { kind: 'lcd' } },
    { label: 'Keypad', t: { kind: 'keypad' } },
    { label: 'Chute', t: { kind: 'chute' } },
    { label: 'Glass Rect', t: { kind: 'glass' } },
  ];

  return (
    <AnimatePresence>
      {calibrationOpen && (
        <motion.aside
          initial={{ x: 360, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 360, opacity: 0 }}
          transition={{ duration: 0.22 }}
          aria-label="Calibration Dev Drawer"
          className="scroll-panel fixed inset-y-0 right-0 z-[90] flex w-[340px] flex-col overflow-y-auto border-l border-white/15 bg-obsidian/95 p-4 font-mono text-[11px] text-alabaster shadow-2xl backdrop-blur-md"
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div>
              <div className="text-[10px] tracking-[0.16em] text-yt">CALIBRATION MODE</div>
              <div className="mt-0.5 text-[11px] font-bold">SHIFT+D DEV DRAWER</div>
            </div>
            <button
              type="button"
              onClick={() => setCalibrationOpen(false)}
              aria-label="Close calibration drawer"
              className="cursor-pointer rounded border border-white/15 p-1 text-alabaster/70 hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          {hasOverride && (
            <div className="mt-3 rounded border border-yt/40 bg-yt/10 px-2.5 py-1.5 text-[10px] tracking-[0.08em] text-yt">
              LOCAL OVERRIDE ACTIVE
            </div>
          )}

          {/* Target selector */}
          <div className="mt-4">
            <div className="mb-2 text-[9.5px] tracking-[0.14em] text-alabaster/50">
              SELECT ELEMENT
            </div>
            <div className="grid grid-cols-3 gap-1">
              {targets.map(({ label, t }) => {
                const active = calTarget.kind === t.kind && calTarget.id === t.id;
                return (
                  <button
                    key={label}
                    type="button"
                    onClick={() => setCalTarget(t)}
                    className={`cursor-pointer rounded px-1.5 py-1 text-[9.5px] transition-colors ${
                      active
                        ? 'bg-enamel text-alabaster font-bold'
                        : 'bg-white/5 text-alabaster/75 hover:bg-white/10'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Numeric + slider controls */}
          <div className="mt-5 space-y-3 border-t border-white/10 pt-4">
            {getFields().map(({ key, label, value }) => (
              <div key={key}>
                <div className="mb-1 flex items-center justify-between text-[10px] text-alabaster/70">
                  <span>{label}</span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => updateField(key, value - 0.2)}
                      className="cursor-pointer rounded bg-white/10 px-1.5 py-0.5 hover:bg-white/20"
                    >
                      −
                    </button>
                    <input
                      type="number"
                      step={0.1}
                      value={value}
                      onChange={(e) => {
                        const n = parseFloat(e.target.value);
                        if (!Number.isNaN(n)) updateField(key, n);
                      }}
                      className="w-14 rounded border border-white/15 bg-black/40 px-1 py-0.5 text-center text-[10px] text-white focus:border-yt focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => updateField(key, value + 0.2)}
                      className="cursor-pointer rounded bg-white/10 px-1.5 py-0.5 hover:bg-white/20"
                    >
                      +
                    </button>
                  </div>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  step={0.1}
                  value={value}
                  onChange={(e) => updateField(key, parseFloat(e.target.value))}
                  className="w-full accent-[#FFD100]"
                />
              </div>
            ))}
          </div>

          <p className="mt-4 rounded bg-white/5 p-2.5 text-[9.5px] leading-relaxed text-alabaster/65">
            Arrows nudge selected element ±0.2% (left/top). Hold Alt + Arrows to adjust width/height ±0.2%.
          </p>

          <div className="mt-auto space-y-2 pt-5">
            <button
              type="button"
              onClick={async () => {
                await copyText(JSON.stringify(config, null, 2));
                showToast('CONFIG COPIED');
              }}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded bg-enamel py-2.5 text-[10.5px] font-bold tracking-[0.1em] text-alabaster transition-colors hover:bg-enamel-bright"
            >
              <Copy className="h-3.5 w-3.5" />
              COPY CONFIG JSON
            </button>
            <button
              type="button"
              onClick={() => {
                resetConfig();
                showToast('DEFAULTS RESTORED');
              }}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded border border-white/20 py-2 text-[10px] tracking-[0.1em] text-alabaster/80 transition-colors hover:border-white/40 hover:text-white"
            >
              <RotateCcw className="h-3 w-3" />
              RESET DEFAULTS
            </button>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
