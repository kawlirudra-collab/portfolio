import { useEffect, useState } from 'react';

export interface StageRect {
  width: number;
  height: number;
  left: number;
  top: number;
  isFeathering: boolean;
  featherAxis: 'none' | 'x' | 'y';
  viewportW: number;
  viewportH: number;
}

function computeStageRect(W: number, H: number): StageRect {
  if (W < 900) {
    const topBarH = 124;
    const bottomBarH = 44;
    const availH = Math.max(280, H - topBarH - bottomBarH);
    const byWidth = (W * 0.95) / 0.365;
    const byHeight = (availH / 0.84) * (16 / 9);
    const stageW = Math.min(byWidth, byHeight);
    const stageH = (stageW * 9) / 16;
    const left = (W - stageW) / 2;
    const top = topBarH + availH / 2 - stageH * 0.5035;
    return {
      width: stageW,
      height: stageH,
      left,
      top,
      isFeathering: true,
      featherAxis: 'y',
      viewportW: W,
      viewportH: H,
    };
  }

  const coverW = Math.max(W, (H * 16) / 9);
  const fitW = Math.min((W * 0.98) / 0.4, ((H * 0.98) / 0.86) * (16 / 9));
  const stageW = Math.min(coverW, fitW);
  const stageH = (stageW * 9) / 16;
  const left = (W - stageW) / 2;
  const top = (H - stageH) / 2;
  const isFeathering = stageW < coverW - 2;
  return {
    width: stageW,
    height: stageH,
    left,
    top,
    isFeathering,
    featherAxis: isFeathering ? 'x' : 'none',
    viewportW: W,
    viewportH: H,
  };
}

export function useStageSize(): StageRect {
  const [rect, setRect] = useState<StageRect>(() => {
    if (typeof window === 'undefined') {
      return {
        width: 1280,
        height: 720,
        left: 0,
        top: 0,
        isFeathering: false,
        featherAxis: 'none',
        viewportW: 1280,
        viewportH: 720,
      };
    }
    return computeStageRect(window.innerWidth, window.innerHeight);
  });

  useEffect(() => {
    const update = () => {
      setRect(computeStageRect(window.innerWidth, window.innerHeight));
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  return rect;
}
