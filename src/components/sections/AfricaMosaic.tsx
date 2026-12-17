import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { amapRegions } from '../../data/amapData';
import { AFRICA_CLIP_PATH } from './africaGeometry';

/**
 * The project-image mosaic that sits inside the Africa silhouette, reused
 * from the original Test-8 map (full-colour project crops clipped to the
 * continent). The tiles live on their original 100-unit grid, scaled to
 * cover the map stage, and the mosaic is masked by the small square grid so
 * each project crop is only visible inside a square (no tile blocks or seams).
 */
export function AfricaMosaic() {
  return (
    <div className="af-mosaic">
      <svg className="af-clip-defs" width="0" height="0" aria-hidden="true" focusable="false">
        <defs>
          <clipPath id="africa-shape-clip" clipPathUnits="objectBoundingBox">
            <path d={AFRICA_CLIP_PATH} />
          </clipPath>
        </defs>
      </svg>

      <div className="af-grid">
        {amapRegions.map((region) => (
          <Link
            key={region.slug}
            to={`/realisations/${region.slug}`}
            className="af-region"
            aria-label={region.title}
            tabIndex={-1}
          >
            {region.tiles.map((tile, index) => (
              <i
                key={index}
                className="af-tile"
                style={
                  {
                    left: tile.left,
                    top: tile.top,
                    '--c': `url(${region.c})`,
                    '--bp': tile.bp,
                    '--bs': region.bs
                  } as CSSProperties
                }
              />
            ))}
          </Link>
        ))}
      </div>
    </div>
  );
}
