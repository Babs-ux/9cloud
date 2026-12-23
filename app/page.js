'use client';

import React from 'react';
import { useEffect } from 'react';

//Components for Landing Page.
import Hero from "@/components/Hero";
import Features from "@/components/Features"; 
import Services from "@/components/Services";
import WhyChooseUs from '@/components/WhyChooseUs';
import Blog from '@/components/Blog';
import CTASection from '@/components/CTA';
import Footer from '@/components/Footer';

export default function HomePage() {
  useEffect(() => {
    if (window.location.hash === '#hero') {
      const el = document.getElementById('hero');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);
  return (
    <main>
      <Hero id="hero" />
      <Features />
      <Services />
      <WhyChooseUs />
      <Blog />
      <CTASection />
      <Footer />
    </main>
  );
}