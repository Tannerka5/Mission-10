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
    <div className="min-h-screen bg-surface flex flex-col">
      <Header />

      <main className="flex-1 max-w-6xl mx-auto w-full px-4 md:px-8 py-10">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="w-8 h-8 border-3 border-navy/20 border-t-amber rounded-full animate-spin" />
          </div>
        ) : error ? (
          <div className="text-center py-20">
            <p className="text-red-600 font-semibold text-lg">
              Failed to load bowlers
            </p>
            <p className="text-text-muted mt-2">{error}</p>
          </div>
        ) : (
          <div className="animate-fade-in-up bg-white rounded-2xl shadow-sm border border-navy/5 overflow-hidden">
            <BowlerTable bowlers={bowlers} />
          </div>
        )}
      </main>

      <footer className="text-center py-6 text-text-muted text-sm font-body">
        IS 413 &middot; Mission 10
      </footer>
    </div>
  );
}

export default App;
