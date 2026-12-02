import Link from 'next/link'

export const metadata = { title: 'Page not found | SuggestDoc' }

export default function NotFound() {
  return (
    <div
      className="relative flex min-h-[75vh] items-center justify-center overflow-hidden bg-[#E6F5F2] bg-cover bg-center px-5 py-12 dark:bg-[#071A1D]"
      style={{ backgroundImage: "url('/bg.png')" }}
    >
      <style>{`
        @keyframes nf-rise { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: none; } }
        @keyframes nf-drive { from { transform: translateX(-450px); } to { transform: none; } }
        @keyframes nf-bob { from { transform: translateY(0); } to { transform: translateY(-2px); } }
        @keyframes nf-rot { to { transform: rotate(360deg); } }
        @keyframes nf-flash { 0%, 49% { opacity: 1; } 50%, 100% { opacity: 0.15; } }
        @keyframes nf-road { to { stroke-dashoffset: 32; } }
        @keyframes nf-speed { 0%, 100% { opacity: 0.1; } 50% { opacity: 0.7; } }
        @keyframes nf-ping { 0% { transform: scale(1); opacity: 0.7; } 100% { transform: scale(2.6); opacity: 0; } }
        .nf-rise { animation: nf-rise 0.6s cubic-bezier(0.2,0.8,0.2,1) backwards; }
        .nf-drive { animation: nf-drive 1.4s cubic-bezier(0.2,0.8,0.2,1) backwards; }
        .nf-bob { animation: nf-bob 0.35s ease-in-out infinite alternate; }
        .nf-spin { transform-box: fill-box; transform-origin: center; animation: nf-rot 0.7s linear infinite; }
        .nf-a { animation: nf-flash 0.8s infinite; filter: drop-shadow(0 0 6px #E8734A); }
        .nf-b { animation: nf-flash 0.8s infinite 0.4s; filter: drop-shadow(0 0 6px #3FA9D6); }
        .nf-road { animation: nf-road 0.6s linear infinite; }
        .nf-speed { animation: nf-speed 0.5s linear infinite; }
        .nf-ping { animation: nf-ping 1.8s cubic-bezier(0,0,0.2,1) infinite; }
        @media (prefers-reduced-motion: reduce) {
          .nf-rise, .nf-drive, .nf-bob, .nf-spin, .nf-a, .nf-b, .nf-road, .nf-speed, .nf-ping { animation: none !important; }
        }
      `}</style>

      <div className="pointer-events-none absolute inset-0 hidden bg-gradient-to-br from-[#04151A]/95 via-[#07262B]/90 to-[#0A3338]/85 dark:block" />

      <div className="nf-rise relative z-10 w-full max-w-2xl overflow-hidden rounded-3xl border border-white/80 bg-white/85 p-6 text-center shadow-[0_20px_60px_rgba(13,59,62,0.16)] backdrop-blur-xl sm:p-10 dark:border-white/10 dark:bg-[#0C2226]/85 dark:shadow-[0_20px_60px_rgba(0,0,0,0.5)]">
        <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#2E8B9E] via-[#4FBE8E] to-[#3FA9D6]" />

        <span className="inline-flex items-center gap-2 rounded-full bg-[#E8734A]/15 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-[#B3402A] dark:text-[#FF9C88]">
          <span className="relative flex h-2 w-2">
            <span className="nf-ping absolute inline-flex h-full w-full rounded-full bg-[#E8734A]" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#E8734A]" />
          </span>
          Error 404
        </span>

        <div
          aria-hidden="true"
          className="mt-3 bg-gradient-to-r from-[#2E8B9E] via-[#4FBE8E] to-[#3FA9D6] bg-clip-text font-serif text-8xl font-bold leading-none text-transparent sm:text-9xl"
        >
          404
        </div>

        <svg viewBox="0 0 400 150" className="mx-auto mt-2 w-full max-w-md" role="img" aria-label="An ambulance driving along a road">
          <defs>
            <linearGradient id="nf-stripe" x1="0" x2="1">
              <stop offset="0%" stopColor="#2E8B9E" />
              <stop offset="100%" stopColor="#4FBE8E" />
            </linearGradient>
          </defs>

          <rect x="0" y="126" width="400" height="24" rx="12" className="fill-[#0D3B3E]/15 dark:fill-white/10" />
          <line x1="0" y1="138" x2="400" y2="138" stroke="#2E8B9E" strokeWidth="3" strokeDasharray="18 14" strokeLinecap="round" className="nf-road" />

          <g className="nf-drive">
            <g transform="translate(30 -8)">
              <g stroke="#2E8B9E" strokeWidth="3" strokeLinecap="round">
                <line x1="-26" y1="70" x2="-2" y2="70" className="nf-speed" />
                <line x1="-34" y1="88" x2="-6" y2="88" className="nf-speed" style={{ animationDelay: '0.15s' }} />
                <line x1="-22" y1="106" x2="0" y2="106" className="nf-speed" style={{ animationDelay: '0.3s' }} />
              </g>

              <g className="nf-bob">
                <rect x="10" y="46" width="226" height="76" rx="14" fill="#fff" stroke="#2E8B9E" strokeWidth="3" />
                <path d="M236 62h46q14 0 21 12l16 24q6 8 6 18v8h-89z" fill="#fff" stroke="#2E8B9E" strokeWidth="3" strokeLinejoin="round" />
                <path d="M248 70h32q9 0 14 8l11 17h-57z" fill="#BFEBDD" stroke="#2E8B9E" strokeWidth="2.5" strokeLinejoin="round" />
                <rect x="10" y="98" width="226" height="14" fill="url(#nf-stripe)" />
                <path d="M105 54h16v12h12v16h-12v12h-16V82H93V66h12z" fill="#E8734A" />
                <rect x="150" y="34" width="52" height="12" rx="5" fill="#0D3B3E" />
                <rect x="154" y="27" width="20" height="10" rx="5" fill="#E8734A" className="nf-a" />
                <rect x="178" y="27" width="20" height="10" rx="5" fill="#3FA9D6" className="nf-b" />
                <circle cx="321" cy="106" r="4.5" fill="#F2C14E" />
                <path d="M326 104l40-12v32z" fill="#F2C14E" opacity="0.25" />
              </g>

              <g transform="translate(72 124)">
                <g className="nf-spin">
                  <circle r="19" fill="#0D3B3E" />
                  <circle r="9" fill="#CDE9E6" />
                  <path d="M0-9V9M-9 0H9" stroke="#0D3B3E" strokeWidth="2.5" />
                </g>
              </g>
              <g transform="translate(280 124)">
                <g className="nf-spin">
                  <circle r="19" fill="#0D3B3E" />
                  <circle r="9" fill="#CDE9E6" />
                  <path d="M0-9V9M-9 0H9" stroke="#0D3B3E" strokeWidth="2.5" />
                </g>
              </g>
            </g>
          </g>
        </svg>

        <h1 className="mt-4 font-serif text-3xl font-bold text-[#0D3B3E] sm:text-4xl dark:text-white">Page not found</h1>
        <p className="mx-auto mt-2 max-w-md text-sm text-[#5C6B6F] sm:text-base dark:text-[#A9C6C4]">
          Our ambulance searched every ward, but this page isn&apos;t here. It may have moved, been
          removed, or never existed.
        </p>

        <p className="mx-auto mt-3 w-fit rounded-full bg-[#4FBE8E]/15 px-4 py-1.5 text-xs font-medium text-[#1F7A55] dark:text-[#6FE3B2]">
          Don&apos;t worry, this is not a medical emergency.
        </p>

        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/home"
            className="rounded-2xl bg-gradient-to-r from-[#2E8B9E] to-[#4FBE8E] px-7 py-3 text-sm font-medium text-white shadow-[0_8px_22px_rgba(46,139,158,0.35)] transition hover:-translate-y-0.5 hover:brightness-105 active:scale-[0.98]"
          >
            Find a doctor
          </Link>
          <Link
            href="/"
            className="rounded-2xl border-2 border-[#2E8B9E]/40 px-7 py-2.5 text-sm font-medium text-[#0D3B3E] transition hover:border-[#2E8B9E] hover:bg-[#EAF6EE] dark:border-[#4FBE8E]/40 dark:text-white dark:hover:bg-white/10"
          >
            Back to start
          </Link>
        </div>

        <p className="mt-5 text-xs text-[#7A8B90] dark:text-[#A9C6C4]">
          Need urgent medical help? Call 112, or an ambulance on 108.
        </p>
      </div>
    </div>
  )
}