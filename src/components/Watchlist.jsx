import { useEffect, useMemo, useState } from "react";
import { getQuote } from "../services/api";

const STORAGE_KEY = "stockpulse_watchlist";

const Watchlist = ({ symbols = [], onRemove, onSelect }) => {
  const [localSymbols, setLocalSymbols] = useState(symbols);
  const [quotes, setQuotes] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const stored = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "null");
    if (!symbols.length && Array.isArray(stored)) {
      setLocalSymbols(stored);
    }
  }, [symbols]);

  useEffect(() => {
    if (localSymbols.length) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(localSymbols));
    }
  }, [localSymbols]);

  useEffect(() => {
    let mounted = true;
    const fetchQuotes = async () => {
      if (!localSymbols.length) {
        setQuotes({});
        setLoading(false);
        return;
      }
      setLoading(true);
      setError("");

      try {
        const results = await Promise.all(localSymbols.map((symbol) => getQuote(symbol)));
        if (!mounted) return;
        const next = {};
        results.forEach((item) => {
          if (item?.symbol) next[item.symbol] = item;
        });
        setQuotes(next);
      } catch (err) {
        setError("Unable to refresh watchlist prices.");
      } finally {
        if (mounted) setLoading(false);
      }
    };

    fetchQuotes();
    const interval = window.setInterval(fetchQuotes, 30000);
    return () => {
      mounted = false;
      window.clearInterval(interval);
    };
  }, [localSymbols]);

  const displaySymbols = useMemo(() => localSymbols.slice(0, 20), [localSymbols]);

  if (!displaySymbols.length) {
    return (
      <div className="rounded-3xl border border-slate-800 bg-slate-900/95 p-6 text-center text-slate-400">
        Your watchlist is empty. Search a stock to add it from the detail page.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {error ? (
        <div className="rounded-3xl border border-rose-600/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
          {error}
        </div>
      ) : null}

      {displaySymbols.map((symbol) => {
        const quote = quotes[symbol];
        const colorClass = quote?.change > 0 ? "text-emerald-400" : quote?.change < 0 ? "text-rose-400" : "text-slate-300";

        return (
          <div key={symbol} className="grid gap-4 rounded-3xl border border-slate-800 bg-slate-900/95 p-4 sm:grid-cols-[1fr_auto]">
            <button
              type="button"
              onClick={() => onSelect(symbol)}
              className="text-left"
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-lg font-semibold text-slate-100">{symbol}</p>
                  <p className="text-sm text-slate-500">Live price update every 30 seconds</p>
                </div>
                <p className={`text-lg font-semibold ${colorClass}`}>{quote?.currentPrice ? `$${quote.currentPrice.toFixed(2)}` : "--"}</p>
              </div>
              <div className="mt-2 flex flex-wrap gap-3 text-sm text-slate-400">
                <span>{quote?.change >= 0 ? "+" : ""}{quote?.change?.toFixed(2) ?? "--"}</span>
                <span>{quote?.changePercent?.toFixed(2) ?? "--"}%</span>
                <span>Prev close: ${quote?.prevClose?.toFixed(2) ?? "--"}</span>
              </div>
            </button>
            <button
              type="button"
              onClick={() => onRemove(symbol)}
              className="self-center rounded-2xl border border-slate-700 bg-slate-800 px-4 py-2 text-sm text-slate-200 transition hover:border-rose-400 hover:text-rose-300"
            >
              Remove
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default Watchlist;
