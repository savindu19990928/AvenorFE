import React from 'react';
import type { BrandInfo } from '../../data/content';

interface BrandMarkProps {
  brand: BrandInfo;
  tone?: 'light' | 'dark';
  size?: 'sm' | 'lg';
}

/**
 * Renders the brand logo once one is supplied, and a single-letter monogram
 * until then.
 */
export function BrandMark({ brand, tone = 'light', size = 'sm' }: BrandMarkProps) {
  const box = size === 'lg' ? 'h-20 w-20' : 'h-14 w-14';
  const type = size === 'lg' ? 'text-3xl' : 'text-xl';

  if (brand.logo) {
    return (
      <span
        className={[
        box,
        'flex shrink-0 items-center justify-center rounded-sm border border-gold-400/30 bg-navy-900 p-2'].
        join(' ')}>
        
        <img
          src={brand.logo}
          alt={`${brand.name} logo`}
          className="h-full w-full object-contain" />
        
      </span>);

  }

  return (
    <span
      className={[
      box,
      'flex shrink-0 items-center justify-center rounded-sm border',
      tone === 'dark' ?
      'border-gold-400/40 bg-navy-800 text-gold-400' :
      'border-navy-800/15 bg-white text-navy-800'].
      join(' ')}
      aria-hidden="true">
      
      <span className={`font-brand ${type} font-semibold`}>{brand.monogram}</span>
    </span>);

}