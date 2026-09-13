import React from 'react';

interface SectionHeadingProps {
  title: string;
  intro?: string;
  align?: 'left' | 'center';
  tone?: 'light' | 'dark';
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
}

export function SectionHeading({
  title,
  intro,
  align = 'left',
  tone = 'light',
  as: Tag = 'h2',
  className = ''
}: SectionHeadingProps) {
  const isDark = tone === 'dark';

  return (
    <div
      className={[
      align === 'center' ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl',
      className].
      join(' ')}>
      
      <Tag
        className={[
        'font-display font-medium leading-[1.08] tracking-tight',
        Tag === 'h1' ? 'text-4xl sm:text-5xl lg:text-6xl' : 'text-3xl sm:text-4xl lg:text-[2.75rem]',
        isDark ? 'text-cream' : 'text-navy-900'].
        join(' ')}>
        
        {title}
      </Tag>
      {intro ?
      <p
        className={[
        'mt-5 text-base sm:text-lg leading-relaxed',
        isDark ? 'text-navy-100/80' : 'text-navy-700/75'].
        join(' ')}>
        
          {intro}
        </p> :
      null}
    </div>);

}