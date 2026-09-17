import React from 'react';
import { Link } from 'react-router-dom';
import { BRAND_LOGO_URL } from '../../data/content';

const WORDMARK_URL = "/headerTextAvenor.png";


interface LogoProps {
  className?: string;
  size?: 'sm' | 'md';
}

export function Logo({ className = '', size = 'md' }: LogoProps) {
  const markSize = size === 'sm' ? 'h-10 w-10' : 'h-12 w-12 sm:h-14 sm:w-14';
  const wordmarkSize = size === 'sm' ? 'h-8' : 'h-10 sm:h-12';

  return (
    <Link
      to="/"
      className={`group flex items-center gap-3 ${className}`}
      aria-label="Avenor Apparel — home">
      
      <img
        src={BRAND_LOGO_URL}
        alt=""
        className={`${markSize} shrink-0 object-contain`} />
      
      <img
        src={WORDMARK_URL}
        alt=""
        className={`${wordmarkSize} w-auto shrink-0 object-contain contrast-[1.18] saturate-[1.08] [image-rendering:-webkit-optimize-contrast] transition-opacity duration-200 ease-brand group-hover:opacity-80`} />
      
    </Link>);

}