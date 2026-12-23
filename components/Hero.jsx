'use client';

import Image from 'next/image';
import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative w-full bg-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 pt-24 pb-14 sm:py-20 grid md:grid-cols-2 gap-6 md:gap-8 items-center">
        {/* Left column (Text) - Second on mobile, First on desktop */}
        <div className="order-2 md:order-1 text-center md:text-left">
          <p className="text-sm sm:text-[16px] tracking-wider text-[#1F1F1FE5] uppercase">
            Elevate. Innovate. Accelerate...with 9Cloud
          </p>

          <h1 className="mt-4 text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight text-[#494949]">
            <span className="block font-bold md:whitespace-nowrap">Empowering Businesses</span>
            <span className="block font-light mt-2 md:whitespace-nowrap">
              Through <span className="text-sky-500 font-extrabold">Smart Innovations</span>
            </span>
          </h1>

          <p className="mt-4 sm:mt-6 text-base sm:text-[20px] text-black leading-relaxed max-w-xl mx-auto md:mx-0">
            We use advanced tech and smart insights to help businesses grow faster, work smarter, and scale seamlessly
          </p>

          <div className="mt-6 sm:mt-8">
            <Link
              href="/Contact"
              className="inline-block px-5 py-3 rounded-md bg-sky-400 text-white font-medium hover:bg-white hover:text-black hover:shadow-xl transition"
            >
              Get in Touch
            </Link>
          </div>
        </div>

        {/* Cloud image with Animation - First on mobile, Second on desktop */}
        <div className="order-1 md:order-2 relative w-full h-48 sm:h-64 md:h-[420px] flex items-center justify-center md:justify-end pt-6 md:pt-0">
          {/* Cloud's shadow - Centered on mobile, right-aligned on desktop */}
          <div
            className="absolute left-1/2 -translate-x-1/2 md:left-auto md:translate-x-0 md:right-8 bottom-4 md:bottom-8"
            style={{
              width: '70%',
              maxWidth: '320px',
              height: '32px',
              background: 'rgba(56,189,248,0.18)',
              borderRadius: '50%',
              opacity: 0.8,
            }}
            aria-hidden="true"
          />

          {/* cloud image with oscillate animation */}
          <div className="relative w-48 h-32 sm:w-64 sm:h-40 md:w-80 md:h-64 pointer-events-none animate-cloudOscillate">
            <Image
              src="/clouds.png"
              alt="Cloud"
              fill
              style={{ objectFit: 'contain' }}
              priority
            />
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes cloudOscillate {
          0% { transform: translateY(0); }
          25% { transform: translateY(-24px); }
          50% { transform: translateY(-48px); }
          75% { transform: translateY(-24px); }
          100% { transform: translateY(0); }
        }
        .animate-cloudOscillate {
          animation: cloudOscillate 6s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}