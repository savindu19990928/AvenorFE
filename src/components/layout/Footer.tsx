import React from 'react';
import { Link } from 'react-router-dom';
import { MailIcon, MapPinIcon, PhoneIcon } from 'lucide-react';
import { BRAND_LOGO_URL, brands, contactDetails, navLinks } from '../../data/content';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy-950 text-cream">
      <div className="mx-auto max-w-container px-6 py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <div className="flex items-center gap-3">
              <img src={BRAND_LOGO_URL} alt="" className="h-11 w-11 object-contain" />
              <span className="flex flex-col leading-none">
                <span className="font-display text-xl font-semibold uppercase tracking-[0.2em] text-gold-400">
                  Avenor
                </span>
                <span className="mt-1 text-[0.5625rem] font-medium uppercase tracking-[0.32em] text-cream/60">
                  Apparel Pvt Ltd
                </span>
              </span>
            </div>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-cream/65">
              A garment manufacturer built around quality: Japanese sewing lines,
              premium cotton yarn and Italian printing inks, delivered on time
              through our Zevora and Gemora brands.
            </p>
          </div>

          <nav aria-label="Footer">
            <h2 className="text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-gold-400">
              Explore
            </h2>
            <ul className="mt-5 space-y-3">
              {navLinks.map((link) =>
              <li key={link.to}>
                  <Link
                  to={link.to}
                  className="text-sm text-cream/70 transition-colors duration-200 ease-brand hover:text-gold-300">
                  
                    {link.label}
                  </Link>
                </li>
              )}
            </ul>
          </nav>

          <div>
            <h2 className="text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-gold-400">
              Our brands
            </h2>
            <ul className="mt-5 space-y-4">
              {brands.map((brand) =>
              <li key={brand.slug}>
                  <Link
                  to="/brands"
                  className="block text-sm font-medium text-cream/85 transition-colors duration-200 ease-brand hover:text-gold-300">
                  
                    {brand.name}
                  </Link>
                  <span className="mt-1 block text-xs text-cream/55">
                    {brand.tagline}
                  </span>
                </li>
              )}
            </ul>
          </div>

          <div>
            <h2 className="text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-gold-400">
              Contact
            </h2>
            <ul className="mt-5 space-y-4 text-sm text-cream/70">
              <li className="flex gap-3">
                <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold-400/80" aria-hidden="true" />
                <span>{contactDetails.address}</span>
              </li>
              <li className="flex gap-3">
                <PhoneIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold-400/80" aria-hidden="true" />
                <a
                  href={contactDetails.phoneHref}
                  className="transition-colors duration-200 ease-brand hover:text-gold-300">
                  
                  {contactDetails.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <MailIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold-400/80" aria-hidden="true" />
                <a
                  href={`mailto:${contactDetails.email}`}
                  className="transition-colors duration-200 ease-brand hover:text-gold-300">
                  
                  {contactDetails.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="mx-auto flex max-w-container flex-col gap-2 px-6 py-6 text-xs text-cream/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {contactDetails.companyName}. All rights reserved.
          </p>
          <p className="uppercase tracking-[0.18em]">
            Zevora Apparel · Gemora Apparel
          </p>
        </div>
      </div>
    </footer>);

}