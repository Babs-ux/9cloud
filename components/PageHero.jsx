
'use client';

export default function PagetHero({ title = 'Contact Us', subtitle }) {
  return (
    <header className="relative overflow-hidden bg-white">
      {/* SVG wave background — absolute, pointer-events-none so it doesn't capture clicks */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 1440 320"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="g1" x1="0" x2="1">
            <stop offset="0%" stopColor="#E6F8FF" stopOpacity="1" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="1" />
          </linearGradient>
        </defs>

        {/* faint background rectangle for subtle tint (optional) */}
        <rect width="100%" height="100%" fill="#fafcfe" />

        {/* a group of thin stroked paths to mimic the multi-line wave */}
        <g transform="translate(0,30)" stroke="#C9EEF9" strokeWidth="1.2" fill="none" opacity="0.95">
          <path d="M0,180 C200,130 400,120 600,150 C800,180 1000,240 1200,220 C1350,205 1440,200 1440,200" />
          <path d="M0,200 C200,150 400,140 600,170 C800,200 1000,260 1200,240 C1350,225 1440,220 1440,220" opacity="0.85" />
          <path d="M0,220 C200,170 400,160 600,190 C800,220 1000,280 1200,260 C1350,245 1440,240 1440,240" opacity="0.75" />
          <path d="M0,140 C200,90 400,80 600,110 C800,140 1000,200 1200,180 C1350,165 1440,160 1440,160" opacity="0.45" />
          {/* add more paths as needed for the exact density */}
        </g>
      </svg>

      {/* Content container on top of svg */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-8 py-20">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900">{title}</h1>
          {subtitle ? (
            <p className="mt-4 text-base md:text-lg text-slate-600 max-w-2xl mx-auto">{subtitle}</p>
          ) : (
            <p className="mt-4 text-base md:text-lg text-slate-600 max-w-2xl mx-auto">
              Have a question, project idea, or need expert cloud support? We're here to help you build smarter and scale faster.
            </p>
          )}
        </div>
      </div>

      {/* small vertical whitespace so the wave doesn't crop the content */}
      <div className="h-8 md:h-10" />
    </header>
  );
}
