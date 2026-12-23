import { useRef, useState, type CSSProperties } from 'react';
import { testimonials } from '../../data/testimonials';
import { cn } from '../../utils/cn';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { useScrollFrame } from '../../hooks/useScrollFrame';
import { Icon } from '../ui/Icon';
import { SectionHeader } from '../ui/SectionHeader';
import './TestimonialSlider.scss';

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

export function TestimonialSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const total = testimonials.length;

  useScrollFrame(() => {
    const wrap = scrollRef.current;
    if (!wrap) return;

    const rect = wrap.getBoundingClientRect();
    const distance = Math.max(1, wrap.offsetHeight - window.innerHeight);
    const progress = clamp01(-rect.top / distance);
    const index = Math.min(total - 1, Math.floor(progress * total));

    setActiveIndex((current) => (current === index ? current : index));
  }, !prefersReducedMotion);

  const goTo = (index: number) => {
    const clamped = ((index % total) + total) % total;

    if (prefersReducedMotion) {
      setActiveIndex(clamped);
      return;
    }

    const wrap = scrollRef.current;
    if (!wrap) return;

    const top = wrap.getBoundingClientRect().top + window.scrollY;
    const distance = Math.max(1, wrap.offsetHeight - window.innerHeight);
    const target = top + ((clamped + 0.5) / total) * distance;
    window.scrollTo({ top: target, behavior: 'smooth' });
  };

  return (
    <section id="temoignages" className="section section--light testimonials-section">
      <div
        className="testimonials-scroll"
        ref={scrollRef}
        style={{ '--testimonial-distance': `${total * 62}vh` } as CSSProperties}
      >
        <div className="testimonials-stage">
          <div className="container">
            <SectionHeader
              align="center"
              eyebrow="Témoignages"
              title="Ils racontent leur expérience AOS"
              subtitle="La confiance se construit dans l’exécution. Découvrez ce que nos clients disent de leur collaboration avec nos équipes."
            />

            <div className="testimonial-shell">
              <div className="testimonial-viewport">
                <div
                  className="testimonial-track"
                  style={{ transform: `translate3d(-${activeIndex * 100}%, 0, 0)` }}
                >
                  {testimonials.map((testimonial, index) => {
                    const isCurrent = prefersReducedMotion || index === activeIndex;
                    return (
                      <figure
                        className={cn('testimonial-slide', isCurrent && 'is-active')}
                        key={testimonial.author}
                        aria-hidden={!prefersReducedMotion && index !== activeIndex}
                      >
                        <span className="testimonial-slide__mark" aria-hidden="true">
                          <Icon name="quote" size={28} />
                        </span>
                        <blockquote>{testimonial.quote}</blockquote>
                        <figcaption>
                          <img src={testimonial.avatar} alt="" loading="lazy" />
                          <div>
                            <strong>{testimonial.author}</strong>
                            <span>{testimonial.role}</span>
                          </div>
                        </figcaption>
                      </figure>
                    );
                  })}
                </div>
              </div>

              <div className="testimonial-controls">
                <button
                  type="button"
                  className="testimonial-arrow"
                  onClick={() => goTo(activeIndex - 1)}
                  aria-label="Témoignage précédent"
                >
                  <Icon name="arrow-left" size={16} />
                </button>

                <div className="testimonial-dots" role="tablist" aria-label="Sélectionner un témoignage">
                  {testimonials.map((testimonial, index) => (
                    <button
                      key={testimonial.author}
                      type="button"
                      className={cn('testimonial-dot', index === activeIndex && 'is-active')}
                      role="tab"
                      aria-selected={index === activeIndex}
                      aria-label={`Témoignage ${index + 1} - ${testimonial.author}`}
                      onClick={() => goTo(index)}
                    />
                  ))}
                </div>

                <span className="testimonial-count">
                  {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                </span>

                <button
                  type="button"
                  className="testimonial-arrow"
                  onClick={() => goTo(activeIndex + 1)}
                  aria-label="Témoignage suivant"
                >
                  <Icon name="arrow-right" size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
