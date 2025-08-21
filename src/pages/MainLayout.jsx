import React from 'react';
import Header from '../components/Header.jsx';
import HeroSection from '../components/HeroSection.jsx';
import WhyChooseUs from '../components/WhyChooseUs.jsx';
import ApproachCards from '../components/ApproachCards.jsx';
import PricingSection from '../components/PricingSection.jsx';
import ProjectShowcase from '../components/ProjectShowcase.jsx';
import TestimonialSection from '../components/TestimonialSection.jsx';
import ContactFooter from '../components/ContactFooter.jsx';

export default function MainLayout() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <WhyChooseUs />
        <ApproachCards />
        <PricingSection />
        <ProjectShowcase />
        <TestimonialSection />
      </main>
      <ContactFooter />
    </>
  );
}
