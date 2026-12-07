import { useEffect, useState } from 'react';
import { testimonials } from '../../data/testimonials';
import { cn } from '../../utils/cn';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { Icon } from '../ui/Icon';
import { SectionHeader } from '../ui/SectionHeader';
import './TestimonialSlider.scss';

export function TestimonialSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || isPaused) return;

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % testimonials.length);
    }, 7200);

    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, isPaused]);

  const goTo = (index: number) => {
    setActiveIndex((index + testimonials.length) % testimonials.length);
  };

  return (
    <section id="temoignages" className="section section--light testimonials-section">
      <div className="container">
        <SectionHeader
          align="center"
          eyebrow="Témoignages"
          title="Ils racontent leur expérience AOS"
          subtitle="La confiance se construit dans l’exécution. Découvrez ce que nos clients disent de leur collaboration avec nos équipes."
        />

        <div
          className="testimonial-shell"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={() => setIsPaused(false)}
        >
          <div className="testimonial-viewport">
            <div
              className="testimonial-track"
              style={{ transform: `translate3d(-${activeIndex * 100}%, 0, 0)` }}
            >
              {testimonials.map((testimonial, index) => (
                <figure
                  className={cn('testimonial-slide', index === activeIndex && 'is-active')}
                  key={testimonial.author}
                  aria-hidden={index !== activeIndex}
                >
                  <span className="testimonial-slide__mark" aria-hidden="true">
                    <Icon name="quote" size={46} />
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
              ))}
            </div>
          </div>

          <div className="testimonial-controls">
            <button
              type="button"
              className="testimonial-arrow"
              onClick={() => goTo(activeIndex - 1)}
              aria-label="Témoignage précédent"
            >
              <Icon name="arrow-left" size={18} />
            </button>

            <div className="testimonial-dots" role="tablist" aria-label="Sélectionner un témoignage">
              {testimonials.map((testimonial, index) => (
                <button
                  key={testimonial.author}
                  type="button"
                  className={cn('testimonial-dot', index === activeIndex && 'is-active')}
                  role="tab"
                  aria-selected={index === activeIndex}
                  aria-label={`Témoignage ${index + 1} — ${testimonial.author}`}
                  onClick={() => goTo(index)}
                />
              ))}
            </div>

            <span className="testimonial-count">
              {String(activeIndex + 1).padStart(2, '0')} / {String(testimonials.length).padStart(2, '0')}
            </span>

            <button
              type="button"
              className="testimonial-arrow"
              onClick={() => goTo(activeIndex + 1)}
              aria-label="Témoignage suivant"
            >
              <Icon name="arrow-right" size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
