import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { projects } from '../../data/projects';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { Icon } from '../ui/Icon';
import './ProjectRing.scss';

const ringImages: Record<string, string> = {
  roch: 'roch',
  terresiliente: 'terresiliente',
  ferci: 'fer',
  nivea: 'nivea',
  yoomee: 'yoomee',
  afera: 'afera',
  laposte: 'laposte',
  francophonie: 'pavillon',
  vases: 'badges'
};

const SLICES_PER_CARD = 5;
const SLICE_STEP_DEG = 6.6667;
const CARD_STEP_DEG = 40;

export function ProjectRing() {
  const ringProjects = projects.slice(0, 9);
  const stageRef = useRef<HTMLDivElement>(null);
  const spinRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const stage = stageRef.current;
    const spin = spinRef.current;
    if (!stage || !spin) return;

    const getNum = (el: HTMLElement, prop: string) =>
      Number.parseFloat(getComputedStyle(el).getPropertyValue(prop)) || 1;

    let ang = 20;
    let vel = 0;
    let drag = false;
    let over = false;
    let lx = 0;
    let moved = 0;
    let leaveAt = 0;
    let visible = true;
    let last = performance.now();
    let rafId = 0;

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { rootMargin: '100px' }
    );
    io.observe(stage);

    const onDragStart = (e: DragEvent) => e.preventDefault();
    const onPointerEnter = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') over = true;
    };
    const onPointerLeave = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') {
        over = false;
        leaveAt = performance.now();
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      drag = true;
      lx = e.clientX;
      moved = 0;
      vel = 0;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!drag) return;
      const dx = e.clientX - lx;
      lx = e.clientX;
      moved += Math.abs(dx);
      if (moved > 6) {
        setIsDragging(true);
        const pxToDeg = 57.3 / (getNum(stage, '--R') * getNum(stage, '--k'));
        const d = dx * pxToDeg;
        ang -= d;
        vel = -d / 220;
      }
    };
    const onPointerUp = () => {
      if (!drag) return;
      drag = false;
      setIsDragging(false);
      leaveAt = performance.now();
    };
    const onWheel = (e: WheelEvent) => {
      const absX = Math.abs(e.deltaX);
      const absY = Math.abs(e.deltaY);
      if (absX <= absY || absX < 1) return;
      e.preventDefault();
      const factor = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 400 : 1;
      const pxToDeg = 57.3 / (getNum(stage, '--R') * getNum(stage, '--k'));
      const d = e.deltaX * factor * pxToDeg * 0.7;
      ang -= d;
      vel = -d / 220;
      leaveAt = performance.now();
    };
    const onClickCapture = (e: MouseEvent) => {
      if (moved > 6) {
        e.preventDefault();
        e.stopPropagation();
      }
      moved = 0;
    };

    stage.addEventListener('dragstart', onDragStart);
    stage.addEventListener('pointerenter', onPointerEnter);
    stage.addEventListener('pointerleave', onPointerLeave);
    stage.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);
    stage.addEventListener('wheel', onWheel, { passive: false });
    stage.addEventListener('click', onClickCapture, true);

    const speed = 360 / 70000;
    const tick = (now: number) => {
      rafId = window.requestAnimationFrame(tick);
      const dt = Math.min(now - last, 64);
      last = now;
      if (!visible) return;

      const auto = !drag && !over && now - leaveAt > 500 && !prefersReducedMotion;
      if (auto) {
        vel *= Math.pow(0.9, dt / 16);
        ang += speed * dt + vel * dt;
      } else if (!drag) {
        vel *= Math.pow(0.94, dt / 16);
        ang += vel * dt;
      }

      const k = getNum(stage, '--k');
      const R = getNum(stage, '--R');
      spin.style.transform = `scale3d(${k},${k},${k}) translateZ(${-R}px) rotateY(${-ang}deg)`;
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      io.disconnect();
      stage.removeEventListener('dragstart', onDragStart);
      stage.removeEventListener('pointerenter', onPointerEnter);
      stage.removeEventListener('pointerleave', onPointerLeave);
      stage.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      stage.removeEventListener('wheel', onWheel);
      stage.removeEventListener('click', onClickCapture, true);
    };
  }, [prefersReducedMotion]);

  return (
    <section id="realisations" className="dk-sec dk-work project-ring-section" aria-label="Réalisations en rotation 3D">
      <div className="dk-box">
        <div className="dk-head">
          <div>
            <div className="eyebrow">Nos réalisations</div>
            <h2 className="section-title">
              Des projets qui <br />
              inspirent <em>vraiment</em>
            </h2>
          </div>
          <div className="dk-side">
            <p className="body-text">
              Passez la souris sur un projet pour le voir en couleur, cliquez pour l’ouvrir.
            </p>
            <Link className="dk-link" to="/realisations">
              Voir toutes les réalisations
              <Icon name="arrow-right" size={17} />
            </Link>
          </div>
        </div>
      </div>

      <div className="ring-stage">
        <div
          ref={stageRef}
          className={`ring${isDragging ? ' drag' : ''}`}
          style={{ '--n': 54 } as CSSProperties}
        >
          <div ref={spinRef} className="ring-spin">
          {ringProjects.map((project, index) => {
            const ringName = ringImages[project.id] ?? 'roch';
            return (
              <Link
                key={project.id}
                to={`/realisations/${project.slug}`}
                className="rp"
                aria-label={project.title}
                data-title={project.title}
                style={
                  {
                    '--img': `url(/test-8/img/ring/${ringName}-p.jpg)`,
                    '--gimg': `url(/test-8/img/ring/${ringName}-pg.jpg)`,
                    '--fa': `${(index * CARD_STEP_DEG + ((SLICES_PER_CARD - 1) * SLICE_STEP_DEG) / 2).toFixed(4)}deg`
                  } as CSSProperties
                }
              >
                {Array.from({ length: SLICES_PER_CARD }, (_, j) => (
                  <i
                    key={j}
                    className="sl"
                    style={
                      {
                        '--a': `${(index * CARD_STEP_DEG + j * SLICE_STEP_DEG).toFixed(4)}deg`,
                        '--j': j
                      } as CSSProperties
                    }
                  />
                ))}
                <span className="rp-face" aria-hidden="true">
                  <span className="rp-face__title">{project.title}</span>
                </span>
              </Link>
            );
          })}
          </div>
        </div>

      </div>

      <ul className="rp-list">
        {ringProjects.map((project) => {
          const ringName = ringImages[project.id] ?? 'roch';
          return (
            <li key={project.id}>
              <Link to={`/realisations/${project.slug}`}>
                <img src={`/test-8/img/ring/${ringName}-p.jpg`} alt="" loading="lazy" />
                <span>{project.title}</span>
              </Link>
            </li>
          );
        })}
      </ul>

    </section>
  );
}
