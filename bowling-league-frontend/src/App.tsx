import { useEffect, useState } from "react";
import Header from "./components/Header";
import BowlerTable from "./components/BowlerTable";
import type { Bowler } from "./types";

function App() {
  const [bowlers, setBowlers] = useState<Bowler[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/bowlers")
      .then((res) => {
        if (!res.ok) throw new Error(`API error: ${res.status}`);
        return res.json();
      })
      .then((data: Bowler[]) => {
        setBowlers(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-taupe-50 flex flex-col">
      <Header />

      <main className="flex-1 max-w-6xl mx-auto w-full px-4 md:px-10 py-10">
        {/* Stat bar */}
        {!loading && !error && (
          <div className="animate-slide-in flex items-center gap-4 mb-6">
            <div className="flex items-center gap-2 text-taupe-600 text-sm font-medium">
              <svg className="w-4 h-4 text-cerulean-600" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" />
              </svg>
              <span className="font-display tracking-wide uppercase text-xs">
                {bowlers.length} Bowlers
              </span>
            </div>
            <div className="h-4 w-px bg-taupe-200" />
            <div className="flex items-center gap-2 text-taupe-600 text-sm font-medium">
              <svg className="w-4 h-4 text-cerulean-600" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" />
              </svg>
              <span className="font-display tracking-wide uppercase text-xs">
                2 Teams
              </span>
            </div>
          </div>
        )}

        {loading ? (
          <div className="flex flex-col items-center justify-center py-24 gap-4">
            <div className="w-10 h-10 border-[3px] border-taupe-200 border-t-amber-500 rounded-full animate-spin" />
            <p className="text-taupe-400 text-sm font-medium">Loading roster...</p>
          </div>
        ) : error ? (
          <div className="text-center py-24 bg-white rounded-2xl border border-taupe-200">
            <svg className="w-12 h-12 text-amber-600 mx-auto mb-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 8v4m0 4h.01" strokeLinecap="round" />
            </svg>
            <p className="text-ink-950 font-semibold text-lg">
              Failed to load bowlers
            </p>
            <p className="text-taupe-500 mt-2 text-sm">{error}</p>
          </div>
        ) : (
          <div className="animate-fade-in-up bg-white rounded-2xl shadow-[0_1px_3px_rgba(0,0,0,0.04),0_8px_24px_rgba(0,0,0,0.04)] border border-taupe-200 overflow-hidden">
            <BowlerTable bowlers={bowlers} />
          </div>
        )}
      </main>

      <footer className="text-center py-8 border-t border-taupe-200">
        <p className="text-taupe-500 text-xs font-display tracking-[0.15em] uppercase">
          IS 413 &middot; Mission 10 &middot; Bowling League Database
        </p>
      </footer>
    </div>
  );
}

export default App;
