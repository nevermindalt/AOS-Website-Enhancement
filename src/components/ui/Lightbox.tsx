import { useEffect, useRef, useState } from 'react';
import { Icon } from './Icon';
import './Lightbox.scss';

interface LightboxProps {
  images: string[];
  initialIndex: number;
  title: string;
  onClose: () => void;
}

export function Lightbox({ images, initialIndex, title, onClose }: LightboxProps) {
  const [index, setIndex] = useState(initialIndex);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const show = (nextIndex: number) => {
    setIndex((nextIndex + images.length) % images.length);
  };

  useEffect(() => {
    const previousActive = document.activeElement as HTMLElement | null;
    document.documentElement.classList.add('lightbox-open');
    closeRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') show(index + 1);
      if (event.key === 'ArrowLeft') show(index - 1);
      if (event.key === 'Tab') {
        const controls = dialogRef.current?.querySelectorAll<HTMLButtonElement>('button:not([disabled])');
        if (!controls?.length) return;
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.documentElement.classList.remove('lightbox-open');
      previousActive?.focus();
    };
  }, [index, onClose]);

  let pointerStart: number | null = null;

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`Galerie photo — ${title}`}
      ref={dialogRef}
      onPointerDown={(event) => { pointerStart = event.clientX; }}
      onPointerUp={(event) => {
        if (pointerStart === null) return;
        const distance = event.clientX - pointerStart;
        pointerStart = null;
        if (Math.abs(distance) > 60) show(index + (distance < 0 ? 1 : -1));
      }}
    >
      <button ref={closeRef} className="lightbox__close" type="button" onClick={onClose} aria-label="Fermer la galerie">
        <Icon name="close" size={22} />
      </button>
      <button className="lightbox__nav lightbox__nav--previous" type="button" onClick={() => show(index - 1)} aria-label="Image précédente">
        <Icon name="chevron-left" size={24} />
      </button>
      <figure className="lightbox__figure">
        <img src={images[index]} alt={`${title} — visuel ${index + 1}`} />
        <figcaption>{index + 1} / {images.length}</figcaption>
      </figure>
      <button className="lightbox__nav lightbox__nav--next" type="button" onClick={() => show(index + 1)} aria-label="Image suivante">
        <Icon name="chevron-right" size={24} />
      </button>
    </div>
  );
}
