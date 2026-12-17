import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type RefObject
} from 'react';
import { Link } from 'react-router-dom';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll';
import type { Project } from '../../types';
import { cn } from '../../utils/cn';
import './ProjectHeroSlider.scss';

interface ProjectHeroSliderProps {
  projects: Project[];
  sliderRef?: RefObject<HTMLElement | null>;
  activeCategoryLabel?: string;
}

const AUTOPLAY_DURATION = 5000;
const VISIBLE_CARDS = 3;

const formatIndex = (index: number) => String(index + 1).padStart(2, '0');

export function ProjectHeroSlider({
  projects,
  sliderRef,
  activeCategoryLabel
}: ProjectHeroSliderProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const total = projects.length;

  // heroIndex updates immediately for left hero text; bgIndex & trackBaseIndex update after morph completes
  const [heroIndex, setHeroIndex] = useState(0);
  const [bgIndex, setBgIndex] = useState(0);
  const [trackBaseIndex, setTrackBaseIndex] = useState(0);
  const [staggerKey, setStaggerKey] = useState(0);
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(() =>
    projects[0] ? [projects[0].id] : []
  );
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [kenBurnsKey, setKenBurnsKey] = useState(0);

  const sectionRef = useRef<HTMLElement | null>(null);
  const bgStageRef = useRef<HTMLDivElement>(null);
  const bgCurrentRef = useRef<HTMLDivElement>(null);
  const bgNextRef = useRef<HTMLDivElement>(null);
  const cardsTrackRef = useRef<HTMLDivElement>(null);
  const topProgressRef = useRef<HTMLDivElement>(null);
  const bottomProgressRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const isAnimatingRef = useRef(false);
  const isPausedRef = useRef(false);
  const elapsedBeforePauseRef = useRef(0);
  const cycleStartTimeRef = useRef(0);
  const toastTimerRef = useRef<number | null>(null);
  const morphTimerRef = useRef<number | null>(null);
  const touchStartXRef = useRef(0);

  useLockBodyScroll(isDetailOpen || isSearchOpen);

  const setCombinedRef = useCallback(
    (node: HTMLElement | null) => {
      sectionRef.current = node;
      if (sliderRef) {
        (sliderRef as { current: HTMLElement | null }).current = node;
      }
    },
    [sliderRef]
  );

  // Clear inline shift styles synchronously on the exact frame trackBaseIndex commits
  useLayoutEffect(() => {
    const track = cardsTrackRef.current;
    if (!track) return;
    track.querySelectorAll<HTMLElement>('.preview-card').forEach((card) => {
      card.classList.remove('is-shifting');
      card.style.transition = '';
      card.style.transform = '';
      card.style.opacity = '';
      card.style.pointerEvents = '';
    });
  }, [trackBaseIndex, projects]);

  // Reset to first slide whenever the filtered project list changes
  useEffect(() => {
    window.clearTimeout(morphTimerRef.current ?? undefined);
    isAnimatingRef.current = false;
    setHeroIndex(0);
    setBgIndex(0);
    setTrackBaseIndex(0);
    setStaggerKey((k) => k + 1);
    setKenBurnsKey((k) => k + 1);
    elapsedBeforePauseRef.current = 0;
    cycleStartTimeRef.current = performance.now();
    if (topProgressRef.current) topProgressRef.current.style.width = '0%';
    if (bottomProgressRef.current) bottomProgressRef.current.style.width = '0%';
    if (bgCurrentRef.current && projects[0]) {
      bgCurrentRef.current.style.backgroundImage = `url('${projects[0].image}')`;
    }
    if (bgNextRef.current) {
      bgNextRef.current.style.transition = 'none';
      bgNextRef.current.style.opacity = '0';
    }
    bgStageRef.current?.querySelectorAll('.morph-clone').forEach((el) => el.remove());
  }, [projects]);

  // Preload project images for flicker-free morphing
  useEffect(() => {
    projects.forEach((p) => {
      const img = new Image();
      img.src = p.image;
    });
  }, [projects]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      if (morphTimerRef.current) window.clearTimeout(morphTimerRef.current);
    };
  }, []);

  const pauseTimer = useCallback(() => {
    if (!isPausedRef.current) {
      isPausedRef.current = true;
      elapsedBeforePauseRef.current += performance.now() - cycleStartTimeRef.current;
    }
  }, []);

  const resumeTimer = useCallback(() => {
    if (isPausedRef.current) {
      isPausedRef.current = false;
      cycleStartTimeRef.current = performance.now();
    }
  }, []);

  const activeProject = projects[heroIndex] ?? projects[0];
  const bgProject = projects[bgIndex] ?? projects[0];

  // Render 3 visible cards + up to 3 buffered incoming cards clipped on the right so they glide smoothly into place
  const upcomingCards = useMemo(() => {
    if (total <= 1) return [];
    const count = Math.min(VISIBLE_CARDS + 3, total - 1);
    const items: Array<{ project: Project; index: number; slotOffset: number }> = [];
    for (let offset = 1; offset <= count; offset += 1) {
      const idx = (trackBaseIndex + offset) % total;
      items.push({ project: projects[idx], index: idx, slotOffset: offset - 1 });
    }
    return items;
  }, [projects, total, trackBaseIndex]);

  const goToSlide = useCallback(
    (targetIndex: number, sourceCardEl: HTMLElement | null = null) => {
      if (isAnimatingRef.current || targetIndex === heroIndex || total <= 1) return;
      const nextProj = projects[targetIndex];
      if (!nextProj) return;

      const bgStage = bgStageRef.current;
      const bgCurrent = bgCurrentRef.current;
      const bgNext = bgNextRef.current;
      const cardsTrack = cardsTrackRef.current;

      // Reset timer progress immediately
      elapsedBeforePauseRef.current = 0;
      cycleStartTimeRef.current = performance.now();
      if (topProgressRef.current) topProgressRef.current.style.width = '0%';
      if (bottomProgressRef.current) bottomProgressRef.current.style.width = '0%';

      if (prefersReducedMotion || !bgStage || !bgCurrent || !bgNext) {
        setHeroIndex(targetIndex);
        setBgIndex(targetIndex);
        setTrackBaseIndex(targetIndex);
        setStaggerKey((k) => k + 1);
        setKenBurnsKey((k) => k + 1);
        if (bgCurrent) bgCurrent.style.backgroundImage = `url('${nextProj.image}')`;
        return;
      }

      isAnimatingRef.current = true;

      const resolvedSource =
        sourceCardEl ??
        cardsTrack?.querySelector<HTMLElement>(`.preview-card[data-index="${targetIndex}"]`) ??
        null;

      if (resolvedSource && cardsTrack) {
        const rect = resolvedSource.getBoundingClientRect();
        const stageRect = bgStage.getBoundingClientRect();
        const computedRadius = window.getComputedStyle(resolvedSource).borderRadius || '16px';
        const captionEl = resolvedSource.querySelector('.preview-card__caption');
        const captionHTML = captionEl ? captionEl.outerHTML : '';

        const clone = document.createElement('div');
        clone.className = 'morph-clone';
        clone.style.top = `${rect.top - stageRect.top}px`;
        clone.style.left = `${rect.left - stageRect.left}px`;
        clone.style.width = `${rect.width}px`;
        clone.style.height = `${rect.height}px`;
        clone.style.borderRadius = computedRadius;
        clone.style.transform = 'none';

        clone.innerHTML = `
          <img src="${nextProj.image}" alt="" class="morph-clone-img" />
          <div class="morph-clone-overlay"></div>
          ${captionHTML ? `<div class="morph-clone-caption">${captionHTML}</div>` : ''}
        `;

        bgStage.appendChild(clone);

        const allCards = Array.from(cardsTrack.querySelectorAll<HTMLElement>('.preview-card'));
        const clickedPos = allCards.indexOf(resolvedSource);
        const gap = Number.parseFloat(window.getComputedStyle(cardsTrack).gap) || 20;
        const slotWidth = rect.width + gap;
        const slotsToAdvance = Math.max(1, clickedPos + 1);

        // Fade out clicked card & any skipped cards before it; glide following cards smoothly to take previous positions
        allCards.forEach((card, i) => {
          if (i <= clickedPos) {
            card.style.transition = 'opacity 0.28s ease';
            card.style.opacity = '0';
            card.style.pointerEvents = 'none';
          } else {
            card.classList.add('is-shifting');
            card.style.transform = `translateX(-${slotsToAdvance * slotWidth}px)`;
          }
        });

        // Update hero text immediately while cardsTrack stays pinned at trackBaseIndex until morph lands
        setHeroIndex(targetIndex);
        setStaggerKey((k) => k + 1);

        // Force synchronous reflow before expanding clone to 100% of stage
        void clone.offsetHeight;

        clone.style.top = '0px';
        clone.style.left = '0px';
        clone.style.width = '100%';
        clone.style.height = '100%';
        clone.style.borderRadius = '0px';

        const cloneOverlay = clone.querySelector<HTMLElement>('.morph-clone-overlay');
        const cloneCaption = clone.querySelector<HTMLElement>('.morph-clone-caption');
        if (cloneOverlay) cloneOverlay.style.opacity = '0';
        if (cloneCaption) {
          cloneCaption.style.opacity = '0';
          cloneCaption.style.transform = 'translateY(16px)';
        }

        morphTimerRef.current = window.setTimeout(() => {
          bgCurrent.style.backgroundImage = `url('${nextProj.image}')`;
          setBgIndex(targetIndex);
          setKenBurnsKey((k) => k + 1);
          clone.remove();
          // Updating trackBaseIndex triggers useLayoutEffect to reset transforms seamlessly on the same frame
          setTrackBaseIndex(targetIndex);
          isAnimatingRef.current = false;
        }, 920);
      } else {
        // Fallback smooth crossfade (e.g. previous slide or search jump)
        setHeroIndex(targetIndex);
        setTrackBaseIndex(targetIndex);
        setStaggerKey((k) => k + 1);

        bgNext.style.backgroundImage = `url('${nextProj.image}')`;
        bgNext.style.transition =
          'opacity 0.8s cubic-bezier(0.22, 1, 0.36, 1), transform 0.9s ease';
        bgNext.style.transform = 'scale(1.04)';
        bgNext.style.opacity = '1';

        void bgNext.offsetHeight;
        bgNext.style.transform = 'scale(1)';

        morphTimerRef.current = window.setTimeout(() => {
          bgCurrent.style.backgroundImage = `url('${nextProj.image}')`;
          setBgIndex(targetIndex);
          setKenBurnsKey((k) => k + 1);
          bgNext.style.transition = 'none';
          bgNext.style.opacity = '0';
          isAnimatingRef.current = false;
        }, 820);
      }
    },
    [heroIndex, prefersReducedMotion, projects, total]
  );

  const nextSlide = useCallback(() => {
    if (total <= 1) return;
    const nextIdx = (heroIndex + 1) % total;
    const firstCard = cardsTrackRef.current?.querySelector<HTMLElement>('.preview-card') ?? null;
    goToSlide(nextIdx, firstCard);
  }, [goToSlide, heroIndex, total]);

  const prevSlide = useCallback(() => {
    if (total <= 1) return;
    const prevIdx = (heroIndex - 1 + total) % total;
    goToSlide(prevIdx, null);
  }, [goToSlide, heroIndex, total]);

  // 60fps Auto-Play Progress Loop
  useEffect(() => {
    if (prefersReducedMotion || total <= 1) return;

    cycleStartTimeRef.current = performance.now();
    let rafId = 0;

    const animateProgress = (now: number) => {
      if (!isPausedRef.current && !isDetailOpen && !isSearchOpen) {
        const currentElapsed = elapsedBeforePauseRef.current + (now - cycleStartTimeRef.current);
        const ratio = Math.min(currentElapsed / AUTOPLAY_DURATION, 1);
        const pct = `${(ratio * 100).toFixed(2)}%`;

        if (topProgressRef.current) topProgressRef.current.style.width = pct;
        if (bottomProgressRef.current) bottomProgressRef.current.style.width = pct;

        if (ratio >= 1 && !isAnimatingRef.current) {
          nextSlide();
        }
      }
      rafId = window.requestAnimationFrame(animateProgress);
    };

    rafId = window.requestAnimationFrame(animateProgress);
    return () => window.cancelAnimationFrame(rafId);
  }, [isDetailOpen, isSearchOpen, nextSlide, prefersReducedMotion, total]);

  // Keyboard navigation when modals open or section is focused/in view
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (isSearchOpen) {
        if (e.key === 'Escape') {
          setIsSearchOpen(false);
          resumeTimer();
        }
        return;
      }
      if (isDetailOpen) {
        if (e.key === 'Escape') {
          setIsDetailOpen(false);
          resumeTimer();
        }
        return;
      }

      const sec = sectionRef.current;
      if (!sec) return;
      const rect = sec.getBoundingClientRect();
      const inView = rect.top < window.innerHeight * 0.7 && rect.bottom > window.innerHeight * 0.3;
      if (!inView) return;

      if (e.key === 'ArrowRight') nextSlide();
      else if (e.key === 'ArrowLeft') prevSlide();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isDetailOpen, isSearchOpen, nextSlide, prevSlide, resumeTimer]);

  const toggleBookmark = (project: Project) => {
    setBookmarkedIds((prev) => {
      const exists = prev.includes(project.id);
      const next = exists ? prev.filter((id) => id !== project.id) : [...prev, project.id];
      showToast(
        exists
          ? `${project.title} retiré de votre sélection.`
          : `${project.title} enregistré dans votre sélection.`
      );
      return next;
    });
  };

  const filteredSearchProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return projects;
    return projects.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.service.toLowerCase().includes(q) ||
        p.country.toLowerCase().includes(q) ||
        p.client.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q)
    );
  }, [projects, searchQuery]);

  if (!activeProject) return null;

  const isSaved = bookmarkedIds.includes(activeProject.id);

  return (
    <section
      ref={setCombinedRef}
      className="projects-hero-slider"
      aria-label="Explorateur immersif des réalisations AOS Africa"
      onTouchStart={(e) => {
        touchStartXRef.current = e.changedTouches[0]?.screenX ?? 0;
      }}
      onTouchEnd={(e) => {
        if (isDetailOpen || isSearchOpen) return;
        const endX = e.changedTouches[0]?.screenX ?? 0;
        const deltaX = endX - touchStartXRef.current;
        if (Math.abs(deltaX) > 50) {
          if (deltaX < 0) nextSlide();
          else prevSlide();
        }
      }}
    >
      {/* Top Amber Auto-Play Progress Line */}
      <div className="phs-top-progress" aria-hidden="true">
        <div ref={topProgressRef} className="phs-top-progress__bar" />
      </div>

      {/* Fullscreen Dynamic Background Stage */}
      <div ref={bgStageRef} className="phs-bg-stage">
        <div
          key={`kb-${kenBurnsKey}`}
          ref={bgCurrentRef}
          className={cn('phs-bg-layer', !prefersReducedMotion && 'ken-burns')}
          style={{ backgroundImage: `url('${bgProject.image}')` }}
        />
        <div ref={bgNextRef} className="phs-bg-layer phs-bg-layer--next" />
      </div>

      {/* Cinematic Gradient Vignettes */}
      <div className="phs-vignette" aria-hidden="true" />

      {/* Main 100vh x 100vw Shell */}
      <div className="phs-shell">
        {/* Top Utility Bar */}
        <div className="phs-topbar">
          <div className="phs-topbar__tag">
            <span className="phs-topbar__dot" />
            <span>
              {activeCategoryLabel || 'Toutes les réalisations'} &middot;{' '}
              {formatIndex(heroIndex)} / {formatIndex(total - 1)}
            </span>
          </div>

          <div className="phs-topbar__actions">
            <button
              type="button"
              className="phs-icon-btn"
              aria-label="Rechercher une réalisation"
              onClick={() => {
                setIsSearchOpen(true);
                pauseTimer();
                setSearchQuery('');
                window.setTimeout(() => searchInputRef.current?.focus(), 60);
              }}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </button>

            <button
              type="button"
              className="phs-icon-btn"
              aria-label="Réalisations enregistrées"
              onClick={() =>
                showToast(
                  bookmarkedIds.length === 1
                    ? '1 réalisation enregistrée dans votre sélection.'
                    : `${bookmarkedIds.length} réalisations enregistrées dans votre sélection.`
                )
              }
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
              </svg>
              {bookmarkedIds.length > 0 && (
                <span className="phs-saved-badge">{bookmarkedIds.length}</span>
              )}
            </button>
          </div>
        </div>

        {/* Main Hero Split Content (Left Text + Right Lower Carousel) */}
        <div className="phs-main">
          {/* Left Column: Active Project Typography & CTAs */}
          <div className="phs-hero-text" key={`hero-${staggerKey}`}>
            <div className="phs-accent-bar animate-stagger-1" />
            <p className="phs-region animate-stagger-2">
              {activeProject.service} &mdash; {activeProject.country} ({activeProject.year})
            </p>
            <h2 className="phs-title animate-stagger-3">{activeProject.title}</h2>
            <p className="phs-description animate-stagger-4">
              {activeProject.description[0] ?? activeProject.excerpt}
            </p>

            <div className="phs-cta-row animate-stagger-5">
              <button
                type="button"
                aria-label="Enregistrer ce projet"
                title="Enregistrer ce projet"
                className={cn('phs-bookmark-btn', isSaved && 'is-saved')}
                onClick={() => toggleBookmark(activeProject)}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill={isSaved ? 'currentColor' : 'none'}
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
                </svg>
              </button>

              <button
                type="button"
                className="phs-discover-btn"
                onClick={() => {
                  setIsDetailOpen(true);
                  pauseTimer();
                }}
              >
                DÉCOUVRIR LE PROJET
              </button>
            </div>
          </div>

          {/* Right / Bottom-Right Quadrant: Fixed 3-Card Viewport & Carousel Controls */}
          <div
            className="phs-carousel-zone"
            onMouseEnter={pauseTimer}
            onMouseLeave={resumeTimer}
          >
            <div className="phs-cards-viewport">
              <div ref={cardsTrackRef} className="phs-cards-track">
                {upcomingCards.map(({ project, index, slotOffset }) => (
                  <article
                    key={`${trackBaseIndex}-${slotOffset}-${project.id}`}
                    className={cn(
                      'preview-card',
                      slotOffset < VISIBLE_CARDS && 'project-tile'
                    )}
                    data-index={index}
                    role="button"
                    tabIndex={slotOffset < VISIBLE_CARDS ? 0 : -1}
                    aria-hidden={slotOffset >= VISIBLE_CARDS || undefined}
                    aria-label={`Découvrir ${project.title} (${project.country})`}
                    onClick={(e) => {
                      if (!isAnimatingRef.current) {
                        goToSlide(index, e.currentTarget);
                      }
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        if (!isAnimatingRef.current) {
                          goToSlide(index, e.currentTarget);
                        }
                      }
                    }}
                  >
                    <div
                      className="preview-card-bg"
                      style={{ backgroundImage: `url('${project.image}')` } as CSSProperties}
                    />
                    <div className="preview-card-overlay" />
                    <div className="preview-card__caption">
                      <span className="preview-card__bar" />
                      <p className="preview-card__meta">
                        {project.service} &middot; {project.year}
                      </p>
                      <h3 className="preview-card__title">{project.title}</h3>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* Bottom Controls Bar */}
            <div className="phs-controls">
              <div className="phs-controls__arrows">
                <button
                  type="button"
                  className="phs-arrow-btn"
                  aria-label="Projet précédent"
                  onClick={prevSlide}
                  disabled={total <= 1}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <polyline points="15 18 9 12 15 6" />
                  </svg>
                </button>
                <button
                  type="button"
                  className="phs-arrow-btn"
                  aria-label="Projet suivant"
                  onClick={nextSlide}
                  disabled={total <= 1}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </button>
              </div>

              <div className="phs-controls__progress">
                <div ref={bottomProgressRef} className="phs-controls__progress-fill" />
              </div>

              <div className="phs-controls__counter">
                <span>{formatIndex(heroIndex)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Search Overlay Modal */}
      {isSearchOpen && (
        <div
          className="phs-modal-backdrop phs-modal-backdrop--search"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setIsSearchOpen(false);
              resumeTimer();
            }
          }}
        >
          <div className="phs-search-modal" role="dialog" aria-modal="true" aria-label="Rechercher un projet">
            <div className="phs-search-modal__bar">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher un projet, client, pays ou service..."
              />
              <button
                type="button"
                className="phs-esc-btn"
                onClick={() => {
                  setIsSearchOpen(false);
                  resumeTimer();
                }}
              >
                ESC
              </button>
            </div>

            <div className="phs-search-modal__results custom-scroll">
              {filteredSearchProjects.length === 0 ? (
                <p className="phs-search-modal__empty">
                  Aucun projet trouvé pour &ldquo;{searchQuery}&rdquo;
                </p>
              ) : (
                filteredSearchProjects.map((item) => {
                  const originalIdx = projects.findIndex((p) => p.id === item.id);
                  return (
                    <button
                      type="button"
                      key={item.id}
                      className="phs-search-item"
                      onClick={() => {
                        setIsSearchOpen(false);
                        resumeTimer();
                        if (originalIdx >= 0) goToSlide(originalIdx, null);
                      }}
                    >
                      <div className="phs-search-item__left">
                        <img src={item.image} alt={item.title} />
                        <div>
                          <p className="phs-search-item__meta">
                            {item.service} &middot; {item.country}
                          </p>
                          <p className="phs-search-item__title">{item.title}</p>
                        </div>
                      </div>
                      <span className="phs-search-item__num">{formatIndex(originalIdx)}</span>
                    </button>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}

      {/* Glassmorphic Project Detail Modal */}
      {isDetailOpen && (
        <div
          className="phs-modal-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setIsDetailOpen(false);
              resumeTimer();
            }
          }}
        >
          <div
            className="phs-detail-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="phsModalTitle"
          >
            <div className="phs-detail-modal__media">
              <img src={activeProject.image} alt={activeProject.title} />
              <div className="phs-detail-modal__media-fade" />
              <span className="phs-detail-modal__badge">{activeProject.service}</span>
            </div>

            <div className="phs-detail-modal__body custom-scroll">
              <div>
                <div className="phs-detail-modal__head">
                  <div>
                    <div className="phs-accent-bar" />
                    <p className="phs-detail-modal__region">{activeProject.country}</p>
                    <h3 id="phsModalTitle" className="phs-detail-modal__title">
                      {activeProject.title}
                    </h3>
                  </div>

                  <button
                    type="button"
                    className="phs-modal-close"
                    aria-label="Fermer la fiche"
                    onClick={() => {
                      setIsDetailOpen(false);
                      resumeTimer();
                    }}
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  </button>
                </div>

                <p className="phs-detail-modal__lead">{activeProject.excerpt}</p>

                <div className="phs-detail-modal__grid">
                  <div>
                    <span>Client</span>
                    <strong>{activeProject.client}</strong>
                  </div>
                  <div>
                    <span>Marché</span>
                    <strong>{activeProject.country}</strong>
                  </div>
                  <div>
                    <span>Année</span>
                    <strong>{activeProject.year}</strong>
                  </div>
                </div>

                <div className="phs-detail-modal__story">
                  <p className="phs-detail-modal__story-label">Points clés du projet</p>
                  <ul>
                    {activeProject.description.map((paragraph, idx) => (
                      <li key={idx}>
                        <span className="phs-bullet" />
                        <span>{paragraph}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="phs-detail-modal__footer">
                <button
                  type="button"
                  className="phs-modal-save-btn"
                  onClick={() => toggleBookmark(activeProject)}
                >
                  {isSaved ? 'Enregistré ✓' : 'Sauvegarder'}
                </button>
                <Link
                  to={`/realisations/${activeProject.slug}`}
                  className="phs-modal-link-btn"
                  onClick={() => setIsDetailOpen(false)}
                >
                  Voir l’étude complète
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Non-blocking Toast Banner */}
      <div className={cn('phs-toast', toastMessage && 'is-visible')} role="status" aria-live="polite">
        <span className="phs-toast__dot" />
        <span>{toastMessage}</span>
      </div>
    </section>
  );
}
