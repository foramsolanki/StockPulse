import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import SearchBar from "../components/SearchBar";
import MarketOverview from "../components/MarketOverview";
import Portfolio from "../components/Portfolio";
import TradeAssistant from "../components/TradeAssistant";
import Watchlist from "../components/Watchlist";
import NewsCard from "../components/NewsCard";
import {
  getCashBalance,
  getCompanyDisplayName,
  getDefaultWatchlist,
  getDemoMode,
  getMarketNews,
  getPortfolio,
} from "../services/api";

const STORAGE_KEY = "stockpulse_watchlist";

const Dashboard = () => {
  const navigate = useNavigate();
  const [watchlist, setWatchlist] = useState(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : getDefaultWatchlist();
  });
  const [marketNews, setMarketNews] = useState([]);
  const [newsError, setNewsError] = useState("");
  const [portfolio, setPortfolio] = useState(() => getPortfolio());
  const [balance, setBalance] = useState(() => getCashBalance());
  const isDemo = getDemoMode();

  const holdings = useMemo(
    () =>
      Object.entries(portfolio).map(([symbol, holding]) => ({
        symbol,
        ...holding,
        name: getCompanyDisplayName(symbol),
      })),
    [portfolio]
  );

  const refreshPortfolio = () => {
    setPortfolio(getPortfolio());
    setBalance(getCashBalance());
  };

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(watchlist));
  }, [watchlist]);

  useEffect(() => {
    setPortfolio(getPortfolio());
    setBalance(getCashBalance());
  }, []);

  useEffect(() => {
    const fetchNews = async () => {
      const data = await getMarketNews();
      if (Array.isArray(data)) {
        setMarketNews(data.slice(0, 6));
      } else {
        setNewsError(data.message || "Unable to load market news.");
      }
    };
    fetchNews();
  }, []);

  const handleSelect = (symbol) => {
    navigate(`/stock/${symbol}`);
  };

  const handleRemove = (symbol) => {
    setWatchlist((prev) => prev.filter((item) => item !== symbol));
  };

  const watchlistCount = useMemo(() => watchlist.length, [watchlist]);

  return (
    <div className="space-y-10">
      <div className="rounded-3xl border border-slate-800 bg-slate-900/95 p-6 shadow-sm">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-400/80">Welcome back</p>
            <h1 className="mt-2 text-3xl font-semibold text-slate-100">StockPulse Dashboard</h1>
          </div>
          {isDemo ? (
            <span className="inline-flex rounded-full bg-amber-500/15 px-4 py-2 text-sm font-semibold text-amber-300 ring-1 ring-amber-300/15">
              Demo Mode
            </span>
          ) : null}
        </div>

        <div className="flex flex-col items-center justify-center">
          <SearchBar onSelect={handleSelect} />
        </div>
      </div>

      <MarketOverview />

      <section className="space-y-6">
        <Portfolio balance={balance} holdings={holdings} onSelect={handleSelect} />
        <TradeAssistant onUpdatePortfolio={refreshPortfolio} />
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-slate-100">Watchlist</h2>
            <p className="text-sm text-slate-500">Tracked stocks updated continuously.</p>
          </div>
          <div className="rounded-3xl bg-slate-900/80 px-4 py-2 text-sm text-slate-400">
            {watchlistCount} symbols saved
          </div>
        </div>

        <Watchlist symbols={watchlist} onRemove={handleRemove} onSelect={handleSelect} />
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-semibold text-slate-100">Latest market news</h2>
            <p className="text-sm text-slate-500">Global headlines and market-moving stories.</p>
          </div>
          <button
            type="button"
            onClick={() => setWatchlist(getDefaultWatchlist())}
            className="rounded-3xl border border-slate-800 bg-slate-900/95 px-4 py-2 text-sm text-slate-200 transition hover:border-cyan-500/30 hover:text-cyan-300"
          >
            Reset watchlist
          </button>
        </div>

        {newsError ? (
          <div className="rounded-3xl border border-rose-600/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
            {newsError}
          </div>
        ) : null}

        <div className="grid gap-4 xl:grid-cols-3">
          {marketNews.map((article) => (
            <NewsCard key={article.id} article={article} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
