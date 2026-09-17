import React from 'react';
import { Link } from 'react-router-dom';
import { BRAND_LOGO_URL } from '../../data/content';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md';
}

export function Logo({ className = '', size = 'md' }: LogoProps) {
  const markSize = size === 'sm' ? 'h-8 w-8' : 'h-10 w-10 sm:h-11 sm:w-11';

  return (
    <Link
      to="/"
      className={`group flex items-center gap-3 ${className}`}
      aria-label="Avenor Apparel — home">
      
      <img
        src={BRAND_LOGO_URL}
        alt=""
        className={`${markSize} shrink-0 object-contain`} />
      
      <span className="flex flex-col leading-none">
        <span className="font-brand text-[0.9375rem] sm:text-[1.0625rem] font-semibold uppercase tracking-[0.16em] text-gold-400 transition-colors duration-200 ease-brand group-hover:text-gold-300">
          Avenor Apparel
        </span>
        <span className="mt-1.5 font-brand text-[0.5625rem] font-medium uppercase tracking-[0.3em] text-cream/55">
          PVT (LTD)
        </span>
      </span>
    </Link>);

}