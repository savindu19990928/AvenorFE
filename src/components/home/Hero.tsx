import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRightIcon } from 'lucide-react';
import { ButtonLink } from '../ui/Button';
import { IMAGES } from '../../data/content';

const ease = [0.23, 1, 0.32, 1] as const;

export function Hero() {
  return (
    <section className="bg-navy-900 text-cream">
      <div className="mx-auto grid max-w-container items-center gap-12 px-6 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-24">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, ease }}
            className="font-brand text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-gold-400">
            
            Avenor Apparel PVT (LTD)
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.05, ease }}
            className="mt-5 font-display text-[2.75rem] font-medium leading-[1.04] tracking-tight sm:text-6xl lg:text-[4.25rem]">
            
            Apparel built around
            <br />
            quality, consistency
            <br />
            <span className="text-gold-400">and your needs.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1, ease }}
            className="mt-7 max-w-xl text-base leading-relaxed text-navy-100/80 sm:text-lg">
            
            Through our three brands —{' '}
            <span className="text-cream">Zevora Apparel</span>,{' '}
            <span className="text-cream">Gemora Clothing</span> and{' '}
            <span className="text-cream">Mahsa.Ts</span> — we bring together
            promotional apparel, custom T-shirts and ready-to-market fashion
            collections.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.15, ease }}
            className="mt-10 flex flex-wrap items-center gap-4">
            
            <ButtonLink to="/contact">
              Contact Us
              <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink to="/gallery" variant="outlineLight">
              View our work
            </ButtonLink>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3, delay: 0.08, ease }}
          className="overflow-hidden rounded-sm border border-cream/10 shadow-panel">
          
          <img
            src={IMAGES.hero}
            alt="Folded premium cotton t-shirts beside a navy tee on a hanger"
            className="h-[320px] w-full object-cover sm:h-[420px] lg:h-[520px]" />
          
        </motion.div>
      </div>
    </section>);

}