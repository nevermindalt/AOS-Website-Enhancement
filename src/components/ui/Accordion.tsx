import { useState } from 'react';
import { cn } from '../../utils/cn';
import { Icon } from './Icon';
import type { FaqItem } from '../../types';
import './Accordion.scss';

interface AccordionProps {
  items: FaqItem[];
  initialOpen?: number | null;
  className?: string;
}

export function Accordion({ items, initialOpen = null, className }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(initialOpen);

  return (
    <div className={cn('accordion', className)}>
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const triggerId = `faq-trigger-${index}`;
        const panelId = `faq-panel-${index}`;

        return (
          <div className={cn('accordion__item', isOpen && 'is-open')} key={item.question}>
            <h3 className="accordion__heading">
              <button
                type="button"
                className="accordion__trigger"
                id={triggerId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
              >
                <span className="accordion__number">{String(index + 1).padStart(2, '0')}</span>
                <span className="accordion__question">{item.question}</span>
                <span className="accordion__icon" aria-hidden="true">
                  <Icon name="chevron-down" size={18} />
                </span>
              </button>
            </h3>
            <div
              className="accordion__panel"
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              aria-hidden={!isOpen}
            >
              <div className="accordion__panel-inner">
                <p>{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
