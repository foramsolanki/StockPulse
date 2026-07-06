import { useEffect, useRef, useState } from "react";
import { searchSymbols } from "../services/api";

const SearchBar = ({ onSelect, placeholder = "Search stocks by symbol or company" }) => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const blurTimeout = useRef(null);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      setError("");
      return;
    }

    setLoading(true);
    setError("");
    const timer = window.setTimeout(async () => {
      try {
        const data = await searchSymbols(query.trim());
        setResults(data.slice(0, 8));
      } catch (err) {
        setError(err.message || "Unable to search stocks.");
        setResults([]);
      } finally {
        setLoading(false);
      }
    }, 400);

    return () => window.clearTimeout(timer);
  }, [query]);

  const handleSelect = (symbol) => {
    onSelect(symbol);
    setQuery("");
    setResults([]);
  };

  const handleBlur = () => {
    blurTimeout.current = window.setTimeout(() => {
      setResults([]);
    }, 200);
  };

  const handleFocus = () => {
    if (blurTimeout.current) {
      window.clearTimeout(blurTimeout.current);
    }
  };

  return (
    <div className="relative w-full max-w-3xl">
      <label className="sr-only">Search stocks</label>
      <div className="flex items-center gap-3 rounded-2xl border border-slate-800 bg-slate-900/95 px-4 py-3 shadow-sm ring-1 ring-slate-800">
        <span className="text-slate-400">🔍</span>
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onBlur={handleBlur}
          onFocus={handleFocus}
          placeholder={placeholder}
          className="w-full bg-transparent text-sm text-slate-100 placeholder:text-slate-500"
        />
        {loading ? <span className="text-slate-400">Loading…</span> : null}
      </div>

      {error ? (
        <div className="mt-2 rounded-2xl border border-rose-600/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
          {error}
        </div>
      ) : null}

      {results.length > 0 ? (
        <ul className="absolute left-0 right-0 z-20 mt-2 max-h-72 overflow-auto rounded-2xl border border-slate-800 bg-slate-950/95 shadow-xl backdrop-blur-xl">
          {results.map((item) => (
            <li key={`${item.symbol}-${item.description}`}>
              <button
                type="button"
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => handleSelect(item.symbol)}
                className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-sm text-slate-100 transition hover:bg-slate-900"
              >
                <div>
                  <div className="font-semibold">{item.displaySymbol}</div>
                  <div className="text-slate-500">{item.description}</div>
                </div>
                <span className="rounded-full bg-slate-800 px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-slate-400">
                  {item.type}
                </span>
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
};

export default SearchBar;
