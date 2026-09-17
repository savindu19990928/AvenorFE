import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PlusIcon } from 'lucide-react';
import type { Faq } from '../../types/api';

interface FaqListProps {
  faqs: Faq[];
}

export function FaqList({ faqs }: FaqListProps) {
  const [openId, setOpenId] = useState<number | null>(faqs[0]?.id ?? null);

  return (
    <ul className="divide-y divide-navy-800/10 border-y border-navy-800/10">
      {faqs.map((faq) => {
        const isOpen = openId === faq.id;
        return (
          <li key={faq.id}>
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : faq.id)}
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${faq.id}`}
              className="flex w-full items-start justify-between gap-6 py-5 text-left">
              
              <span className="font-display text-xl font-medium text-navy-900">
                {faq.question}
              </span>
              <PlusIcon
                className={[
                'mt-1 h-5 w-5 shrink-0 text-gold-600 transition-transform duration-200 ease-brand',
                isOpen ? 'rotate-45' : 'rotate-0'].
                join(' ')}
                aria-hidden="true" />
              
            </button>
            <AnimatePresence initial={false}>
              {isOpen ?
              <motion.div
                id={`faq-panel-${faq.id}`}
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                className="overflow-hidden">
                
                  <p className="max-w-2xl pb-6 pr-10 text-[0.9375rem] leading-relaxed text-navy-700/80">
                    {faq.answer}
                  </p>
                </motion.div> :
              null}
            </AnimatePresence>
          </li>);

      })}
    </ul>);

}