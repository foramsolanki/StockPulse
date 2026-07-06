import { Routes, Route, Link } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import StockDetail from "./pages/StockDetail";

const App = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="border-b border-slate-800 bg-slate-900/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-3 text-xl font-semibold text-cyan-300">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-cyan-500/15 text-2xl">📈</span>
            StockPulse
          </Link>
          <p className="hidden text-sm text-slate-400 sm:block">Market dashboard with charts, watchlist and news.</p>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/stock/:symbol" element={<StockDetail />} />
        </Routes>
      </main>
    </div>
  );
};

export default App;
