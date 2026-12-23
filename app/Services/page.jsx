'use client';

import React from 'react';
import Image from 'next/image';
import CTASection from '@/components/CTA'; 
import Footer from '@/components/Footer'; 

// Services data
const services = [
  {
    title: 'AWS Services',
    text:
      'Our IT experts are delivering a range of IT services to our customers and alleviating technology challenges regarding core IT infrastructure. We help you establish a reliable IT infrastructure.',
    img: '/images/services/service-1.jpg',
    alt: 'AWS services illustration',
  },
  {
    title: 'Business Consultation',
    text:
      'Unlock business success through AI Sharqs consultations. Our cloud-based technology offers tailored AI strategies, data analysis, and actionable recommendations to enhance performance and drive growth.',
    img: '/images/services/service-2.jpg',
    alt: 'Business consultation meeting',
  },
  {
    title: 'AI Solutions',
    text:
      'Al Sharq Technology provides you with all cyber security services that secure your business, websites, and systems with high efficiency, raising the level of information security you have in work networks, systems, and websites.',
    img: '/images/services/service-3.jpg',
    alt: 'AI solutions concept',
  },
  {
    title: 'Cloud Migration',
    text:
      'Seamlessly transition to the cloud with AI Sharqs migration services. Our cloud-based technology ensures efficient data transfer, minimal downtime, optimized infrastructure, and scalable solutions for sustainable business expansion.',
    img: '/images/services/service-4.jpg',
    alt: 'Cloud migration illustration',
  },
  {
    title: 'Professional Services',
    text:
      'Elevate your operations via AI Sharqs professional services. Our cloud-based technology delivers expert implementation, custom integrations, training, and optimization to maximize efficiency and innovation in your enterprise.',
    img: '/images/services/service-5.jpg',
    alt: 'Professional services teamwork',
  },
  {
    title: 'Data Security & Support',
    text:
      'Fortify your assets with AI Sharqs data security and support. Our cloud-based technology provides robust encryption, real-time monitoring, compliance tools, and 24/7 assistance to safeguard information and ensure reliability.',
    img: '/images/services/service-6.jpg',
    alt: 'Data security concept',
  },
  {
    title: 'Managed Services',
    text:
      "Streamline IT management through AI Sharq's managed services. Our cloud-based technology handles monitoring, updates, performance tuning, and proactive maintenance to reduce costs and boost operational agility for your business.",
    img: '/images/services/service-7.avif',
    alt: 'Managed services operations center',
  },
];

export default function ServicesPage() {
  return (
    /* Seamless gradient background across the entire page */
    <div className="min-h-screen text-slate-800 bg-gradient-to-b from-white via-slate-50 to-slate-100">
      {/* HERO - Generous top padding for breathing room (and fixed navbars) */}
      <header className="pt-36 pb-16 md:pt-44 md:pb-24">
        <div className="max-w-7xl mx-auto px-6 md:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Services
          </h1>
          <p className="mt-5 text-base md:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Helping businesses grow with seamless cloud migration, smart management, and AI-powered solutions backed by AWS expertise.
          </p>
        </div>
      </header>

      {/* SERVICES LIST */}
      <main className="max-w-screen-xl mx-auto px-6 md:px-8 pb-24 space-y-24">
        {services.map((s, idx) => {
          const isOdd = idx % 2 === 1; // odd indices: image-left on desktop
          return (
            <section
              key={s.title}
              className={`flex flex-col md:flex-row items-center gap-8 md:gap-14 ${
                isOdd ? 'md:flex-row-reverse' : ''
              }`}
            >
              {/* TEXT */}
              <div className="md:w-1/2 w-full">
                <h3 className="text-2xl font-bold text-slate-900">{s.title}</h3>
                <p className="mt-4 text-slate-600 leading-relaxed">{s.text}</p>
              </div>

              {/* IMAGE */}
              <div className="md:w-1/2 w-full">
                <div className="relative h-48 sm:h-64 md:h-56 lg:h-72 rounded-xl overflow-hidden shadow-md bg-slate-200/50">
                  <Image
                    src={s.img}
                    alt={s.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 50vw"
                    style={{ objectFit: 'cover', objectPosition: 'center' }}
                    className="rounded-xl"
                    priority={idx < 2}
                  />
                </div>
              </div>
            </section>
          );
        })}
      </main>

      {/* CTA and Footer - Removed extra margins so they blend smoothly */}
      <div className="pt-8">
        <CTASection />
      </div>

      <footer>
        <Footer />
      </footer>
    </div>
  );
}