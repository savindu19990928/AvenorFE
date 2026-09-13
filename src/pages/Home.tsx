import React from 'react';
import { Hero } from '../components/home/Hero';
import { QualitySection } from '../components/home/QualitySection';
import { WhyChooseUs } from '../components/home/WhyChooseUs';
import { BrandsSection } from '../components/home/BrandsSection';
import { ProcessSection } from '../components/home/ProcessSection';
import { GalleryPreview } from '../components/home/GalleryPreview';
import { CtaBanner } from '../components/home/CtaBanner';

export function Home() {
  return (
    <>
      <Hero />
      <QualitySection />
      <WhyChooseUs />
      <BrandsSection />
      <ProcessSection />
      <GalleryPreview />
      <CtaBanner />
    </>);

}