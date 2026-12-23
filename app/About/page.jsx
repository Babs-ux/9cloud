'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ShieldUser, HeartHandshake, BrainCog, User } from 'lucide-react';


import WhyChooseUs from '@/components/WhyChooseUs'; 
import CTASection from '@/components/CTA';
import Footer from '@/components/Footer';

export default function AboutUs() {
  const galleryImages = [
    '/work1.jpg',
    '/work2.jpg',
    '/work3.jpg',
    '/work4.jpg',
  ];

  const values = [
    {
      title: 'Integrity & Trust',
      text: 'We build trust through transparency, reliability, and a commitment to doing what’s right always.',
      icon: <HeartHandshake className="w-7 h-7 text-sky-400 mb-2" />
      
    },
    {
      title: 'Customer Obsession',
      text: 'We prioritize customer success relentlessly, delivering tailored cloud solutions that exceed expectations and foster lasting trust.',
      icon: <User className="w-7 h-7 text-sky-400 mb-2" />

    },
    {
      title: 'Innovate to Scale',
      text: 'We innovate with purpose, building scalable, future-ready systems that empower businesses to adapt, grow, and excel.',
      icon: <BrainCog className="w-7 h-7 text-sky-400 mb-2" />
    },
    {
      title: 'Security by Design',
      text: 'We embed security from the start, safeguarding data and systems with proactive, resilient, and compliant cloud practices.',
      icon: <ShieldUser className="w-7 h-7 text-sky-400 mb-2" />
    },
  ];

  return (
    <div className="text-slate-800">
      {/* HERO */}
      <header className=" bg-white pt-4 pb-4 sm:pt-28 mt-20 mb-10 sm:pb-24">
        <div className="max-w-5xl mx-auto px-6 md:px-8 text-center">
          
          <div className="pointer-events-none absolute inset-x-0 top-8 md:top-10 opacity-40">
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900">
            About Us
          </h1>

          <p className="mt-6 text-base sm:text-lg md:text-xl text-slate-600 leading-relaxed max-w-3xl mx-auto">
            We are a cloud-first team helping businesses move faster, become more resilient, and build the future with practical,
            secure cloud solutions. Our focus is on outcomes — performance, cost efficiency, and long-term agility.
          </p>
        </div>
      </header>


      <main className="max-w-[1400px] bg-white/90 mx-auto px-8 md:px-12 space-y-16 md:mb-16 sm:mb-6">
        {/* Who We Are */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:mb-20 sm:mb-7 gap-4 items-center">
          <div className='lg:mt-[-100px]'>
            <h2 className="text-2xl font-bold text-black ">Who we are</h2>
            <p className="mt-4 text-slate-600 leading-relaxed">
              9Cloud is a forward-thinking cloud solutions provider dedicated to empowering small <br /> and medium-sized businesses (SMBs) with modern, secure, and scalable technology. <br />
              We specialize in cloud migration, managed IT services on AWS, and cutting-edge Generative AI integrations.
            </p>
          </div>

          <div className="relative h-60 sm:h-72 md:h-80 rounded-xl overflow-hidden shadow">
            <Image
              src="/work1.jpg"
              alt="Team working together"
              fill
              style={{ objectFit: 'cover' }}
              priority
            />
          </div>
        </section>

        {/* What We Do Section */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:mt-20 sm:mt-8 items-center">
          <div className="grid grid-cols-2 gap-4 w-78 md:w-90 mx-auto">
            {/* Left column: taller images */}
            <div className="flex flex-col gap-4">
              <div className="relative h-36 rounded-lg overflow-hidden shadow-sm">
                <Image src={galleryImages[0]} alt="work 1" fill style={{ objectFit: 'cover' }} />
              </div>
              <div className="relative h-36 rounded-lg overflow-hidden shadow-sm">
                <Image src={galleryImages[2]} alt="work 3" fill style={{ objectFit: 'cover' }} />
              </div>
            </div>
            {/* Right column: images shifted down */}
            <div className="flex flex-col gap-4 justify-end">
              <div className="relative h-36 rounded-lg overflow-hidden shadow-sm mt-8">
                <Image src={galleryImages[1]} alt="work 2" fill style={{ objectFit: 'cover' }} />
              </div>
              <div className="relative h-36 rounded-lg overflow-hidden shadow-sm">
                <Image src={galleryImages[3]} alt="work 4" fill style={{ objectFit: 'cover' }} />
              </div>
            </div>
          </div>

          {/* Text on the right */}
          <div>
            <h3 className="text-2xl font-bold text-slate-900">What we do</h3>
            <p className="mt-4 mb-5 text-slate-600 leading-relaxed">
              We deliver end-to-end cloud solutions tailored for growing businesses from secure AWS migrations to fully managed IT services. 
              With Generative AI integration and expert strategy consulting, we help you scale faster, work smarter, and stay focused on what matters most.
            </p>

            <div className="mt-6">
              <Link href="/services" className="inline-block px-4 py-2 rounded-md bg-sky-400 text-white hover:bg-white hover:text-black hover:shadow-2xl hover:border hover:border-sky-300 transition">
                View Services
              </Link>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="pt-4">
          <WhyChooseUs />
        </section>

        {/* Vision*/}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="relative h-56 sm:h-72 md:h-80 rounded-xl overflow-hidden shadow">
            <Image src="/vision.jpg" alt="Our Vision" fill style={{ objectFit: 'cover' }} />
          </div>

          <div>
            <h3 className="text-2xl font-bold text-slate-900">Our Vision</h3>
            <p className="mt-4 text-slate-600 leading-relaxed">
              We envision a world where cloud technology empowers every company to move faster and deliver better outcomes for
              their customers. We focus on sustainable architecture, developer experience, and business impact.
            </p>

            <p className="mt-4 text-slate-600">
              By combining engineering rigor with practical strategy, we help organizations unlock new opportunities and scale responsibly.
            </p>
          </div>
        </section>

        {/* Our Values */}
        <section>
          <h3 className="text-4xl font-bold text-slate-900 text-center">Our Values</h3>
          <p className="mt-2 text-center text-xl text-slate-800 max-w-2xl mx-auto">
            Navigating Cloud Tech
          </p>
          <p className="mt-2 text-center text-slate-600 max-w-2xl mx-auto">
            expert tips and tech updates for modern businesses.
          </p>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8">
            {values.map((v, i) => (
             <div
               key={i}
               className="rounded-xl border border-sky-400 bg-white p-8 shadow-sm"
               style={{ borderWidth: '1px' }}
             >
                <div className="w-8 h-8 mt-2 rounded-full text-sky-400 flex items-center justify-center shrink-0">
                  {v.icon}
                </div>  
                <h4 className="font-semibold mt-5 text-slate-900">{v.title}</h4>
                <p className="mt-6 text-slate-600 text-sm leading-relaxed">{v.text}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      {/* CTA Section (imported) */}
        <CTASection />

      {/* Footer (imported) */}
      <Footer />
    </div>
  );
}
