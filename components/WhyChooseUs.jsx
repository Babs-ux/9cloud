'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel'; 

const slides = [
  {
    title: 'Scales with Your Success',
    copy:
      'We specialize in serving startups and small-to-mid-sized businesses with right-sized cloud solutions.',
    icon: '/icons/achievement.png',
  },
  {
    title: 'Expert-Led Support',
    copy:
      'Get direct access to cloud professionals who simplify tech and provide hands-on guidance.',
    icon: '/icons/customer.png',
  },
  {
    title: 'End-to-End Services',
    copy:
      'From cloud migration to AI integration, we provide a full suite of services tailored to you.',
    icon: '/icons/end-end.png',
  },
  {
    title: 'Reliable Security',
    copy:
      'Robust monitoring and best-practice policies to keep your infrastructure secure and compliant.',
    icon: '/icons/security.png',
  },
];

export default function WhyChooseCarousel() {
  const apiRef = useRef(null);
  const [index, setIndex] = useState(0);

 
  const handleSetApi = (api) => {
    if (!api) return;
    apiRef.current = api;

    // keep index in sync when user drags or the carousel selects
    api.on?.('select', () => {
      const sel = (typeof api.selectedScrollSnap === 'function')
        ? api.selectedScrollSnap()
        : (typeof api.selected === 'function' ? api.selected() : 0);
      setIndex(typeof sel === 'number' ? sel : 0);
    });
  };

  // helper to scroll to a slide index
  const scrollTo = (i) => {
    const api = apiRef.current;
    if (!api) return;
    if (typeof api.scrollTo === 'function') {
      api.scrollTo(i);
    } else if (typeof api.scrollToIndex === 'function') {
      api.scrollToIndex(i);
    }
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight') {
        if (apiRef.current && typeof apiRef.current.scrollNext === 'function') {
          apiRef.current.scrollNext();
        }
      }
      if (e.key === 'ArrowLeft') {
        if (apiRef.current && typeof apiRef.current.scrollPrev === 'function') {
          apiRef.current.scrollPrev();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <section className="py-14 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-8">
          <h3 className="text-black font-bold text-2xl">Why Choose 9Cloud</h3>
          <p className="text-md font-bold text-gray-400  max-w-2xl mx-auto mt-2">At 9Cloud, we deliver tailored cloud solutions
            designed around your unique business needs ensuring you get the flexibility, scalability, and expert support required to grow with confidence.</p>
          
        </div>

        <div className="relative">
          <Carousel
            className="w-full  mx-auto"
            opts={{
              align: 'start',
              loop: true,
              dragFree: true, 
            }}
            setApi={handleSetApi}
          >
            <CarouselContent>
              {slides.map((s, i) => (
                <CarouselItem
                  key={i}
                  className="px-4 basis-[85%] md:basis-[60%] lg:basis-[40%]"
                >
                  <article
                    className="relative w-full h-48 md:h-56 lg:h-64 rounded-xl shadow-md overflow-hidden"
                    tabIndex={0}
                    aria-label={s.title}
                  >
                    {/* top blu-ish band */}
                    <div
                      aria-hidden="true"
                      className="absolute top-0 left-0 right-0 h-4 md:h-6 lg:h-5"
                      style={{
                        background:
                          'linear-gradient(90deg, rgba(173,216,230,0.45) 0%, rgba(135,206,250,0.45) 100%)',
                        borderTopLeftRadius: '0.75rem',
                        borderTopRightRadius: '0.75rem',
                        zIndex: 2,
                      }}
                    />
                    {/* Content for each card */}
                    <div className="absolute inset-0 bg-white/95 p-4 flex flex-col justify-start">
                      <div className="flex items-start gap-3 mb-4">
                        <div className="w-8 h-8 mt-2 rounded-full bg-sky-400 flex items-center justify-center shrink-0">
                          {s.icon ? <Image src={s.icon} alt="" width={20} height={20} /> : null}
                        </div>
                      </div>
                      <h4 className="text-lg font-semibold text-slate-800 mb-1">{s.title}</h4>
                      <p className="text-sm text-slate-10 mt-4">{s.copy}</p>
                    </div>
                  </article>
                </CarouselItem>
              ))}
            </CarouselContent>


      
          </Carousel>
        </div>
      </div>

      <style jsx>{`
        /* Desktop: show 2.5 cards (40% each) */
        :global(.carousel-item) {
          min-width: 40%;
          box-sizing: border-box;
          padding: 0 0.75rem;
        }

        /* Tablet: ~1.6 cards visible */
        @media (min-width: 768px) and (max-width: 1024px) {
          :global(.carousel-item) {
            min-width: 60%;
          }
        }

        /* Mobile: keep the preferred 85% single-card + small peek */
        @media (max-width: 767px) {
          :global(.carousel-item) {
            min-width: 85%;
            padding-left: 0.5rem;
            padding-right: 0.5rem;
          }
        }

        /* Ensure focused item doesn't show default outline but remains accessible */
        :global(.carousel-item[tabindex="0"]:focus) {
          outline: none;
        }
      `}</style>
    </section>
  );
}
