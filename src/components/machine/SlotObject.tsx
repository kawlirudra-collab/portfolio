import { useState } from 'react';
import { motion, useTransform, type MotionValue } from 'framer-motion';
import { DROPS, type SlotId } from '../../data/drops';
import { usePortfolio } from '../../state/PortfolioContext';

interface SlotObjectProps {
  id: SlotId;
  smoothX: MotionValue<number>;
  smoothY: MotionValue<number>;
}

export function SlotObject({ id, smoothX, smoothY }: SlotObjectProps) {
  const { config, hoveredId, activeId, phase, calibrationOpen, calTarget } = usePortfolio();
  const drop = DROPS[id];
  const box = config.slots[id];
  const [aspect, setAspect] = useState(1);

  const pxX = useTransform(smoothX, [-1, 1], [-5, 5]);
  const pxY = useTransform(smoothY, [-1, 1], [-5, 5]);

  // Keep tall cutouts (like the yellow tag) strictly inside bay height while bottom-anchored
  const renderW = Math.min(box.width, box.maxHeight * (9 / 16) * aspect);
  const bottomPct = 100 - (box.top + box.maxHeight / 2);

  const isHovered = hoveredId === id && phase === 'idle';
  const isHiddenForDrop = activeId === id && phase !== 'idle';
  const isCalSelected = calibrationOpen && calTarget.kind === 'slots' && calTarget.id === id;
  const bracketColor = id === 'C2' ? '#890205' : '#F6F3E6';

  return (
    <div
      className="pointer-events-none absolute"
      style={{
        left: `${box.left}%`,
        bottom: `${bottomPct}%`,
        width: `${renderW}%`,
        aspectRatio: `${aspect}`,
        transform: 'translateX(-50%)',
        opacity: isHiddenForDrop ? 0 : 1,
      }}
    >
      <motion.div
        className="h-full w-full"
        style={{ x: pxX, y: pxY }}
      >
        <motion.div
          className="relative h-full w-full"
          animate={{
            scale: isHovered ? 1.09 : 1,
            y: isHovered ? -4 : 0,
          }}
          transition={{ type: 'spring', stiffness: 360, damping: 26 }}
        >
          <img
            src={drop.cutout}
            alt={drop.title}
            draggable={false}
            onLoad={(e) => {
              const img = e.currentTarget;
              if (img.naturalHeight > 0) {
                setAspect(img.naturalWidth / img.naturalHeight);
              }
            }}
            className="block h-full w-full select-none object-contain"
            style={{
              filter: 'drop-shadow(0 10px 14px rgba(0,0,0,0.65))',
            }}
          />

          {/* Targeting corner brackets snapping in on hover */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-1.5"
            initial={false}
            animate={{
              opacity: isHovered ? 1 : 0,
              scale: isHovered ? 1 : 1.15,
            }}
            transition={{ type: 'spring', stiffness: 420, damping: 28 }}
          >
            <span
              className="absolute left-0 top-0 h-2.5 w-2.5"
              style={{
                borderTop: `1.5px solid ${bracketColor}`,
                borderLeft: `1.5px solid ${bracketColor}`,
              }}
            />
            <span
              className="absolute right-0 top-0 h-2.5 w-2.5"
              style={{
                borderTop: `1.5px solid ${bracketColor}`,
                borderRight: `1.5px solid ${bracketColor}`,
              }}
            />
            <span
              className="absolute bottom-0 left-0 h-2.5 w-2.5"
              style={{
                borderBottom: `1.5px solid ${bracketColor}`,
                borderLeft: `1.5px solid ${bracketColor}`,
              }}
            />
            <span
              className="absolute bottom-0 right-0 h-2.5 w-2.5"
              style={{
                borderBottom: `1.5px solid ${bracketColor}`,
                borderRight: `1.5px solid ${bracketColor}`,
              }}
            />
          </motion.div>

          {calibrationOpen && (
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                border: `1px dashed ${isCalSelected ? '#EF4444' : 'rgba(255,209,0,0.75)'}`,
              }}
            >
              <span
                className="absolute -top-4 left-0 whitespace-nowrap rounded px-1 font-mono text-[9px] text-white"
                style={{ backgroundColor: isCalSelected ? '#EF4444' : 'rgba(20,21,23,0.85)' }}
              >
                slot:{id}
              </span>
            </div>
          )}
        </motion.div>
      </motion.div>
    </div>
  );
}
