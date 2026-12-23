import type { SlotId } from '../data/drops';
import { assetUrl } from '../lib/files';

/**
 * Anchor semantics (% of the 16:9 stage container):
 * - `slots[id]`: left/top are the OBJECT CENTER (bottom-anchored inside maxHeight box);
 *   width = max width (% stage W), maxHeight = max height (% stage H).
 * - `tags[id]`: left is CENTER-X %, top is TOP EDGE %, width is tag width %.
 * - `bays[id]`: top-left rect {left, top, width, height} for hit areas & overhead LED glow.
 * - `lcd`, `keypad`, `chute`, `glass`: top-left rects {left, top, width, height}.
 */
export interface SlotBox {
  left: number;
  top: number;
  width: number;
  maxHeight: number;
}

export interface TagBox {
  left: number;
  top: number;
  width: number;
}

export interface RectBox {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface VendingConfig {
  slots: Record<SlotId, SlotBox>;
  tags: Record<SlotId, TagBox>;
  bays: Record<SlotId, RectBox>;
  lcd: RectBox;
  keypad: RectBox;
  chute: RectBox;
  glass: RectBox;
}

export const STAGE_BG = assetUrl('/assets/vending/vending-stage-clean.png');
export const STAGE_BG_FALLBACK = assetUrl('/assets/vending/vending-stage-bg.png');
export const CALIBRATION_STORAGE_KEY = 'rudra-vending-calibration-v1';

export const DEFAULT_CONFIG: VendingConfig = {
  slots: {
    A1: { left: 41.0, top: 26.2, width: 7.4, maxHeight: 12.5 },
    A2: { left: 51.9, top: 25.8, width: 6.4, maxHeight: 12.5 },
    B1: { left: 41.0, top: 43.4, width: 6.8, maxHeight: 13.5 },
    B2: { left: 51.9, top: 43.4, width: 7.6, maxHeight: 13.5 },
    C1: { left: 41.0, top: 60.4, width: 6.6, maxHeight: 14.5 },
    C2: { left: 51.9, top: 60.6, width: 6.8, maxHeight: 14.5 },
  },
  tags: {
    A1: { left: 41.0, top: 32.0, width: 9.6 },
    A2: { left: 51.9, top: 32.0, width: 9.6 },
    B1: { left: 41.0, top: 49.5, width: 9.6 },
    B2: { left: 51.9, top: 49.5, width: 9.6 },
    C1: { left: 41.0, top: 67.8, width: 9.6 },
    C2: { left: 51.9, top: 67.8, width: 9.6 },
  },
  bays: {
    A1: { left: 35.8, top: 17.6, width: 10.4, height: 14.8 },
    A2: { left: 46.8, top: 17.6, width: 10.3, height: 14.8 },
    B1: { left: 35.8, top: 33.8, width: 10.4, height: 15.9 },
    B2: { left: 46.8, top: 33.8, width: 10.3, height: 15.9 },
    C1: { left: 35.8, top: 51.2, width: 10.4, height: 17.4 },
    C2: { left: 46.8, top: 51.2, width: 10.3, height: 17.4 },
  },
  lcd: { left: 60.9, top: 17.3, width: 4.9, height: 13.4 },
  keypad: { left: 61.3, top: 40.5, width: 4.2, height: 7.0 },
  chute: { left: 34.5, top: 74.0, width: 23.0, height: 9.5 },
  glass: { left: 34.6, top: 14.8, width: 22.8, height: 55.2 },
};
