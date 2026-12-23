import { useEffect, useState, type CSSProperties } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { STAGE_BG, STAGE_BG_FALLBACK } from '../../config/vendingConfig';
import { EASE, ZOOM_MS, ZOOM_ORIGIN, ZOOM_SCALE } from '../../config/motion';
import { DROPS, ORDER, type SlotId } from '../../data/drops';
import { useStageSize } from '../../hooks/useStageSize';
import { usePortfolio } from '../../state/PortfolioContext';
import { SlotObject } from './SlotObject';
import { ShelfTag } from './ShelfTag';
import { LcdDisplay } from './LcdDisplay';
import { Keypad } from './Keypad';
import { DropGhost } from './DropGhost';
import { DebugOutlines } from './CalibrationDrawer';

export function VendingStage() {
  const {
    phase,
    hoveredId,
    setHoveredId,
    dispense,
    config,
    calibrationOpen,
    isDesktop,
    keypadZoomed,
    setKeypadZoomed,
  } = usePortfolio();
  const rect = useStageSize();
  const [bgSrc, setBgSrc] = useState(STAGE_BG);

  // Preload stage bg and all 6 cutouts on mount
  useEffect(() => {
    const urls = [STAGE_BG, ...ORDER.map((id) => DROPS[id].cutout)];
    for (const u of urls) {
      const img = new Image();
      img.src = u;
    }
  }, []);

  // Mouse parallax tracking
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 60, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 60, damping: 20 });

  const rotateY = useTransform(smoothX, [-1, 1], [-2.0, 2.0]);
  const rotateX = useTransform(smoothY, [-1, 1], [1.4, -1.4]);
  const glassX = useTransform(smoothX, [-1, 1], [3, -3]);
  const glassY = useTransform(smoothY, [-1, 1], [3, -3]);

  useEffect(() => {
    if (!isDesktop || phase !== 'idle') {
      mouseX.set(0);
      mouseY.set(0);
      return;
    }
    const onMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      mouseX.set(nx);
      mouseY.set(ny);
    };
    const onLeave = () => {
      mouseX.set(0);
      mouseY.set(0);
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [isDesktop, phase, mouseX, mouseY]);

  const isZoomed = phase === 'zooming' || phase === 'inspect';
  const isDropping = phase === 'dropping' || phase === 'zooming';
  const isKeypadFocused = !isDesktop && keypadZoomed && phase === 'idle';

  let targetX = 0;
  let targetY = 0;
  let targetScale = isZoomed ? ZOOM_SCALE : 1;

  if (isKeypadFocused) {
    const s = Math.min(2.85, (rect.viewportW * 0.72) / (rect.width * 0.11));
    const ox = 0.46 * rect.width;
    const oy = 0.78 * rect.height;
    const px = 0.634 * rect.width;
    const py = 0.345 * rect.height;
    targetScale = s;
    targetX = rect.viewportW / 2 - rect.left - ox - s * (px - ox);
    targetY = rect.viewportH * 0.48 - rect.top - oy - s * (py - oy);
  }

  const stageStyle = {
    width: `${rect.width}px`,
    height: `${rect.height}px`,
    left: `${rect.left}px`,
    top: `${rect.top}px`,
    transformOrigin: ZOOM_ORIGIN,
    ['--su' as string]: `${rect.width / 100}px`,
  } as CSSProperties;

  const maskStyle: CSSProperties | undefined =
    rect.featherAxis === 'x'
      ? {
          WebkitMaskImage:
            'linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)',
          maskImage:
            'linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)',
        }
      : rect.featherAxis === 'y'
        ? {
            WebkitMaskImage:
              'linear-gradient(to bottom, transparent 0%, black 7%, black 93%, transparent 100%)',
            maskImage:
              'linear-gradient(to bottom, transparent 0%, black 7%, black 93%, transparent 100%)',
          }
        : undefined;

  return (
    <div
      className="fixed inset-0 overflow-hidden bg-wall"
      style={{ perspective: '1500px' }}
    >
      {/* Click-outside dismiss backdrop behind zoomed stage */}
      {isKeypadFocused && (
        <button
          type="button"
          aria-label="Close keypad zoom"
          onClick={() => setKeypadZoomed(false)}
          className="fixed inset-0 z-0 cursor-default bg-transparent focus:outline-none"
        />
      )}

      {/* Zoom wrapper (px positioned, never mixes x:-50% with scale) */}
      <motion.div
        className="absolute"
        style={stageStyle}
        initial={false}
        animate={{
          x: targetX,
          y: targetY,
          scale: targetScale,
          filter: isZoomed ? 'blur(10px)' : 'blur(0px)',
        }}
        transition={{ duration: ZOOM_MS / 1000, ease: EASE }}
      >
        {/* 3D tilt layer */}
        <motion.div
          className="relative h-full w-full"
          style={{
            rotateX,
            rotateY,
            transformStyle: 'preserve-3d',
          }}
        >
          {/* Base studio vending machine render */}
          <img
            src={bgSrc}
            onError={() => {
              if (bgSrc !== STAGE_BG_FALLBACK) setBgSrc(STAGE_BG_FALLBACK);
            }}
            alt="A vending machine holding six of Rudra's projects"
            draggable={false}
            style={maskStyle}
            className="pointer-events-none block h-full w-full select-none object-cover"
          />

          {/* Overhead warm LED bay glow layers */}
          {ORDER.map((id: SlotId) => {
            const bay = config.bays[id];
            const isHovered = hoveredId === id;
            return (
              <div
                key={`glow-${id}`}
                aria-hidden="true"
                className="pointer-events-none absolute transition-opacity duration-200"
                style={{
                  left: `${bay.left}%`,
                  top: `${bay.top}%`,
                  width: `${bay.width}%`,
                  height: `${bay.height}%`,
                  mixBlendMode: 'screen',
                  opacity: isHovered ? 0.48 : 0.14,
                  background:
                    'radial-gradient(ellipse 90% 70% at 50% 8%, rgba(255, 230, 191, 0.95) 0%, rgba(255, 230, 191, 0.25) 45%, transparent 78%)',
                }}
              />
            );
          })}

          {/* 6 cutout 3D slot objects */}
          {ORDER.map((id: SlotId) => (
            <SlotObject
              key={`slot-${id}`}
              id={id}
              smoothX={smoothX}
              smoothY={smoothY}
            />
          ))}

          {/* Invisible bay hit areas (between objects and tags so whole bay is clickable) */}
          {ORDER.map((id: SlotId) => {
            const bay = config.bays[id];
            const drop = DROPS[id];
            return (
              <button
                key={`hit-${id}`}
                type="button"
                aria-label={`Dispense ${id} ${drop.title}`}
                onMouseEnter={() => isDesktop && phase === 'idle' && setHoveredId(id)}
                onMouseLeave={() => isDesktop && setHoveredId(null)}
                onFocus={() => isDesktop && phase === 'idle' && setHoveredId(id)}
                onBlur={() => isDesktop && setHoveredId(null)}
                onClick={() => dispense(id)}
                disabled={phase !== 'idle'}
                className="absolute cursor-pointer bg-transparent focus:outline-none disabled:cursor-default"
                style={{
                  left: `${bay.left}%`,
                  top: `${bay.top}%`,
                  width: `${bay.width}%`,
                  height: `${bay.height}%`,
                }}
              />
            );
          })}

          {/* 6 permanently visible shelf tag rails */}
          {ORDER.map((id: SlotId) => (
            <ShelfTag key={`tag-${id}`} id={id} />
          ))}

          {/* Diagonal glass reflection sheen strictly bounded to the cabinet glass */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute overflow-hidden"
            style={{
              left: `${config.glass.left}%`,
              top: `${config.glass.top}%`,
              width: `${config.glass.width}%`,
              height: `${config.glass.height}%`,
              borderTop: '1px solid rgba(255, 255, 255, 0.14)',
            }}
          >
            <motion.div
              className="absolute -inset-6"
              style={{
                x: glassX,
                y: glassY,
                background:
                  'linear-gradient(115deg, transparent 26%, rgba(255,255,255,0.075) 36%, rgba(255,255,255,0.015) 44%, transparent 51%, transparent 66%, rgba(255,255,255,0.035) 70%, transparent 74%)',
              }}
            />
          </motion.div>

          {/* Animated coil nudge + gravity drop clone */}
          {isDropping && <DropGhost />}

          {/* Live monochrome OLED display */}
          <LcdDisplay />

          {/* Invisible click-outside dismiss layer below Keypad while zoomed */}
          {isKeypadFocused && (
            <button
              type="button"
              aria-label="Close keypad zoom"
              onClick={() => setKeypadZoomed(false)}
              className="absolute inset-0 z-10 cursor-default bg-transparent focus:outline-none"
            />
          )}

          {/* Interactive 3x3 physical keypad */}
          <Keypad />

          {/* Bottom retrieval chute indicator LED */}
          <ChuteLed />

          {/* Calibration debug outlines (Shift+D) */}
          {calibrationOpen && <DebugOutlines />}
        </motion.div>
      </motion.div>

      {/* Unobtrusive Back pill while zoomed into mobile keypad */}
      <AnimatePresence>
        {isKeypadFocused && (
          <motion.button
            key="keypad-back"
            type="button"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: EASE }}
            onClick={() => setKeypadZoomed(false)}
            className="fixed left-4 top-[max(0.9rem,env(safe-area-inset-top))] z-30 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-obsidian/15 bg-alabaster/90 px-3 py-1.5 font-sans text-[12.5px] font-medium text-obsidian shadow-sm backdrop-blur-sm"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back</span>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

function ChuteLed() {
  const { phase, config } = usePortfolio();
  const isPulsing = phase === 'dropping' || phase === 'zooming';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute"
      style={{
        left: `${config.chute.left}%`,
        top: `${config.chute.top}%`,
        width: `${config.chute.width}%`,
        height: `${config.chute.height}%`,
      }}
    >
      <motion.div
        className="absolute left-1/2 top-[10%] h-[3px] w-[18%] -translate-x-1/2 rounded-full"
        animate={{
          backgroundColor: isPulsing ? '#D91418' : 'rgba(137, 2, 5, 0.45)',
          boxShadow: isPulsing
            ? '0 0 18px 4px rgba(168, 6, 10, 0.85), 0 0 40px 8px rgba(137, 2, 5, 0.45)'
            : '0 0 6px 0px rgba(137, 2, 5, 0.25)',
          opacity: isPulsing ? [0.4, 1, 0.85, 1] : 0.65,
        }}
        transition={
          isPulsing
            ? { duration: 0.45, delay: 0.28, ease: 'easeOut' }
            : { duration: 0.3 }
        }
      />
    </div>
  );
}
