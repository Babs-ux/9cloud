'use client';

import { useRouter } from 'next/navigation';
import { Gothic_A1 } from 'next/font/google';

const gothic = Gothic_A1({
  subsets: ['latin'],
  weight: '400',
});

export default function CTASection() {
  const router = useRouter();

  return (
    <section
      className="relative bg-cover bg-center py-40 text-white"
      style={{
        backgroundImage: [
            // dark gradient for contrast
          'linear-gradient(to right, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 35%, rgba(0,0,0,0) 60%)',
          "url('/CTA.jpg')",
        ].join(', '),
        backgroundSize: 'cover',
        backgroundPosition: 'center right',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <div className="max-w-6xl mx-auto ml-16 lg:ml-auto px-4 flex flex-col lg:flex-row items-start justify-between gap-8">
        <div className="flex-1 lg:ml-[-100px] sm:ml-auto text-center sm:text-left">
          <h2
            className={`${gothic.className} lg:mt-[-10px] text-4xl sm:text-5xl lg:mb-[-1px] font-bold text-white leading-snug sm:leading-tight`}
          >
            Got a vision?
          </h2>

          <p className="lg:mt-[-1px] mb-2 sm:mt-6 text-white/90 text-[15px] sm:text-base leading-relaxed max-w-xl mx-auto sm:mx-0">
            Lets build and power it with the cloud
          </p>

          <div className="mt-6 flex justify-center sm:justify-start">
            <button
              onClick={() => router.push('/Contact')}
              className="w-full sm:w-[160px] bg-sky-400 text-white px-3 py-3 font-semibold text-xs rounded-xl transition hover:bg-sky-100 hover:text-slate-700 hover:opacity-90"
              aria-label="Get In Touch"
            >
              Get In touch
            </button>
          </div>
        </div>

        <div className="flex-1 hidden lg:block" />
      </div>
    </section>
  );
}
