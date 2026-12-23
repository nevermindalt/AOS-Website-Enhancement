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

function getCardPose(offset: number) {
  const distance = Math.abs(offset);
  const direction = Math.sign(offset);

  if (distance <= 1) {
    return {
      x: direction * 330 * distance,
      z: -140 * distance,
      rotate: -direction * 26 * distance,
      scale: 1 - 0.14 * distance,
      opacity: 1 - 0.12 * distance,
      order: 100 - Math.round(distance * 10)
    };
  }

  if (distance <= 2) {
    const amount = distance - 1;
    return {
      x: direction * (330 + 210 * amount),
      z: -140 - 140 * amount,
      rotate: -direction * (26 + 12 * amount),
      scale: 0.86 - 0.14 * amount,
      opacity: 0.88 - 0.3 * amount,
      order: 90 - Math.round(amount * 10)
    };
  }

  const amount = Math.min(1, distance - 2);
  return {
    x: direction * (540 + 130 * amount),
    z: -280 - 120 * amount,
    rotate: -direction * 42,
    scale: 0.72 - 0.1 * amount,
    opacity: Math.max(0, 0.58 * (1 - amount * 1.4)),
    order: 70 - Math.round(amount * 10)
  };
}

export function ProjectRing() {
  const ringProjects = projects.slice(0, 9);
  const stageRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [dragShift, setDragShift] = useState(0);
  const [isInView, setIsInView] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();
  const count = ringProjects.length;
  const wrapIndex = (index: number) => (index + count) % count;

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const observer = new IntersectionObserver(([entry]) => {
      setIsInView(entry?.isIntersecting ?? false);
    }, { threshold: 0.35 });
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  // Auto-advance continuously while the carousel is in view. The timeout is
  // re-armed whenever the active card changes, so a manual swipe always gets a
  // full interval before the next automatic move.
  useEffect(() => {
    if (!isInView || isDragging || prefersReducedMotion) return;

    const timeoutId = window.setTimeout(() => {
      if (document.visibilityState === 'visible') {
        setActiveIndex((index) => (index + 1) % count);
      }
    }, 4500);

    return () => window.clearTimeout(timeoutId);
  }, [activeIndex, count, isDragging, isInView, prefersReducedMotion]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    let startX: number | null = null;
    let dragX = 0;
    let moved = 0;
    let suppressClickUntil = 0;
    let wheelAccum = 0;
    let wheelLocked = false;
    let wheelUnlockTimer = 0;

    const onDragStart = (event: DragEvent) => event.preventDefault();
    const onPointerDown = (event: PointerEvent) => {
      if (event.button !== 0 || !event.isPrimary) return;
      startX = event.clientX;
      dragX = 0;
      moved = 0;
      setDragShift(0);
    };
    const onPointerMove = (event: PointerEvent) => {
      if (startX === null) return;
      dragX = event.clientX - startX;
      moved = Math.abs(dragX);
      if (moved > 6) {
        setIsDragging(true);
        const spread = stage.clientWidth < 600 ? 0.62 : stage.clientWidth < 900 ? 0.8 : 1;
        setDragShift(dragX / (330 * spread));
      }
    };
    const onPointerUp = () => {
      if (startX === null) return;
      startX = null;
      if (moved > 6) suppressClickUntil = performance.now() + 300;
      if (moved > 60) {
        setActiveIndex((index) => wrapIndex(index + (dragX < 0 ? 1 : -1)));
      }
      setDragShift(0);
      setIsDragging(false);
    };
    const onWheel = (event: WheelEvent) => {
      const horizontal = Math.abs(event.deltaX) > Math.abs(event.deltaY);
      const delta = horizontal ? event.deltaX : event.shiftKey ? event.deltaY : 0;
      if (!delta) return;
      event.preventDefault();
      wheelAccum += delta;
      if (wheelLocked || Math.abs(wheelAccum) < 24) return;
      const direction = wheelAccum > 0 ? 1 : -1;
      wheelAccum = 0;
      wheelLocked = true;
      setActiveIndex((index) => wrapIndex(index + direction));
      window.clearTimeout(wheelUnlockTimer);
      wheelUnlockTimer = window.setTimeout(() => {
        wheelLocked = false;
      }, 360);
    };
    const onClickCapture = (event: MouseEvent) => {
      if (performance.now() < suppressClickUntil) {
        event.preventDefault();
        event.stopPropagation();
        suppressClickUntil = 0;
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      setActiveIndex((index) => wrapIndex(index + (event.key === 'ArrowRight' ? 1 : -1)));
    };

    stage.addEventListener('dragstart', onDragStart);
    stage.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);
    stage.addEventListener('wheel', onWheel, { passive: false });
    stage.addEventListener('click', onClickCapture, true);
    stage.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(wheelUnlockTimer);
      stage.removeEventListener('dragstart', onDragStart);
      stage.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      stage.removeEventListener('wheel', onWheel);
      stage.removeEventListener('click', onClickCapture, true);
      stage.removeEventListener('keydown', onKeyDown);
    };
  }, [count]);

  return (
    <section id="realisations" className="dk-sec dk-work project-ring-section" aria-label="Réalisations en carrousel 3D">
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
              Des identités visuelles et des campagnes imaginées pour faire avancer les marques.
            </p>
            <Link className="dk-link" to="/realisations#realisations-slider">
              Voir toutes les réalisations
              <Icon name="arrow-right" size={17} />
            </Link>
          </div>
        </div>
      </div>

      <div className="project-carousel">
        <div
          ref={stageRef}
          className={`coverflow-stage${isDragging ? ' is-dragging' : ''}`}
          role="region"
          aria-label="Project carousel"
          aria-roledescription="carousel"
          tabIndex={0}
        >
          <div className="coverflow-track">
            {ringProjects.map((project, index) => {
              const half = count / 2;
              let offset = index - activeIndex;
              if (offset > half) offset -= count;
              if (offset < -half) offset += count;
              offset += dragShift;
              const pose = getCardPose(offset);
              const ringName = ringImages[project.id] ?? 'roch';

              return (
                <Link
                  key={project.id}
                  to={`/realisations/${project.slug}`}
                  className="coverflow-card"
                  aria-label={`Voir le projet ${project.title}`}
                  aria-current={index === activeIndex ? 'true' : undefined}
                  tabIndex={Math.abs(offset) <= 2 ? 0 : -1}
                  onClick={(event) => {
                    if (index !== activeIndex) {
                      event.preventDefault();
                      setActiveIndex(index);
                    }
                  }}
                  style={
                    {
                      '--card-x': `${pose.x}px`,
                      '--card-z': `${pose.z}px`,
                      '--card-rotate': `${pose.rotate}deg`,
                      '--card-scale': pose.scale,
                      '--card-opacity': pose.opacity,
                      '--card-order': pose.order,
                      pointerEvents: pose.opacity < 0.08 ? 'none' : 'auto'
                    } as CSSProperties
                  }
                >
                  <img src={`/test-8/img/ring/${ringName}-p.jpg`} alt="" loading="lazy" />
                  <span className="coverflow-card__shade" aria-hidden="true" />
                  <span className="coverflow-card__title">{project.title}</span>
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
