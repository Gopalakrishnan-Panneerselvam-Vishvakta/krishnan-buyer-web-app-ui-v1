'use client';

import { useCallback, useRef, useState, type KeyboardEvent } from 'react';
import { useCategorySectionVariant } from '../category-section-variant';
import { CategorySectionFrame } from './CategorySectionFrame';
import { CategorySectionHeader } from './CategorySectionHeader';
import type { FaqSection } from '@/lib/bff/catalogue/types';

function faqTriggerId(sectionId: string, index: number): string {
  return `${sectionId}-faq-trigger-${index}`;
}

function faqAnswerId(sectionId: string, index: number): string {
  return `${sectionId}-faq-answer-${index}`;
}

function FaqAccordionItem({
  sectionId,
  index,
  question,
  answer,
  open,
  onToggle,
  triggerRef,
  onTriggerKeyDown,
}: {
  sectionId: string;
  index: number;
  question: string;
  answer: string;
  open: boolean;
  onToggle: () => void;
  triggerRef: (el: HTMLButtonElement | null) => void;
  onTriggerKeyDown: (event: KeyboardEvent<HTMLButtonElement>, index: number) => void;
}) {
  const triggerId = faqTriggerId(sectionId, index);
  const answerId = faqAnswerId(sectionId, index);

  return (
    <div className="category-faq-item border-b border-slate-200/90 last:border-b-0">
      <button
        ref={triggerRef}
        type="button"
        id={triggerId}
        aria-expanded={open}
        aria-controls={answerId}
        className="category-faq-item__trigger category-interactive-focus flex w-full items-start justify-between gap-3 py-3.5 text-left text-sm font-semibold text-slate-900 sm:py-4"
        onClick={onToggle}
        onKeyDown={(event) => onTriggerKeyDown(event, index)}
      >
        <span>{question}</span>
        <span
          aria-hidden
          className={`mt-0.5 shrink-0 text-slate-400 transition ${open ? 'rotate-180' : ''}`}
        >
          ▾
        </span>
      </button>
      <div
        id={answerId}
        role="region"
        aria-labelledby={triggerId}
        hidden={!open}
      >
        {open ? (
          <p className="pb-3.5 text-sm leading-relaxed text-slate-600 sm:pb-4">{answer}</p>
        ) : null}
      </div>
    </div>
  );
}

function FaqAccordionList({ sectionId, items }: { sectionId: string; items: FaqSection['items'] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const focusTrigger = useCallback((index: number) => {
    const el = triggerRefs.current[index];
    el?.focus();
  }, []);

  const onTriggerKeyDown = useCallback(
    (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
      const last = items.length - 1;
      switch (event.key) {
        case 'ArrowDown':
          event.preventDefault();
          focusTrigger(index < last ? index + 1 : 0);
          break;
        case 'ArrowUp':
          event.preventDefault();
          focusTrigger(index > 0 ? index - 1 : last);
          break;
        case 'Home':
          event.preventDefault();
          focusTrigger(0);
          break;
        case 'End':
          event.preventDefault();
          focusTrigger(last);
          break;
        default:
          break;
      }
    },
    [focusTrigger, items.length],
  );

  return (
    <div className="category-section-faq mt-4 border-t border-slate-200/90" role="presentation">
      {items.map((item, index) => (
        <FaqAccordionItem
          key={item.question}
          sectionId={sectionId}
          index={index}
          question={item.question}
          answer={item.answer}
          open={openIndex === index}
          onToggle={() => setOpenIndex((current) => (current === index ? null : index))}
          triggerRef={(el) => {
            triggerRefs.current[index] = el;
          }}
          onTriggerKeyDown={onTriggerKeyDown}
        />
      ))}
    </div>
  );
}

export function FaqSectionView({ section }: { section: FaqSection }) {
  const variant = useCategorySectionVariant();
  if (section.items.length === 0) return null;

  const isFooter = variant === 'plp-footer';

  return (
    <CategorySectionFrame sectionId={section.id}>
      <CategorySectionHeader sectionId={section.id} title={section.title} subtitle={section.subtitle} />
      {isFooter ? (
        <FaqAccordionList sectionId={section.id} items={section.items} />
      ) : (
        <dl className="mt-4 divide-y divide-slate-200 rounded-xl bg-white px-5 shadow-sm ring-1 ring-black/5">
          {section.items.map((item) => (
            <div key={item.question} className="py-4">
              <dt className="text-sm font-semibold text-slate-900">{item.question}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-slate-600">{item.answer}</dd>
            </div>
          ))}
        </dl>
      )}
    </CategorySectionFrame>
  );
}
