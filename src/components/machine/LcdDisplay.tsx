import { useEffect, useState } from 'react';
import { DROPS } from '../../data/drops';
import { usePortfolio } from '../../state/PortfolioContext';

const IDLE_LINES = ['RUDRA KAWLI', 'BRAND · DESIGN · WEB', 'SELECT A1–C2'];

export function LcdDisplay() {
  const { config, hoveredId, activeId, phase, codeBuffer, lcdFlash, isDesktop } = usePortfolio();
  const [idleIdx, setIdleIdx] = useState(0);
  const [hoverIdx, setHoverIdx] = useState(0);
  const [flashOn, setFlashOn] = useState(false);

  const isDispensing = phase === 'dropping' || phase === 'zooming';

  // Idle message cycle (1800ms)
  useEffect(() => {
    const id = window.setInterval(() => {
      setIdleIdx((i) => (i + 1) % IDLE_LINES.length);
    }, 1800);
    return () => window.clearInterval(id);
  }, []);

  // Hover message cycle (1100ms)
  useEffect(() => {
    setHoverIdx(0);
    if (!hoveredId) return;
    const id = window.setInterval(() => {
      setHoverIdx((i) => (i + 1) % 3);
    }, 1100);
    return () => window.clearInterval(id);
  }, [hoveredId]);

  // Dispensing flash (120ms)
  useEffect(() => {
    if (!isDispensing) {
      setFlashOn(false);
      return;
    }
    const id = window.setInterval(() => {
      setFlashOn((f) => !f);
    }, 120);
    return () => window.clearInterval(id);
  }, [isDispensing]);

  let mainLine = IDLE_LINES[idleIdx];
  let subLine = 'MUMBAI · IST';

  if (isDispensing) {
    mainLine = `DISPENSING ${activeId}...`;
    subLine = DROPS[activeId].tagLabel;
  } else if (lcdFlash) {
    mainLine = lcdFlash;
    subLine = 'A1–C2';
  } else if (codeBuffer) {
    mainLine = `CODE: ${codeBuffer}${codeBuffer.length === 1 ? '_' : ''}`;
    subLine = 'TYPE 1 OR 2';
  } else if (hoveredId) {
    mainLine = DROPS[hoveredId].lcdLines[hoverIdx];
    subLine = hoverIdx === 2 ? 'READY' : 'IN STOCK';
  }

  const lcd = config.lcd;

  return (
    <div
      aria-live="polite"
      className="pointer-events-none absolute overflow-hidden rounded-[calc(var(--su)*0.22)] border border-white/10 font-mono"
      style={{
        left: `${lcd.left + 0.25}%`,
        top: `${lcd.top + 0.35}%`,
        width: `${lcd.width - 0.5}%`,
        height: `${lcd.height - 0.7}%`,
        backgroundColor: isDispensing && flashOn ? '#890205' : '#08090a',
        boxShadow: 'inset 0 2px 10px rgba(0,0,0,0.85)',
        transition: 'background-color 80ms linear',
      }}
    >
      <div className="lcd-scan absolute inset-0 opacity-75" />
      <div className={`relative flex h-full flex-col justify-between ${isDesktop ? 'p-[calc(var(--su)*0.32)]' : 'p-[2.5px]'}`}>
        {/* Micro status header */}
        <div
          className="flex items-center justify-between text-[#C8BEA8]/75"
          style={{ fontSize: isDesktop ? 'clamp(7px, calc(var(--su) * 0.3), 9px)' : '4.2px' }}
        >
          <span className="truncate">NOW SERVING</span>
          <span className="ml-0.5 inline-block h-[4px] w-[4px] shrink-0 animate-pulse rounded-full bg-[#FFD100]" />
        </div>

        {/* Main readout (no CSS uppercase to preserve fumbl./xenie) */}
        <div
          className="my-auto break-words text-center font-bold leading-[1.2] tracking-[0.04em]"
          style={{
            fontSize: isDesktop ? 'clamp(8px, calc(var(--su) * 0.48), 11.5px)' : 'clamp(5.8px, calc(var(--su) * 0.58), 7.5px)',
            color: isDispensing
              ? flashOn
                ? '#F6F3E6'
                : '#FFD100'
              : lcdFlash === 'NO SUCH SHELF'
                ? '#FF6B6B'
                : '#F3E9D2',
            textShadow: isDispensing
              ? '0 0 6px rgba(255, 209, 0, 0.75)'
              : '0 0 4px rgba(255, 190, 120, 0.55)',
          }}
        >
          {mainLine}
        </div>

        {/* Bottom micro line */}
        <div
          className="truncate text-center tracking-[0.08em] text-[#C8BEA8]/70"
          style={{ fontSize: isDesktop ? 'clamp(7px, calc(var(--su) * 0.28), 8.5px)' : '4.2px' }}
        >
          {subLine}
        </div>
      </div>
    </div>
  );
}
