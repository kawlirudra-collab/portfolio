import { useState } from 'react';
import { usePortfolio } from '../../state/PortfolioContext';

const KEYS = [
  { key: 'A', label: 'A', aria: 'Keypad A' },
  { key: 'B', label: 'B', aria: 'Keypad B' },
  { key: 'C', label: 'C', aria: 'Keypad C' },
  { key: '1', label: '1', aria: 'Keypad 1' },
  { key: '2', label: '2', aria: 'Keypad 2' },
  { key: 'CLR', label: 'CLR', aria: 'Clear code' },
  { key: 'A1', label: 'A1', aria: 'Quick dispense A1' },
  { key: 'C2', label: 'C2', aria: 'Quick dispense C2 Hire Rudra' },
  { key: 'GO', label: 'GO', aria: 'Dispense entered code' },
];

export function Keypad() {
  const { config, pressKey, phase, isDesktop, keypadZoomed, setKeypadZoomed } = usePortfolio();
  const [padHover, setPadHover] = useState(false);
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);

  const kp = config.keypad;
  const showMobileLegends = !isDesktop && keypadZoomed;

  return (
    <div
      className={`absolute grid grid-cols-3 grid-rows-3 gap-[2px] ${showMobileLegends ? 'z-20' : ''}`}
      onMouseEnter={() => isDesktop && setPadHover(true)}
      onMouseLeave={() => {
        setPadHover(false);
        setHoveredKey(null);
      }}
      style={{
        left: `${kp.left}%`,
        top: `${kp.top}%`,
        width: `${kp.width}%`,
        height: `${kp.height}%`,
      }}
    >
      {!isDesktop && !keypadZoomed ? (
        <button
          type="button"
          aria-label="Zoom into keypad"
          disabled={phase !== 'idle'}
          onClick={() => setKeypadZoomed(true)}
          className="absolute -inset-2 cursor-pointer bg-transparent focus:outline-none disabled:cursor-default"
        />
      ) : (
        KEYS.map((item) => {
          const isPressed = activeKey === item.key;
          const isKeyHover = hoveredKey === item.key;
          const showLegend = showMobileLegends || padHover || isKeyHover || isPressed;
          return (
            <button
              key={item.key}
              type="button"
              aria-label={item.aria}
              disabled={phase !== 'idle'}
              onMouseEnter={() => isDesktop && setHoveredKey(item.key)}
              onMouseLeave={() => isDesktop && setHoveredKey(null)}
              onClick={() => {
                setActiveKey(item.key);
                pressKey(item.key);
                window.setTimeout(() => setActiveKey(null), 160);
              }}
              className="relative flex cursor-pointer items-center justify-center rounded-[2px] font-mono font-bold transition-all duration-100 focus:outline-none disabled:cursor-default"
              style={{
                fontSize: showMobileLegends
                  ? 'clamp(6px, calc(var(--su) * 0.34), 9px)'
                  : 'clamp(7px, calc(var(--su) * 0.36), 10px)',
                transform: isPressed ? 'scale(0.92)' : 'scale(1)',
                backgroundColor: isPressed
                  ? 'rgba(137, 2, 5, 0.72)'
                  : isKeyHover
                    ? 'rgba(0, 0, 0, 0.55)'
                    : showMobileLegends
                      ? 'rgba(0, 0, 0, 0.38)'
                      : padHover
                        ? 'rgba(0, 0, 0, 0.25)'
                        : 'transparent',
                border: isKeyHover
                  ? '1px solid rgba(246, 243, 230, 0.9)'
                  : showMobileLegends || padHover
                    ? '1px solid rgba(246, 243, 230, 0.28)'
                    : '1px solid transparent',
                color:
                  isKeyHover || isPressed
                    ? '#F6F3E6'
                    : showMobileLegends
                      ? 'rgba(246,243,230,0.82)'
                      : showLegend
                        ? 'rgba(246,243,230,0.68)'
                        : 'transparent',
              }}
            >
              {item.label}
            </button>
          );
        })
      )}
    </div>
  );
}
