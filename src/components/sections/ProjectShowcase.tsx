import { useRef, type RefObject } from 'react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { useLowEndDevice } from '../../hooks/useLowEndDevice';
import { AfricaDots } from './AfricaDots';
import { AfricaMosaic } from './AfricaMosaic';
import './ProjectShowcase.scss';

interface ProjectShowcaseProps {
  /** The project grid the dots morph into (below the map). */
  gridRef: RefObject<HTMLDivElement | null>;
}

export function ProjectShowcase({ gridRef }: ProjectShowcaseProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const lowEndDevice = useLowEndDevice();
  const mapZoneRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  // Low-data / weak devices get the plain project listing only.
  if (lowEndDevice) return null;

  // Reduced motion keeps a still map (project crops inside dots).
  if (prefersReducedMotion) {
    return (
      <section className="projects-morph is-static" aria-label="Carte des réalisations">
        <div className="af-static-stage">
          <AfricaMosaic />
        </div>
      </section>
    );
  }

  return (
    <section className="projects-morph" aria-label="Carte des réalisations">
      <div ref={mapZoneRef} className="af-mapzone">
        <div className="af-pin">
          <div ref={stageRef} className="af-mapstage">
            <AfricaMosaic />
          </div>
        </div>
      </div>

      <AfricaDots mapZoneRef={mapZoneRef} stageRef={stageRef} gridRef={gridRef} />
    </section>
  );
}
