'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Card } from '@/components/ui/card';

const services = [
  {
    title: 'AWS Services',
    image: '/AW.jpg',
    description:
      'From setup to optimization, we manage your AWS infrastructure with precision—ensuring reliability, cost-effectiveness, and full alignment with your business objectives.',
  },
  {
    title: 'Business Consultation',
    image: '/Consult.jpg',
    description:
      'Our team of experts works closely with you to understand your business goals and challenges, offering tailored tech strategies that drive growth, efficiency, and digital transformation.',
  },
  {
    title: 'Professional Services',
    image: '/Prof.jpg',
    description:
      'Our on-demand professional services give you access to specialized IT expertise—whether you need infrastructure setup, system upgrades, or cloud integration—delivered with reliability and care.',
  },
  {
    title: 'AI Solutions',
    image: '/AI.jpg',
    description:
      'We help you harness the power of Artificial Intelligence to automate tasks, generate insights, and enhance decision-making—so your business stays agile, efficient, and ahead of the curve.',
  },
  {
    title: 'Cloud Migration',
    image: '/Migration.jpg',
    description:
      "Seamlessly transition to the cloud with AI Sharq's migration services. Our cloud-based technology ensures efficient data transfer, minimal downtime, optimized infrastructure, and scalable solutions for sustainable business expansion.",
  },
  {
    title: 'Data Security & Support',
    image: '/Data.jpg',
    description:
      'We provide continuous security monitoring, threat detection, and 24/7 support to ensure your data is protected and your systems run smoothly—so you can focus on what matters most.',
  },
];

export default function ServicesSection() {
  return (
    <section className="w-full bg-slate-50 py-16">
      <div className="max-w-7xl mx-auto px-6 md:px-4">
        {/* Header */}
        <div className="text-center mb-10">
          <h3 className="text-2xl md:text-3xl text-black font-bold">
            Our Services
          </h3>
          <h2 className="mt-2 text-base font-bold text-slate-700">
            Cloud Services That Empower Your Business
          </h2>
          <p className="mt-2 text-sm text-slate-500 max-w-2xl mx-auto">
            From seamless migration to secure infrastructure and AI-ready
            platforms, we simplify tech so you can focus on growth.
          </p>
        </div>

        {/* Pure Tailwind alternating 45/55 grid (approx 5/7 split on 12-col grid) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {services.map((service, idx) => {
            const rowIndex = Math.floor(idx / 2);
            const isLeft = idx % 2 === 0;
            const isNarrow = (rowIndex % 2 === 0 && isLeft) || (rowIndex % 2 === 1 && !isLeft);

            return (
              <div
                key={service.title}
                className={`group w-full ${
                  isNarrow ? 'md:col-span-5' : 'md:col-span-7'
                }`}
              >
                <ServiceCard service={service} />
              </div>
            );
          })}
        </div>

        {/* See more */}
        <div className="mt-8">
          <Link
            href="/Services"
            className="text-sm font-medium text-sky-500 hover:underline inline-flex items-center"
          >
            See More
            <ArrowUpRight className="ml-1.5 w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* Card component */
function ServiceCard({ service }) {
  return (
    <Card
      className="relative overflow-hidden rounded-xl cursor-pointer h-72 sm:h-80 md:h-[400px] border-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
      tabIndex={0}
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src={service.image}
          alt={service.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105 group-focus:scale-105 rounded-xl"
          sizes="(max-width: 768px) 100vw, 55vw"
        />
      </div>

      {/* Darker scrim on mobile for readability; softer bottom gradient on desktop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-slate-950/75 sm:bg-transparent sm:bg-gradient-to-t sm:from-slate-900/70 sm:via-slate-900/20 sm:to-slate-900/40 transition-opacity duration-300 rounded-xl"
      />

      {/* Sky-blue transition on hover/focus (desktop) */}
      <div
        aria-hidden="true"
        className="hidden sm:block absolute inset-0 bg-sky-400/0 group-hover:bg-sky-400/95 group-focus:bg-sky-400/95 transition-colors duration-300 pointer-events-none rounded-xl"
      />

      {/* Default Title (desktop only before hover) */}
      <div className="absolute top-5 left-5 z-20 hidden sm:block group-hover:opacity-0 group-focus:opacity-0 transition-opacity duration-150">
        <h4 className="text-white text-xl font-semibold drop-shadow-md">
          {service.title}
        </h4>
      </div>

      {/* Content - Always visible on mobile, appears on hover/focus on desktop */}
      <div className="absolute inset-0 z-30 p-6 flex flex-col justify-between opacity-100 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus:opacity-100 transition-all duration-300">
        <div>
          <h4 className="text-white text-2xl sm:text-xl font-semibold mb-3">
            {service.title}
          </h4>
          <p className="text-slate-100 sm:text-white text-sm sm:text-base leading-relaxed">
            {service.description}
          </p>
        </div>

        <div>
          <Link
            href="/Services"
            className="inline-flex items-center text-white font-medium hover:underline"
            aria-label={`Learn more about ${service.title}`}
          >
            Learn More
            <ArrowUpRight className="ml-1.5 w-4 h-4" />
          </Link>
        </div>
      </div>
    </Card>
  );
}