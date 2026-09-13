import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PlusIcon } from 'lucide-react';
import { faqs } from '../../data/content';

export function FaqList() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <ul className="divide-y divide-navy-800/10 border-y border-navy-800/10">
      {faqs.map((faq, index) => {
        const isOpen = openIndex === index;
        return (
          <li key={faq.question}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : index)}
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${index}`}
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
                id={`faq-panel-${index}`}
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