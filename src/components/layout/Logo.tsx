import React from 'react';
import { Link } from 'react-router-dom';
import { BRAND_LOGO_URL } from '../../data/content';

const WORDMARK_URL = "/headerTextAvenor.png";


interface LogoProps {
  className?: string;
  size?: 'sm' | 'md';
}

export function Logo({ className = '', size = 'md' }: LogoProps) {
  const markSize = size === 'sm' ? 'h-8 w-8' : 'h-10 w-10 sm:h-11 sm:w-11';
  const wordmarkSize = size === 'sm' ? 'h-6' : 'h-7 sm:h-8';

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
        className={`${wordmarkSize} w-auto shrink-0 object-contain transition-opacity duration-200 ease-brand group-hover:opacity-80`} />
      
    </Link>);

}