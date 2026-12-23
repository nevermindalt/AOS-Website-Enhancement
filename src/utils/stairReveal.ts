const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
const easeInOut = (value: number) => value * value * (3 - 2 * value);

interface StairRevealOptions {
  /** Viewport fraction where a line starts entering (1 = top, 0 = bottom). */
  startRatio?: number;
  /** Viewport fraction where a line has fully settled. */
  endRatio?: number;
  /** Fraction of a line's progress between consecutive cards on that line. */
  withinLine?: number;
  /** Distance (px) the first card rises from below. */
  baseY?: number;
  /** Extra rise distance (px) added per column, for the staircase offset. */
  columnStep?: number;
}

const countGridColumns = (grid: HTMLElement) => {
  const template = window.getComputedStyle(grid).gridTemplateColumns;
  if (!template || template === 'none') return 1;
  return Math.max(1, template.trim().split(/\s+/).length);
};

const parseTranslateY = (element: HTMLElement) => {
  const transform = window.getComputedStyle(element).transform;
  const parts = transform.match(/matrix\(([^)]+)\)/)?.[1].split(',').map(Number);
  return parts && parts.length >= 6 ? parts[5] : 0;
};

/**
 * Serpentine staircase reveal for a CSS grid.
 *
 * Every line is driven by its own position in the viewport: its cards rise
 * from below as the line comes into view, one after another. Even lines run
 * left → right, odd lines run right → left. The offsets are a pure function of
 * scroll position, so scrolling back up reverses the motion.
 */
export function applyStairReveal(
  grid: HTMLElement,
  items: HTMLElement[],
  {
    startRatio = 0.94,
    endRatio = 0.56,
    withinLine = 0.14,
    baseY = 70,
    columnStep = 14
  }: StairRevealOptions = {}
) {
  if (!items.length) return;

  const columns = countGridColumns(grid);
  const vh = window.innerHeight;
  const start = vh * startRatio;
  const end = vh * endRatio;

  items.forEach((item, index) => {
    const row = Math.floor(index / columns);
    const column = index % columns;

    // Layout top of this line (current rect minus our own translate) so the
    // trigger does not feed back on the transform it drives.
    const rowLead = items[row * columns];
    const rowTop = rowLead.getBoundingClientRect().top - parseTranslateY(rowLead);
    const lineProgress = clamp01((start - rowTop) / Math.max(1, start - end));

    // Serpentine order: even lines left → right, odd lines right → left.
    const orderInLine = row % 2 === 0 ? column : columns - 1 - column;
    const delay = orderInLine * withinLine;
    const span = Math.max(0.3, 1 - (columns - 1) * withinLine);
    const itemProgress = clamp01((lineProgress - delay) / span);
    const eased = easeInOut(itemProgress);

    const y = (1 - eased) * (baseY + column * columnStep);

    item.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0)`;
    item.style.opacity = (0.15 + 0.85 * eased).toFixed(3);
  });
}
