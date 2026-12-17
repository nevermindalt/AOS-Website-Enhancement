import { useEffect, useRef, type RefObject } from 'react';
import { AFRICA_ASPECT, AFRICA_BOUNDS, insideAfrica } from './africaGeometry';

/**
 * Dot-matrix Africa map, adapted from the "Africa in Motion" prototype:
 * dots rise from the bottom of the screen and assemble into the map over the
 * project-image mosaic, whose crops are masked by the same dot grid so every
 * point displays a tiny piece of a project. Once assembled, the dots flow
 * down into the project cards as the grid enters the viewport.
 *
 * The map itself is pinned by CSS (sticky), the canvas is fixed, and both
 * the map origin and the card targets are read from their live rectangles on
 * every frame, so the squares stay glued to them in both scroll directions.
 */

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

const ease = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

function readDotColor() {
  if (typeof window === 'undefined') return '#111111';
  return (
    getComputedStyle(document.documentElement).getPropertyValue('--color-heading').trim() ||
    '#111111'
  );
}

interface Particle {
  /** Position inside the map, in map-local pixels. */
  mx: number;
  my: number;
  /** Position inside the target card, normalized 0..1. */
  ux: number;
  uy: number;
  /** Target card index, or -1 when this dot fades out instead. */
  card: number;
  s: 1 | -1;
  d1: number;
  d2: number;
  ox: number;
  oy: number;
  m1: number;
  m2: number;
}

interface Layout {
  vw: number;
  vh: number;
  squareSize: number;
  particles: Particle[];
  s1a: number;
  s1b: number;
  s2a: number;
  s2b: number;
  color: string;
  targetCards: number;
}

interface AfricaDotsProps {
  mapZoneRef: RefObject<HTMLElement | null>;
  stageRef: RefObject<HTMLElement | null>;
  gridRef: RefObject<HTMLElement | null>;
}

export function AfricaDots({ mapZoneRef, stageRef, gridRef }: AfricaDotsProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const mapZone = mapZoneRef.current;
    const stage = stageRef.current;
    const grid = gridRef.current;
    if (!canvas || !mapZone || !stage || !grid) return;

    const ctx = canvas.getContext('2d');

    let layout: Layout | null = null;
    let raf = 0;
    let rebuildRaf = 0;
    let resizeTimer = 0;
    let lastMapCv = -1;
    let lastGridCv = -1;
    let lastReady: boolean | null = null;
    let lastGridInert: boolean | null = null;

    const requestDraw = () => {
      if (!raf) raf = window.requestAnimationFrame(paint);
    };

    function paint() {
      raf = 0;
      if (!layout || !ctx || !canvas || !stage || !grid || !mapZone) return;

      const { vw, vh, squareSize, particles, s1a, s1b, s2a, s2b, color, targetCards } = layout;
      const scroll = window.scrollY;
      const f1 = clamp01((scroll - s1a) / Math.max(1, s1b - s1a));
      const f2 = clamp01((scroll - s2a) / Math.max(1, s2b - s2a));

      // The cards fade in once the dots have nearly landed, then the dots
      // dissolve so the projects can be read.
      const gridVisibility = clamp01((f2 - 0.55) / 0.3);
      const cardDotsAlpha = 1 - clamp01((f2 - 0.72) / 0.2);

      if (Math.abs(gridVisibility - lastGridCv) > 0.001) {
        lastGridCv = gridVisibility;
        grid.style.setProperty('--grid-cv', gridVisibility.toFixed(4));
      }

      const nextGridInert = gridVisibility < 0.85;
      if (nextGridInert !== lastGridInert) {
        lastGridInert = nextGridInert;
        grid.toggleAttribute('inert', nextGridInert);
      }

      // The image mosaic fades in once the dots have almost finished
      // assembling (each dot turns into a tiny project crop), and dissolves
      // as soon as the dots flow away to the cards.
      const mapVisibility = clamp01((f1 - 0.6) / 0.4) * (1 - clamp01(f2 / 0.35));
      if (Math.abs(mapVisibility - lastMapCv) > 0.001) {
        lastMapCv = mapVisibility;
        mapZone.style.setProperty('--map-cv', mapVisibility.toFixed(4));
      }

      const mapReady = f1 > 0.995 && f2 < 0.005;
      if (mapReady !== lastReady) {
        lastReady = mapReady;
        mapZone.classList.toggle('is-map-ready', mapReady);
      }

      // Live rectangles: the map is sticky (its rect stops moving while
      // pinned) and the target cards move with the grid.
      const stageRect = stage.getBoundingClientRect();
      const cardEls = grid.querySelectorAll<HTMLElement>('.project-tile');
      const cardRects: Array<{
        left: number;
        top: number;
        width: number;
        height: number;
      }> = [];
      for (let i = 0; i < cardEls.length && i < targetCards; i += 1) {
        const rect = cardEls[i].getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) continue;
        const inset = Math.max(8, Math.min(20, rect.width * 0.022));
        cardRects.push({
          left: rect.left + inset,
          top: rect.top + inset,
          width: Math.max(0, rect.width - inset * 2),
          height: Math.max(0, rect.height - inset * 2)
        });
      }

      ctx.clearRect(0, 0, vw, vh);
      ctx.fillStyle = color;
      const baseAlpha = 0.92 - 0.2 * mapVisibility;
      // While the image-dots are showing on the map the plain dots step back
      // so only the project-filled dots are visible; they return as soon as
      // the morph starts.
      const plainAlpha =
        f2 > 0 ? Math.max(1 - mapVisibility, clamp01(f2 / 0.08)) : 1 - mapVisibility;
      const PI = Math.PI;

      // Squares that stay behind fade out while the others travel to the cards.
      const lingeringAlpha = baseAlpha * (1 - clamp01(f2 * 1.7)) * plainAlpha;
      if (lingeringAlpha > 0.01) {
        ctx.globalAlpha = lingeringAlpha;
        ctx.beginPath();
        for (let i = 0; i < particles.length; i += 1) {
          const p = particles[i];
          if (p.card >= 0) continue;
          const t = ease(clamp01((f1 - p.d1 * 0.4) / 0.6));
          const mapX = stageRect.left + p.mx;
          const mapY = stageRect.top + p.my;
          const x = p.ox + (mapX - p.ox) * t + p.s * p.m1 * Math.sin(PI * t);
          const y = p.oy + (mapY - p.oy) * t;
          if (y < -squareSize || y > vh + squareSize || x < -squareSize || x > vw + squareSize)
            continue;
          ctx.rect(x, y, squareSize, squareSize);
        }
        ctx.fill();
      }

      const cardAlpha = baseAlpha * cardDotsAlpha * plainAlpha;
      ctx.globalAlpha = cardAlpha;
      if (cardAlpha > 0.01 && cardRects.length) {
        ctx.beginPath();
        for (let i = 0; i < particles.length; i += 1) {
          const p = particles[i];
          if (p.card < 0) continue;
          const mapX = stageRect.left + p.mx;
          const mapY = stageRect.top + p.my;
          const target = cardRects[Math.min(p.card, cardRects.length - 1)];
          let x: number;
          let y: number;

          if (f2 > 0) {
            const targetX = target.left + p.ux * target.width;
            const targetY = target.top + p.uy * target.height;
            const t = ease(clamp01((f2 - p.d2 * 0.4) / 0.6));
            x = mapX + (targetX - mapX) * t + p.s * p.m2 * Math.sin(PI * t);
            y = mapY + (targetY - mapY) * t;
          } else {
            const t = ease(clamp01((f1 - p.d1 * 0.4) / 0.6));
            x = p.ox + (mapX - p.ox) * t + p.s * p.m1 * Math.sin(PI * t);
            y = p.oy + (mapY - p.oy) * t;
          }

          if (y < -squareSize || y > vh + squareSize || x < -squareSize || x > vw + squareSize)
            continue;
          ctx.rect(x, y, squareSize, squareSize);
        }
        ctx.fill();
      }

      ctx.globalAlpha = 1;
    }

    function build() {
      rebuildRaf = 0;
      if (!canvas || !ctx || !mapZone || !stage || !grid) return;

      const vw = Math.max(1, canvas.clientWidth);
      const vh = Math.max(1, canvas.clientHeight);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(vw * dpr);
      canvas.height = Math.round(vh * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const scroll = window.scrollY;
      const header =
        (document.querySelector('.site-header') as HTMLElement | null)?.offsetHeight ?? 80;

      // Largest possible silhouette that fits the viewport below the
      // header without ever stretching the continent.
      const availW = Math.max(240, vw - 32);
      const availH = Math.max(240, vh - header - 40);
      const mapH = Math.min(availH, availW / AFRICA_ASPECT);
      const mapW = mapH * AFRICA_ASPECT;
      // Denser grid of small squares: more samples and a smaller mark than the
      // previous round dots so the embedded project imagery stays readable.
      const spacing = Math.max(4, Math.min(8, mapH / 128));
      const squareSize = Math.max(2, Math.min(3.6, spacing * 0.58));

      mapZone.style.setProperty('--af-map-w', `${mapW.toFixed(2)}px`);
      // The mosaic mask shares this exact grid so image crops sit inside squares.
      mapZone.style.setProperty('--af-square-gap', `${spacing.toFixed(2)}px`);
      mapZone.style.setProperty('--af-square-size', `${squareSize.toFixed(2)}px`);

      const mapPoints: Array<[number, number]> = [];
      for (let gx = 0; gx < mapW; gx += spacing) {
        for (let gy = 0; gy < mapH; gy += spacing) {
          const lon = AFRICA_BOUNDS.minLon + (gx / mapW) * AFRICA_BOUNDS.lonSpan;
          const lat = AFRICA_BOUNDS.maxLat - (gy / mapH) * AFRICA_BOUNDS.latSpan;
          if (insideAfrica(lon, lat)) mapPoints.push([gx, gy]);
        }
      }
      if (!mapPoints.length) return;

      const zoneTop = mapZone.getBoundingClientRect().top + scroll;
      const intro = document.querySelector('.projects-intro') as HTMLElement | null;
      const sectionBottom = intro ? intro.getBoundingClientRect().bottom + scroll : zoneTop;
      // Formation begins when the section bottom crosses the viewport bottom.
      const riseStart = Math.max(0, sectionBottom - vh);

      // Slow rise starts once the bottom of the portfolio header (the last
      // filter-pill line) has passed the bottom of the viewport, so the map
      // begins forming as soon as that section is fully revealed.
      const s1a = riseStart;
      const s1b = s1a + vh * 1.5;

      // Keep the map pinned through the assembly, then release it shortly
      // after so the listing grid can rise into the viewport for the morph.
      const releaseAt = s1b + vh * 0.25;
      const requiredZone = ((releaseAt - zoneTop) / vh + 1) * 100;
      mapZone.style.minHeight = `${requiredZone.toFixed(1)}vh`;

      // Measure the grid once the map zone has its final height: the dots
      // morph into the first row of cards while the grid enters the viewport.
      const gridTop = grid.getBoundingClientRect().top + scroll;
      const s2a = gridTop - vh * 0.98;
      const s2b = Math.max(s2a + vh * 0.4, gridTop - header - 24);

      const cardEls = Array.from(grid.querySelectorAll<HTMLElement>('.project-tile'));
      if (!cardEls.length) return;

      const cardBoxes = cardEls.map((el) => {
        const rect = el.getBoundingClientRect();
        const step = el.closest<HTMLElement>('.project-step');
        // Use the untransformed grid-item offset to identify the first row
        // even while the staircase scroll transforms are active.
        const layoutTop = step ? step.offsetTop : rect.top;
        return { top: rect.top, layoutTop, width: rect.width, height: rect.height };
      });
      const firstRowTop = Math.min(...cardBoxes.map((box) => box.layoutTop));
      const targetBoxes = cardBoxes.filter(
        (box) => Math.abs(box.layoutTop - firstRowTop) < 8 && box.width > 0
      );
      if (!targetBoxes.length) return;

      const targetCards = targetBoxes.length;
      const innerSizes = targetBoxes.map((box) => {
        const inset = Math.max(8, Math.min(20, box.width * 0.022));
        return {
          width: Math.max(1, box.width - inset * 2),
          height: Math.max(1, box.height - inset * 2)
        };
      });
      const areaSum = innerSizes.reduce((sum, size) => sum + size.width * size.height, 0);

      // Only ~62% of the map dots continue into the cards, so their grid
      // stays airy enough for the project cards to read. The rest fade out.
      const cardCount = Math.max(160, Math.round(mapPoints.length * 0.62));
      const cell = Math.max(3, Math.sqrt(areaSum / cardCount));

      const cardPoints: Array<{ ux: number; uy: number; card: number }> = [];
      innerSizes.forEach((size, cardIndex) => {
        for (let x = 0; x < size.width; x += cell) {
          for (let y = 0; y < size.height; y += cell) {
            cardPoints.push({
              ux: x / size.width,
              uy: y / size.height,
              card: cardIndex
            });
          }
        }
      });
      if (!cardPoints.length) return;

      const jitter = () => (Math.random() - 0.5) * vh * 0.12;
      const mapOrdered = mapPoints
        .map((point, index) => ({ point, key: point[1] + jitter(), index }))
        .sort((a, b) => a.key - b.key);
      const cardOrdered = cardPoints
        .map((point, index) => ({ point, key: point.uy + jitter(), index }))
        .sort((a, b) => a.key - b.key);
      const visibleTargets = Math.min(cardCount, cardOrdered.length);

      const particles: Particle[] = [];
      for (let i = 0; i < mapOrdered.length; i += 1) {
        const mapPoint = mapOrdered[i].point;
        const toCard = i < visibleTargets;
        const cardPoint = toCard
          ? cardOrdered[Math.floor((i * cardOrdered.length) / visibleTargets)].point
          : null;
        const side: 1 | -1 = Math.random() < 0.5 ? -1 : 1;
        const r = Math.random();

        particles.push({
          mx: mapPoint[0],
          my: mapPoint[1],
          ux: cardPoint ? cardPoint.ux : 0.5,
          uy: cardPoint ? cardPoint.uy : 0.5,
          card: cardPoint ? cardPoint.card : -1,
          s: side,
          d1: Math.random(),
          d2: Math.random(),
          ox: vw * (0.5 + side * (0.12 + 0.5 * r)),
          oy: vh + 40 + Math.random() * vh * 0.4,
          m1: vw * (0.05 + 0.2 * Math.random()),
          m2: vw * (0.06 + 0.22 * Math.random())
        });
      }

      layout = {
        vw,
        vh,
        squareSize,
        particles,
        s1a,
        s1b,
        s2a,
        s2b,
        color: readDotColor(),
        targetCards
      };

      paint();
    }

    const scheduleBuild = () => {
      if (rebuildRaf) window.cancelAnimationFrame(rebuildRaf);
      rebuildRaf = window.requestAnimationFrame(build);
    };

    const handleResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(scheduleBuild, 140);
    };

    const themeObserver = new MutationObserver(() => {
      if (layout) layout.color = readDotColor();
      requestDraw();
    });

    const resizeObserver = new ResizeObserver(scheduleBuild);
    resizeObserver.observe(stage);
    resizeObserver.observe(grid);

    // Filter changes swap the project cards inside the grid; rebuild the
    // morph targets so the dots always land on the current first row.
    const gridObserver = new MutationObserver(scheduleBuild);
    gridObserver.observe(grid, { childList: true, subtree: true });

    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme', 'class']
    });

    window.addEventListener('scroll', requestDraw, { passive: true });
    window.addEventListener('resize', handleResize);

    build();
    document.fonts?.ready.then(scheduleBuild).catch(() => {});

    return () => {
      window.removeEventListener('scroll', requestDraw);
      window.removeEventListener('resize', handleResize);
      window.clearTimeout(resizeTimer);
      if (raf) window.cancelAnimationFrame(raf);
      if (rebuildRaf) window.cancelAnimationFrame(rebuildRaf);
      resizeObserver.disconnect();
      gridObserver.disconnect();
      themeObserver.disconnect();
      grid.removeAttribute('inert');
      grid.style.removeProperty('--grid-cv');
    };
  }, [gridRef, mapZoneRef, stageRef]);

  return (
    <div className="af-canvas-layer" aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  );
}
