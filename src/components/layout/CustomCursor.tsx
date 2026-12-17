import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import './CustomCursor.scss';

// Mirror the values in the standalone HTML settings panel here.
const CURSOR_MERGE_MODE: GlobalCompositeOperation = 'darken';
const CURSOR_EFFECT = {
  colorA: '#ffbe85',
  colorB: '#ff8b85',
  mergeMode: CURSOR_MERGE_MODE,
  size: 40,
  tail: 0,
  length: 25,
  fade: 1,
  opacity: 88,
  glow: 0,
  density: 50,
  dustSpeed: 0.2,
  borderWidth: 0,
  borderColor: '#e0694f',
  grain: 36,
  follow: 100,
};

type Point = { x: number; y: number };
type TrailPoint = Point & { age: number };
type Color = [number, number, number];
type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  life: number;
  max: number;
  color: Color;
  alpha: number;
  drag: number;
};

const random = (min: number, max: number) => min + Math.random() * (max - min);
const toColor = (hex: string): Color => [
  parseInt(hex.slice(1, 3), 16),
  parseInt(hex.slice(3, 5), 16),
  parseInt(hex.slice(5, 7), 16),
];
const mix = (a: Color, b: Color, amount: number): Color => [
  a[0] + (b[0] - a[0]) * amount,
  a[1] + (b[1] - a[1]) * amount,
  a[2] + (b[2] - a[2]) * amount,
];
const rgba = (color: Color, alpha: number) =>
  `rgba(${color[0] | 0}, ${color[1] | 0}, ${color[2] | 0}, ${alpha})`;

export function CustomCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let frameId: number | null = null;
    let lastFrame = 0;
    let lastPoint: Point | null = null;
    let emit = 0;
    const trail: TrailPoint[] = [];
    const particles: Particle[] = [];
    const pointer = { x: 0, y: 0, tx: 0, ty: 0, vx: 0, vy: 0, positioned: false };

    const grain = document.createElement('canvas');
    grain.width = grain.height = 160;
    const grainContext = grain.getContext('2d');
    if (!grainContext) return;
    const grainImage = grainContext.createImageData(160, 160);
    for (let i = 0; i < grainImage.data.length; i += 4) {
      grainImage.data[i] = grainImage.data[i + 1] = grainImage.data[i + 2] = 255;
      grainImage.data[i + 3] = random(0, 255);
    }
    grainContext.putImageData(grainImage, 0, 0);
    const grainPattern = ctx.createPattern(grain, 'repeat');

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const updateTrail = (dt: number) => {
      if (!pointer.positioned) return;
      if (!lastPoint) lastPoint = { x: pointer.x, y: pointer.y };
      const dx = pointer.x - lastPoint.x;
      const dy = pointer.y - lastPoint.y;
      const distance = Math.hypot(dx, dy);
      if (distance > 0.35) {
        const steps = Math.min(12, Math.ceil(distance / 3));
        for (let i = 1; i <= steps; i++) {
          const amount = i / steps;
          trail.unshift({
            x: lastPoint.x + dx * amount,
            y: lastPoint.y + dy * amount,
            age: 0,
          });
        }
        lastPoint = { x: pointer.x, y: pointer.y };
      }

      for (let i = trail.length - 1; i >= 0; i--) {
        trail[i].age += dt * CURSOR_EFFECT.fade;
        if (trail[i].age > CURSOR_EFFECT.length) trail.splice(i, 1);
      }
      if (trail.length > 400) trail.length = 400;
    };

    const spawnDust = () => {
      const speed = Math.hypot(pointer.vx, pointer.vy);
      emit += Math.min(2.8, speed * 0.075) * (CURSOR_EFFECT.density / 50);
      const colorA = toColor(CURSOR_EFFECT.colorA);
      const colorB = toColor(CURSOR_EFFECT.colorB);

      while (emit >= 1) {
        emit--;
        const angle = Math.atan2(pointer.vy, pointer.vx) + Math.PI + random(-0.95, 0.95);
        const outwardSpeed = (random(0.25, 1.5) + speed * 0.035) * CURSOR_EFFECT.dustSpeed;
        particles.push({
          x: pointer.x + random(-3, 3),
          y: pointer.y + random(-3, 3),
          vx: Math.cos(angle) * outwardSpeed + pointer.vx * 0.035,
          vy: Math.sin(angle) * outwardSpeed + pointer.vy * 0.035,
          r: random(0.5, 1.8) * (0.6 + CURSOR_EFFECT.size / 20),
          life: random(28, 72),
          max: 72,
          color: mix(colorA, colorB, Math.random()),
          alpha: random(0.2, 0.6),
          drag: random(0.968, 0.99),
        });
      }
      if (particles.length > 600) particles.splice(0, particles.length - 600);
    };

    const drawDust = (dt: number) => {
      for (let i = particles.length - 1; i >= 0; i--) {
        const particle = particles[i];
        particle.life -= dt * CURSOR_EFFECT.fade;
        particle.x += particle.vx * dt;
        particle.y += particle.vy * dt;
        particle.vx *= particle.drag;
        particle.vy *= particle.drag;
        if (particle.life <= 0) {
          particles.splice(i, 1);
          continue;
        }
        ctx.fillStyle = rgba(
          particle.color,
          particle.alpha * (particle.life / particle.max) * (CURSOR_EFFECT.opacity / 100)
        );
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const drawRibbon = () => {
      if (trail.length < 2) return;
      const colorA = toColor(CURSOR_EFFECT.colorA);
      const colorB = toColor(CURSOR_EFFECT.colorB);
      const borderColor = toColor(CURSOR_EFFECT.borderColor);
      const segments: {
        from: TrailPoint;
        to: TrailPoint;
        width: number;
        taper: number;
        progress: number;
      }[] = [];

      for (let i = trail.length - 1; i > 0; i--) {
        const from = trail[i];
        const to = trail[i - 1];
        const progress = 1 - i / trail.length;
        const taper = Math.pow(Math.max(0, 1 - from.age / CURSOR_EFFECT.length), 1.25);
        const segmentWidth =
          CURSOR_EFFECT.size *
          (CURSOR_EFFECT.tail / 100 + (1 - CURSOR_EFFECT.tail / 100) * progress) *
          taper;
        if (segmentWidth < 0.12) continue;
        segments.push({ from, to, width: segmentWidth, taper, progress: i / trail.length });
      }

      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.globalAlpha = CURSOR_EFFECT.opacity / 100;
      ctx.globalCompositeOperation = CURSOR_EFFECT.mergeMode;

      if (CURSOR_EFFECT.borderWidth > 0) {
        for (const segment of segments) {
          ctx.strokeStyle = rgba(borderColor, segment.taper);
          ctx.lineWidth =
            segment.width + CURSOR_EFFECT.borderWidth * 2 * Math.min(1, segment.taper * 1.5);
          ctx.beginPath();
          ctx.moveTo(segment.from.x, segment.from.y);
          ctx.lineTo(segment.to.x, segment.to.y);
          ctx.stroke();
        }
      }

      for (const segment of segments) {
        const startColor = mix(colorA, colorB, Math.min(1, segment.progress + 0.02));
        const endColor = mix(colorA, colorB, segment.progress);
        const gradient = ctx.createLinearGradient(
          segment.from.x,
          segment.from.y,
          segment.to.x,
          segment.to.y
        );
        gradient.addColorStop(0, rgba(startColor, segment.taper));
        gradient.addColorStop(1, rgba(endColor, segment.taper * 0.9));
        ctx.shadowColor = rgba(endColor, segment.taper * 0.55);
        ctx.shadowBlur = CURSOR_EFFECT.glow * segment.taper;
        ctx.strokeStyle = gradient;
        ctx.lineWidth = segment.width;
        ctx.beginPath();
        ctx.moveTo(segment.from.x, segment.from.y);
        ctx.lineTo(segment.to.x, segment.to.y);
        ctx.stroke();
      }
      ctx.restore();
    };

    const drawGrain = () => {
      if (CURSOR_EFFECT.grain <= 0 || !grainPattern) return;
      ctx.save();
      ctx.globalCompositeOperation = 'destination-out';
      ctx.globalAlpha = CURSOR_EFFECT.grain / 100;
      ctx.translate(random(0, 160), random(0, 160));
      ctx.fillStyle = grainPattern;
      ctx.fillRect(-160, -160, width + 320, height + 320);
      ctx.restore();
    };

    const frame = (now: number) => {
      const dt = Math.min(2, (now - (lastFrame || now)) / 16.667 || 1);
      lastFrame = now;
      const oldX = pointer.x;
      const oldY = pointer.y;
      const follow =
        CURSOR_EFFECT.follow >= 100
          ? 1
          : 1 - Math.pow(1 - CURSOR_EFFECT.follow / 100, dt);
      pointer.x += (pointer.tx - pointer.x) * follow;
      pointer.y += (pointer.ty - pointer.y) * follow;
      pointer.vx = pointer.x - oldX;
      pointer.vy = pointer.y - oldY;

      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
      updateTrail(dt);
      spawnDust();
      drawDust(dt);
      drawRibbon();
      drawGrain();

      if (trail.length > 0 || particles.length > 0) {
        frameId = window.requestAnimationFrame(frame);
      } else {
        frameId = null;
      }
    };

    const scheduleFrame = () => {
      if (frameId === null) frameId = window.requestAnimationFrame(frame);
    };

    const handleMove = (event: PointerEvent) => {
      pointer.tx = event.clientX;
      pointer.ty = event.clientY;
      if (!pointer.positioned) {
        pointer.x = event.clientX;
        pointer.y = event.clientY;
        pointer.positioned = true;
      }
      scheduleFrame();
    };

    const handleLeave = () => {
      scheduleFrame();
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('pointerleave', handleLeave);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerleave', handleLeave);
      if (frameId !== null) window.cancelAnimationFrame(frameId);
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <canvas ref={canvasRef} className="custom-cursor__trail" aria-hidden="true" />
  );
}
