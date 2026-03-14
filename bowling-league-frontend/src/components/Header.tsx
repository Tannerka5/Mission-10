export default function Header() {
  return (
    <header className="relative bg-gradient-to-br from-ink-950 via-ink-900 to-ink-800 overflow-hidden">
      {/* Geometric accent shapes */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-cerulean-500/8 rounded-full" />
        <div className="absolute -bottom-16 -left-16 w-64 h-64 bg-cerulean-500/5 rounded-full" />
        <div className="absolute top-1/2 right-1/4 w-40 h-40 bg-amber-500/10 rounded-full blur-2xl" />
      </div>

      <div className="relative max-w-6xl mx-auto px-6 md:px-10 py-14 md:py-20">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <svg
                className="w-8 h-8 text-amber-400"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="5" r="3" />
                <circle cx="10" cy="14" r="1" />
                <circle cx="14" cy="13" r="1" />
                <circle cx="12" cy="17" r="1" />
                <path d="M6 21c0-6 3-11 6-14c3 3 6 8 6 14" />
              </svg>
              <span className="font-display text-taupe-300 text-sm font-semibold tracking-[0.2em] uppercase">
                Fournier Bowling League
              </span>
            </div>

            <h1 className="font-display text-5xl md:text-7xl font-extrabold text-taupe-50 leading-[0.95] tracking-tight uppercase">
              League
              <br />
              <span className="text-amber-400">Directory</span>
            </h1>

            <div className="w-16 h-1 bg-amber-500 rounded-full mt-6" />
          </div>

          <div className="flex gap-3">
            <span className="inline-flex items-center gap-2 bg-cerulean-500/15 backdrop-blur-sm text-cerulean-200 text-sm font-medium px-4 py-2 rounded-lg border border-cerulean-500/20">
              <span className="w-2 h-2 rounded-full bg-cerulean-400" />
              Marlins
            </span>
            <span className="inline-flex items-center gap-2 bg-ink-500/15 backdrop-blur-sm text-ink-200 text-sm font-medium px-4 py-2 rounded-lg border border-ink-400/20">
              <span className="w-2 h-2 rounded-full bg-ink-400" />
              Sharks
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
