import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import { Link } from 'react-router-dom';
import { services } from '../../data/services';
import { Icon } from '../ui/Icon';
import './ServicesOrbit.scss';

export function ServicesOrbit() {
  const [isGrid, setIsGrid] = useState(false);
  const [paused, setPaused] = useState(false);
  const [rotation, setRotation] = useState(0);
  const draggingRef = useRef(false);
  const lastXRef = useRef(0);

  useEffect(() => {
    if (paused || window.matchMedia('(max-width: 899px)').matches) return;

    const ringTimers = [
      window.setTimeout(() => setIsGrid(true), 4000),
      window.setTimeout(() => setIsGrid(false), 12500)
    ];

    const interval = window.setInterval(() => {
      setIsGrid((current) => !current);
    }, 12500);

    return () => {
      ringTimers.forEach(window.clearTimeout);
      window.clearInterval(interval);
    };
  }, [paused]);

  useEffect(() => {
    if (paused || isGrid) return;
    let frame = 0;
    let previous = performance.now();

    const tick = (now: number) => {
      const elapsed = Math.min(64, now - previous);
      previous = now;
      setRotation((current) => current + elapsed * 0.008);
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [isGrid, paused]);

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    lastXRef.current = event.clientX;
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const delta = event.clientX - lastXRef.current;
    lastXRef.current = event.clientX;
    setRotation((current) => current + delta * 0.35);
  };

  const stopDragging = () => {
    draggingRef.current = false;
  };

  return (
    <div
      className={`services-orbit${isGrid ? ' is-grid' : ''}`}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => { setPaused(false); stopDragging(); }}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={stopDragging}
      aria-label="Expertises AOS Africa"
    >
      {services.map((service, index) => {
        const angle = (360 / services.length) * index + rotation;
        const radians = (angle * Math.PI) / 180;
        const radius = 310;
        const x = Math.sin(radians) * radius;
        const z = (Math.cos(radians) - 1) * radius;
        const rotateY = angle;

        return (
          <Link
            className="services-orbit__card"
            to="/contact"
            key={service.id}
            style={{ '--orbit-x': `${x}px`, '--orbit-z': `${z}px`, '--orbit-rotate': `${rotateY}deg`, '--orbit-delay': `${index * 35}ms` } as CSSProperties}
          >
            <span className="services-orbit__number">{service.number}</span>
            <span className="services-orbit__icon"><Icon name={service.icon} size={24} /></span>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            <span className="services-orbit__arrow"><Icon name="arrow-up-right" size={18} /></span>
          </Link>
        );
      })}
    </div>
  );
}
