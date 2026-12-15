import { useEffect, useState } from 'react';

interface NetworkInformationLike extends EventTarget {
  saveData?: boolean;
  effectiveType?: string;
}

interface NavigatorWithHints {
  connection?: NetworkInformationLike;
  deviceMemory?: number;
  hardwareConcurrency?: number;
}

/**
 * Detects low-data connections (Save-Data / 2G–3G) and weak devices
 * (low RAM or few CPU cores) so heavy experiences can fall back to a grid.
 */
export function isLowEndDevice(): boolean {
  if (typeof navigator === 'undefined') return false;

  const nav = navigator as unknown as NavigatorWithHints;

  if (nav.connection?.saveData) return true;

  const effectiveType = nav.connection?.effectiveType;
  if (effectiveType && /(^|-)2g$/.test(effectiveType)) return true;

  if (typeof nav.deviceMemory === 'number' && nav.deviceMemory > 0 && nav.deviceMemory <= 2) {
    return true;
  }

  if (
    typeof nav.hardwareConcurrency === 'number' &&
    nav.hardwareConcurrency > 0 &&
    nav.hardwareConcurrency <= 2
  ) {
    return true;
  }

  return false;
}

export function useLowEndDevice(): boolean {
  const [lowEnd, setLowEnd] = useState<boolean>(() => isLowEndDevice());

  useEffect(() => {
    const nav = navigator as unknown as NavigatorWithHints;
    const connection = nav.connection;
    if (!connection?.addEventListener) return;

    const update = () => setLowEnd(isLowEndDevice());
    connection.addEventListener('change', update);
    return () => connection.removeEventListener('change', update);
  }, []);

  return lowEnd;
}
