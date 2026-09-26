import React from 'react';
import { Link } from 'react-router-dom';
import { BRAND_LOGO_URL } from '../../data/content';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md';
}

export function Logo({ className = '', size = 'md' }: LogoProps) {
  const markSize = size === 'sm' ? 'h-10 w-10' : 'h-11 w-11 sm:h-14 sm:w-14';
  const nameSize =
    size === 'sm' ?
      'text-[1.125rem]' :
      'text-[1.0625rem] sm:text-[1.5rem]';
  const suffixSize =
    size === 'sm' ?
      'text-[0.5rem]' :
      'text-[0.5625rem] sm:text-[0.6875rem]';

  return (
    <Link
      to="/"
      className={`group flex items-center gap-3 ${className}`}
      aria-label="Avenor Apparel (PVT) LTD — home">

      <img
        src={BRAND_LOGO_URL}
        alt=""
        className={`${markSize} shrink-0 object-contain`} />

      <span className="flex flex-col items-center leading-none">
        <span
          className={`whitespace-nowrap font-brand ${nameSize} font-semibold uppercase leading-none tracking-[0.1em] text-gold-400 transition-colors duration-200 ease-brand group-hover:text-gold-300`}>

          Avenor Apparel
        </span>
        <span
          className={`mt-1.5 whitespace-nowrap font-brand ${suffixSize} font-medium uppercase leading-none tracking-[0.34em] text-gold-400/85 transition-colors duration-200 ease-brand group-hover:text-gold-300/85`}>

          <span style={{ color: "#f8f6f1" }} className="-mr-[0.34em] whitespace-nowrap">(PVT)&nbsp;LTD</span>
        </span>
      </span>
    </Link>);

}