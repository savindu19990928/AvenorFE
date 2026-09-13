import React from 'react';
import { Link } from 'react-router-dom';

type Variant = 'primary' | 'dark' | 'outlineLight' | 'outlineDark';

const base =
'inline-flex items-center justify-center gap-2 rounded-sm px-6 py-3 text-[0.8125rem] font-semibold uppercase tracking-[0.14em] transition-[background-color,color,border-color,transform] duration-200 ease-brand';

const variants: Record<Variant, string> = {
  primary:
  'bg-gold-400 text-navy-900 hover:bg-gold-300 active:translate-y-px',
  dark: 'bg-navy-900 text-cream hover:bg-navy-800 active:translate-y-px',
  outlineLight:
  'border border-cream/35 text-cream hover:border-gold-400 hover:text-gold-300 active:translate-y-px',
  outlineDark:
  'border border-navy-800/25 text-navy-800 hover:border-navy-800 hover:bg-navy-800 hover:text-cream active:translate-y-px'
};

interface CommonProps {
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
}

export function ButtonLink({
  to,
  children,
  variant = 'primary',
  className = ''
}: CommonProps & {to: string;}) {
  return (
    <Link to={to} className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </Link>);

}

export function Button({
  children,
  variant = 'primary',
  className = '',
  ...rest
}: CommonProps & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={`${base} ${variants[variant]} disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
      {...rest}>
      
      {children}
    </button>);

}