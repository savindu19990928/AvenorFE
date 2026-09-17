import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { MenuIcon, MessageCircleIcon, XIcon } from 'lucide-react';
import { Logo } from './Logo';
import { contactDetails, navLinks } from '../../data/content';

export function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-cream/10 bg-navy-900">
      <div className="hidden border-b border-cream/10 lg:block">
        <div className="mx-auto flex max-w-container items-center justify-between px-6 py-2 text-[0.6875rem] uppercase tracking-[0.18em] text-cream/55">
          <p>Promotional apparel · Custom T-shirts · Retail collections</p>
          <a
            href={contactDetails.whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 transition-colors duration-200 ease-brand hover:text-gold-300">
            
            <MessageCircleIcon className="h-3.5 w-3.5" aria-hidden="true" />
            WhatsApp {contactDetails.phone}
          </a>
        </div>
      </div>

      <div className="mx-auto flex max-w-container items-center justify-between gap-6 px-6 py-4">
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) =>
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === '/'}
            className={({ isActive }) =>
            [
            'relative whitespace-nowrap px-4 py-2 text-[0.8125rem] font-medium uppercase tracking-[0.14em] transition-colors duration-200 ease-brand',
            isActive ? 'text-gold-300' : 'text-cream/75 hover:text-cream'].
            join(' ')
            }>
            
              {({ isActive }) =>
            <>
                  {link.label}
                  <span
                className={[
                'absolute inset-x-4 -bottom-0.5 h-px origin-left bg-gold-400 transition-transform duration-200 ease-brand',
                isActive ? 'scale-x-100' : 'scale-x-0'].
                join(' ')}
                aria-hidden="true" />
              
                </>
            }
            </NavLink>
          )}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/contact"
            className="hidden whitespace-nowrap rounded-sm bg-gold-400 px-5 py-3 text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-navy-900 transition-colors duration-200 ease-brand hover:bg-gold-300 sm:inline-flex">
            
            Contact Us
          </Link>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-cream/20 text-cream transition-colors duration-200 ease-brand hover:border-gold-400 hover:text-gold-300 lg:hidden">
            
            {open ?
            <XIcon className="h-5 w-5" aria-hidden="true" /> :

            <MenuIcon className="h-5 w-5" aria-hidden="true" />
            }
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {open ?
        <motion.div
          id="mobile-nav"
          key="mobile-nav"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
          className="overflow-hidden border-t border-cream/10 bg-navy-900 lg:hidden">
          
            <nav aria-label="Mobile" className="mx-auto max-w-container px-6 py-3">
              {navLinks.map((link) =>
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
              [
              'block border-b border-cream/10 py-3.5 text-sm font-medium uppercase tracking-[0.14em] last:border-b-0 transition-colors duration-200 ease-brand',
              isActive ? 'text-gold-300' : 'text-cream/80'].
              join(' ')
              }>
              
                  {link.label}
                </NavLink>
            )}
              <a
              href={contactDetails.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="mt-4 mb-2 inline-flex w-full items-center justify-center gap-2 rounded-sm bg-gold-400 px-5 py-3.5 text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-navy-900">
              
                <MessageCircleIcon className="h-4 w-4" aria-hidden="true" />
                Chat on WhatsApp
              </a>
            </nav>
          </motion.div> :
        null}
      </AnimatePresence>
    </header>);

}