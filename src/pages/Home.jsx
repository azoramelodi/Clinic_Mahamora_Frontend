import React from 'react';
import Hero from '../components/home/Hero';
import AboutPreview from '../components/home/AboutPreview';
import ServicePreview from '../components/home/ServicePreview';
import ProductPreview from '../components/home/ProductPreview';
import Testimonial from '../components/home/Testimonial';
import DoctorSection from '../components/home/DoctorSection';
import CTA from '../components/home/CTA';

const Home = () => {
  return (
    <>
      <Hero />
      <AboutPreview />
      <ServicePreview />
      <ProductPreview />
      <DoctorSection />
      <Testimonial />
      <CTA />
    </>
  );
};

export default Home;
