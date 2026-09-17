import React from 'react';
import { Hero } from '../components/home/Hero';
import { BrandLogos } from '../components/home/BrandLogos';
import { QualitySection } from '../components/home/QualitySection';
import { WhyChooseUs } from '../components/home/WhyChooseUs';
import { BrandsSection } from '../components/home/BrandsSection';
import { GalleryPreview } from '../components/home/GalleryPreview';
import { GoogleReviews } from '../components/home/GoogleReviews';
import { CtaBanner } from '../components/home/CtaBanner';

export function Home() {
  return (
    <>
      <Hero />
      <BrandLogos />
      <QualitySection />
      <WhyChooseUs />
      <BrandsSection />
      <GalleryPreview />
      <GoogleReviews />
      <CtaBanner />
    </>);

}