/** GYMFRESH storefront theme by VB CREATIVE / Васил Бенков (Vasil Benkov). All rights reserved. */
'use client';

import React, { useEffect, useRef } from 'react';

interface ParallaxLayerConfig {
  src: string;
  heightRatio: number;
  speedPxPerSec: number;
  alpha: number;
  cropLeftPx: number;
  cropRightPx: number;
  mirrorAlternate: boolean;
}

/**
 * Background layers drawn back-to-front behind the walking crowd.
 * Add more layers (e.g., clouds, trees) here — order in array = render depth.
 */
const PARALLAX_LAYERS: readonly ParallaxLayerConfig[] = [
  {
    src: '/assets/footer-crowd/buildings.webp',
    heightRatio: 0.94,
    speedPxPerSec: 14,
    alpha: 0.85,
    cropLeftPx: 22,
    cropRightPx: 22,
    mirrorAlternate: true,
  },
  {
    src: '/assets/footer-crowd/grass.webp',
    heightRatio: 0.44,
    speedPxPerSec: 28,
    alpha: 0.96,
    cropLeftPx: 34,
    cropRightPx: 20,
    mirrorAlternate: true,
  },
];

const CROWD_SPRITE_CONFIG = {
  src: '/assets/footer-crowd/crowd-sheet.webp',
  fallbackCols: 16,
  fallbackRows: 7,
} as const;

interface LoadedParallaxLayer {
  config: ParallaxLayerConfig;
  img: HTMLImageElement;
  loaded: boolean;
  offset: number;
}

interface SpriteRect {
  sx: number;
  sy: number;
  sw: number;
  sh: number;
}

interface ActivePeep {
  spriteIndex: number;
  x: number;
  startX: number;
  endX: number;
  drawW: number;
  drawH: number;
  anchorBottomY: number;
  direction: 1 | -1;
  elapsed: number;
  duration: number;
  bobFrequency: number;
  bobAmplitude: number;
}

const randomRange = (min: number, max: number) => min + Math.random() * (max - min);

function findSpans(flags: Uint8Array, minLen: number, minGap: number): Array<[number, number]> {
  const n = flags.length;
  const bridged = new Uint8Array(flags);
  let i = 0;
  while (i < n) {
    if (!bridged[i]) {
      let j = i;
      while (j < n && !bridged[j]) j++;
      if (i > 0 && j < n && j - i < minGap) {
        bridged.fill(1, i, j);
      }
      i = j;
    } else {
      i++;
    }
  }

  const out: Array<[number, number]> = [];
  let inSpan = false;
  let start = 0;
  for (let idx = 0; idx < n; idx++) {
    if (bridged[idx] && !inSpan) {
      inSpan = true;
      start = idx;
    } else if (!bridged[idx] && inSpan) {
      inSpan = false;
      if (idx - start >= minLen) {
        out.push([start, idx]);
      }
    }
  }
  if (inSpan && n - start >= minLen) {
    out.push([start, n]);
  }
  return out;
}

function extractSpritesFromSheet(
  img: HTMLImageElement,
  fallbackCols: number,
  fallbackRows: number
): SpriteRect[] {
  const w = img.naturalWidth;
  const h = img.naturalHeight;

  try {
    const offscreen = document.createElement('canvas');
    offscreen.width = w;
    offscreen.height = h;
    const octx = offscreen.getContext('2d', { willReadFrequently: true });
    if (!octx) throw new Error('No 2D context');

    octx.drawImage(img, 0, 0);
    const data = octx.getImageData(0, 0, w, h).data;

    const rowHas = new Uint8Array(h);
    for (let y = 0; y < h; y++) {
      const rowStart = y * w * 4;
      for (let x = 0; x < w; x++) {
        if (data[rowStart + x * 4 + 3] > 20) {
          rowHas[y] = 1;
          break;
        }
      }
    }

    const rowSpans = findSpans(rowHas, 40, 4);
    const sprites: SpriteRect[] = [];

    for (const [y0, y1] of rowSpans) {
      const colHas = new Uint8Array(w);
      for (let x = 0; x < w; x++) {
        for (let y = y0; y < y1; y++) {
          if (data[(y * w + x) * 4 + 3] > 20) {
            colHas[x] = 1;
            break;
          }
        }
      }

      const colSpans = findSpans(colHas, 24, 6);
      for (const [x0, x1] of colSpans) {
        let topY = y1;
        let bottomY = y0;
        for (let y = y0; y < y1; y++) {
          const rowBase = y * w * 4;
          let found = false;
          for (let x = x0; x < x1; x++) {
            if (data[rowBase + x * 4 + 3] > 20) {
              found = true;
              break;
            }
          }
          if (found) {
            if (y < topY) topY = y;
            if (y > bottomY) bottomY = y;
          }
        }

        if (bottomY >= topY) {
          sprites.push({
            sx: x0,
            sy: topY,
            sw: x1 - x0,
            sh: bottomY - topY + 1,
          });
        }
      }
    }

    if (sprites.length > 0) {
      return sprites;
    }
  } catch {
    // Fallback to uniform grid if pixel inspection is unavailable
  }

  const sw = w / fallbackCols;
  const sh = h / fallbackRows;
  const fallback: SpriteRect[] = [];
  for (let i = 0; i < fallbackCols * fallbackRows; i++) {
    fallback.push({
      sx: (i % fallbackCols) * sw,
      sy: Math.floor(i / fallbackCols) * sh,
      sw,
      sh,
    });
  }
  return fallback;
}

export const FooterCrowdCanvas: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let disposed = false;
    let rafId = 0;
    let isInView = false;
    let reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const img = new window.Image();
    const sprites: SpriteRect[] = [];
    const activeCrowd: ActivePeep[] = [];
    let availableIndices: number[] = [];

    const layers: LoadedParallaxLayer[] = PARALLAX_LAYERS.map((config) => ({
      config,
      img: new window.Image(),
      loaded: false,
      offset: 0,
    }));

    const stage = {
      width: 0,
      height: 0,
      dpr: 1,
      scale: 1.45,
    };

    const spawnPeep = (spriteIndex: number, initialProgress = 0): ActivePeep => {
      const rect = sprites[spriteIndex];
      const drawW = rect.sw * stage.scale;
      const drawH = rect.sh * stage.scale;
      const direction: 1 | -1 = Math.random() > 0.5 ? 1 : -1;
      const depthBias = Math.random();
      const t = depthBias * depthBias;

      const bobAmplitude = stage.scale < 1.0 ? 6 : 9;
      const backBottomY = stage.height + bobAmplitude + 4;
      const frontBottomY = stage.height + drawH * 0.18;
      const anchorBottomY = frontBottomY + (backBottomY - frontBottomY) * t;

      const margin = drawW + 28;
      const startX = direction === 1 ? -margin : stage.width + 28;
      const endX = direction === 1 ? stage.width + 28 : -margin;

      const speedFactor = randomRange(0.55, 1.45);
      const baseDuration = Math.max(8, stage.width / 120);
      const duration = baseDuration / speedFactor;
      const elapsed = initialProgress * duration;
      const x = startX + (endX - startX) * initialProgress;

      return {
        spriteIndex,
        x,
        startX,
        endX,
        drawW,
        drawH,
        anchorBottomY,
        direction,
        elapsed,
        duration,
        bobFrequency: randomRange(10, 14),
        bobAmplitude,
      };
    };

    const recyclePeep = (peep: ActivePeep) => {
      availableIndices.push(peep.spriteIndex);
      const nextPos = Math.floor(Math.random() * availableIndices.length);
      const nextSprite = availableIndices.splice(nextPos, 1)[0];
      const replacement = spawnPeep(nextSprite, 0);
      peep.spriteIndex = replacement.spriteIndex;
      peep.x = replacement.x;
      peep.startX = replacement.startX;
      peep.endX = replacement.endX;
      peep.drawW = replacement.drawW;
      peep.drawH = replacement.drawH;
      peep.anchorBottomY = replacement.anchorBottomY;
      peep.direction = replacement.direction;
      peep.elapsed = 0;
      peep.duration = replacement.duration;
      peep.bobFrequency = replacement.bobFrequency;
      peep.bobAmplitude = replacement.bobAmplitude;
    };

    const drawParallaxLayer = (layer: LoadedParallaxLayer) => {
      if (!layer.loaded || !layer.img.naturalWidth || !layer.img.naturalHeight) return;
      const { config, img: layerImg, offset } = layer;
      const sx = config.cropLeftPx;
      const sw = Math.max(1, layerImg.naturalWidth - config.cropLeftPx - config.cropRightPx);
      const sh = layerImg.naturalHeight;

      const drawH = stage.height * config.heightRatio;
      const drawW = drawH * (sw / sh);
      const y = stage.height - drawH + 2;

      const cycleW = config.mirrorAlternate ? drawW * 2 : drawW;
      const wrappedOffset = ((offset % cycleW) + cycleW) % cycleW;
      let x = -wrappedOffset;
      let tileIndex = 0;

      ctx.save();
      ctx.globalAlpha = config.alpha;
      while (x < stage.width + drawW) {
        const shouldMirror = config.mirrorAlternate && tileIndex % 2 === 1;
        ctx.save();
        if (shouldMirror) {
          ctx.translate(x + drawW, y);
          ctx.scale(-1, 1);
          ctx.drawImage(layerImg, sx, 0, sw, sh, 0, 0, drawW + 1, drawH);
        } else {
          ctx.drawImage(layerImg, sx, 0, sw, sh, x, y, drawW + 1, drawH);
        }
        ctx.restore();
        x += drawW;
        tileIndex++;
      }
      ctx.restore();
    };

    const drawScene = () => {
      if (!stage.width || !stage.height) return;
      ctx.setTransform(stage.dpr, 0, 0, stage.dpr, 0, 0);
      ctx.clearRect(0, 0, stage.width, stage.height);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';

      for (let i = 0; i < layers.length; i++) {
        drawParallaxLayer(layers[i]);
      }

      if (!sprites.length) return;
      for (let i = 0; i < activeCrowd.length; i++) {
        const peep = activeCrowd[i];
        const rect = sprites[peep.spriteIndex];
        const bob = reducedMotion
          ? 0
          : -Math.abs(Math.sin(peep.elapsed * peep.bobFrequency)) * peep.bobAmplitude;
        const y = peep.anchorBottomY - peep.drawH + bob;

        ctx.save();
        ctx.translate(peep.x + (peep.direction === -1 ? peep.drawW : 0), y);
        ctx.scale(peep.direction * stage.scale, stage.scale);
        ctx.drawImage(
          img,
          rect.sx,
          rect.sy,
          rect.sw,
          rect.sh,
          0,
          0,
          rect.sw,
          rect.sh
        );
        ctx.restore();
      }
    };

    const populateCrowd = () => {
      if (!sprites.length || !stage.width || !stage.height) return;

      activeCrowd.length = 0;
      availableIndices = sprites.map((_, idx) => idx);

      for (let i = availableIndices.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = availableIndices[i];
        availableIndices[i] = availableIndices[j];
        availableIndices[j] = tmp;
      }

      const crowdCount = reducedMotion
        ? Math.min(18, sprites.length)
        : Math.min(sprites.length, stage.width < 640 ? 22 : stage.width < 1024 ? 42 : 68);

      for (let i = 0; i < crowdCount; i++) {
        const spriteIndex = availableIndices.pop()!;
        const progress = reducedMotion
          ? (i + 0.5) / crowdCount
          : Math.random();
        activeCrowd.push(spawnPeep(spriteIndex, progress));
      }

      activeCrowd.sort((a, b) => a.anchorBottomY - b.anchorBottomY);
      drawScene();
    };

    const handleResize = () => {
      const width = container.clientWidth;
      const height = container.clientHeight;
      if (width <= 0 || height <= 0) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);

      stage.width = width;
      stage.height = height;
      stage.dpr = dpr;
      stage.scale = width < 480 ? 0.88 : width < 960 ? 1.15 : 1.45;

      populateCrowd();
      drawScene();
    };

    let lastTime = performance.now();
    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const tick = (now: number) => {
      if (disposed || !isInView || reducedMotion || !sprites.length) {
        rafId = 0;
        return;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      for (let i = 0; i < layers.length; i++) {
        layers[i].offset += layers[i].config.speedPxPerSec * dt;
      }

      let needsResort = false;
      for (let i = 0; i < activeCrowd.length; i++) {
        const peep = activeCrowd[i];
        peep.elapsed += dt;
        const progress = peep.elapsed / peep.duration;
        if (progress >= 1) {
          recyclePeep(peep);
          needsResort = true;
        } else {
          peep.x = peep.startX + (peep.endX - peep.startX) * progress;
        }
      }

      if (needsResort) {
        activeCrowd.sort((a, b) => a.anchorBottomY - b.anchorBottomY);
      }

      drawScene();
      rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (!rafId && !disposed && isInView && !reducedMotion && sprites.length) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isInView = Boolean(entries[0]?.isIntersecting);
        if (isInView) {
          drawScene();
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.02 }
    );
    intersectionObserver.observe(container);

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMotionChange = () => {
      reducedMotion = motionQuery.matches;
      populateCrowd();
      if (reducedMotion) {
        stopLoop();
      } else {
        startLoop();
      }
    };
    motionQuery.addEventListener('change', onMotionChange);

    layers.forEach((layer) => {
      layer.img.onload = () => {
        if (disposed) return;
        layer.loaded = true;
        drawScene();
      };
      layer.img.src = layer.config.src;
    });

    img.onload = () => {
      if (disposed) return;
      const detected = extractSpritesFromSheet(
        img,
        CROWD_SPRITE_CONFIG.fallbackCols,
        CROWD_SPRITE_CONFIG.fallbackRows
      );
      sprites.length = 0;
      sprites.push(...detected);

      handleResize();
      startLoop();
    };
    img.src = CROWD_SPRITE_CONFIG.src;

    return () => {
      disposed = true;
      stopLoop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      motionQuery.removeEventListener('change', onMotionChange);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="relative -mx-2 sm:-mx-4 md:-mx-5 lg:-mx-6 mt-2 sm:mt-4 h-[210px] sm:h-[265px] lg:h-[325px] overflow-hidden pointer-events-none select-none"
    >
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
};
