import { motion } from 'framer-motion';
import { DROP_MS, GRAVITY_EASE } from '../../config/motion';
import { DROPS } from '../../data/drops';
import { usePortfolio } from '../../state/PortfolioContext';

/**
 * Renders two clipped drop clones so the falling artifact passes cleanly behind
 * the glass frame and reappears briefly inside the retrieval chute opening.
 */
export function DropGhost() {
  const { config, activeId } = usePortfolio();
  const drop = DROPS[activeId];
  const slot = config.slots[activeId];
  const glass = config.glass;
  const chute = config.chute;

  // Convert slot position from stage % to glass-relative %
  const slotLeftInGlass = ((slot.left - slot.width / 2 - glass.left) / glass.width) * 100;
  const slotTopInGlass = ((slot.top - slot.maxHeight / 2 - glass.top) / glass.height) * 100;
  const slotWInGlass = (slot.width / glass.width) * 100;
  const slotHInGlass = (slot.maxHeight / glass.height) * 100;

  // Chute clone position
  const chuteLeftPct = ((slot.left - slot.width / 2 - chute.left) / chute.width) * 100;
  const chuteWInChute = (slot.width / chute.width) * 100;

  return (
    <>
      {/* Clone A — clipped strictly inside the glass window */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute overflow-hidden"
        style={{
          left: `${glass.left}%`,
          top: `${glass.top}%`,
          width: `${glass.width}%`,
          height: `${glass.height}%`,
        }}
      >
        <motion.img
          src={drop.cutout}
          alt=""
          draggable={false}
          className="absolute object-contain"
          style={{
            left: `${slotLeftInGlass}%`,
            top: `${slotTopInGlass}%`,
            width: `${slotWInGlass}%`,
            height: `${slotHInGlass}%`,
            filter: 'drop-shadow(0 12px 18px rgba(0,0,0,0.75))',
          }}
          initial={{ y: 0, scale: 1, rotate: 0 }}
          animate={{
            y: ['0%', '3%', '420%'],
            scale: [1, 1.12, 1.04],
            rotate: [0, -6, -14],
          }}
          transition={{
            duration: DROP_MS / 1000,
            times: [0, 0.18, 1],
            ease: GRAVITY_EASE,
          }}
        />
      </div>

      {/* Clone B — clipped strictly inside the bottom retrieval chute */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute overflow-hidden"
        style={{
          left: `${chute.left}%`,
          top: `${chute.top}%`,
          width: `${chute.width}%`,
          height: `${chute.height}%`,
        }}
      >
        <motion.img
          src={drop.cutout}
          alt=""
          draggable={false}
          className="absolute object-contain"
          style={{
            left: `${chuteLeftPct}%`,
            top: '-30%',
            width: `${chuteWInChute}%`,
            height: '120%',
          }}
          initial={{ y: '-40%', opacity: 0, rotate: -10 }}
          animate={{ y: ['-40%', '30%'], opacity: [0, 0.9, 0], rotate: [-10, -18] }}
          transition={{ duration: 0.24, delay: 0.3, ease: GRAVITY_EASE }}
        />
      </div>
    </>
  );
}
