import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import PriceChart from "../components/PriceChart";
import NewsCard from "../components/NewsCard";
import {
  buyShares,
  getCashBalance,
  getCandleData,
  getCompanyNews,
  getCompanyProfile,
  getDemoMode,
  getPortfolioHolding,
  getQuote,
  getStockMetrics,
  sellShares,
} from "../services/api";

const STORAGE_KEY = "stockpulse_watchlist";

const PERIOD_CONFIG = {
  "1D": { resolution: "5", days: 1 },
  "1W": { resolution: "15", days: 7 },
  "1M": { resolution: "D", days: 30 },
  "1Y": { resolution: "W", days: 365 },
};

const getDateRange = (period) => {
  const now = Math.floor(Date.now() / 1000);
  const days = PERIOD_CONFIG[period]?.days ?? 30;
  return {
    from: now - days * 24 * 60 * 60,
    to: now,
  };
};

const NumberStat = ({ label, value, suffix = "" }) => (
  <div className="rounded-3xl border border-slate-800 bg-slate-900/95 p-4">
    <div className="text-sm text-slate-500">{label}</div>
    <div className="mt-2 text-xl font-semibold text-slate-100">{value}{suffix}</div>
  </div>
);

const StockDetail = () => {
  const { symbol } = useParams();
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [quote, setQuote] = useState(null);
  const [candleData, setCandleData] = useState(null);
  const [metrics, setMetrics] = useState(null);
  const [news, setNews] = useState([]);
  const [period, setPeriod] = useState("1M");
  const [statusMessage, setStatusMessage] = useState("");
  const [tradeError, setTradeError] = useState("");
  const [tradeSuccess, setTradeSuccess] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [balance, setBalance] = useState(() => getCashBalance());
  const [holding, setHolding] = useState(() => getPortfolioHolding(symbol));
  const [loading, setLoading] = useState(true);
  const [watchlist, setWatchlist] = useState(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  });
  const isInWatchlist = useMemo(() => watchlist.includes(symbol), [watchlist, symbol]);
  const isDemo = getDemoMode();

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setStatusMessage("");

      const [profileData, quoteData, metricsData] = await Promise.all([
        getCompanyProfile(symbol),
        getQuote(symbol),
        getStockMetrics(symbol),
      ]);

      if (profileData?.error) {
        setStatusMessage(profileData.message);
      }
      if (quoteData?.error) {
        setStatusMessage(quoteData.message);
      }
      if (metricsData?.error) {
        setStatusMessage(metricsData.message);
      }

      setProfile(profileData);
      setQuote(quoteData);
      setMetrics(metricsData);

      const range = getDateRange(period);
      const candleResponse = await getCandleData(symbol, PERIOD_CONFIG[period].resolution, range.from, range.to);
      if (candleResponse?.error) {
        setStatusMessage((prev) => prev || candleResponse.message);
      }
      setCandleData(candleResponse);

      const newsResponse = await getCompanyNews(symbol, range.from, range.to);
      if (Array.isArray(newsResponse)) {
        setNews(newsResponse.slice(0, 10));
      } else {
        setStatusMessage((prev) => prev || newsResponse.message);
      }

      setHolding(getPortfolioHolding(symbol));
      setBalance(getCashBalance());
      setLoading(false);
    };

    fetchData();
  }, [symbol, period]);

  const handleWatchlist = () => {
    setWatchlist((current) => {
      const next = current.includes(symbol)
        ? current.filter((item) => item !== symbol)
        : [symbol, ...current].slice(0, 20);
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  };

  const handleBuy = () => {
    setTradeError("");
    setTradeSuccess("");
    if (!quote?.currentPrice) {
      setTradeError("Unable to complete purchase without current price.");
      return;
    }
    const result = buyShares(symbol, quantity, quote.currentPrice);
    if (result.error) {
      setTradeError(result.message);
      return;
    }
    setBalance(result.balance);
    setHolding(result.portfolio[symbol] || { shares: 0, avgCost: 0 });
    setTradeSuccess(`Bought ${quantity} shares of ${symbol}.`);
  };

  const handleSell = () => {
    setTradeError("");
    setTradeSuccess("");
    if (!quote?.currentPrice) {
      setTradeError("Unable to complete sale without current price.");
      return;
    }
    const result = sellShares(symbol, quantity, quote.currentPrice);
    if (result.error) {
      setTradeError(result.message);
      return;
    }
    setBalance(result.balance);
    setHolding(result.portfolio[symbol] || { shares: 0, avgCost: 0 });
    setTradeSuccess(`Sold ${quantity} shares of ${symbol}.`);
  };

  const range = getDateRange(period);

  return (
    <div className="space-y-8">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="rounded-3xl border border-slate-800 bg-slate-900/95 px-4 py-2 text-sm text-slate-300 transition hover:border-cyan-500/30 hover:text-cyan-300"
      >
        ← Back to dashboard
      </button>

      {statusMessage ? (
        <div className="rounded-3xl border border-rose-600/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
          {statusMessage}
        </div>
      ) : null}

      <div className="grid gap-6 xl:grid-cols-[1.4fr_0.9fr]">
        <div className="space-y-6">
          <div className="rounded-3xl border border-slate-800 bg-slate-900/95 p-6 shadow-sm">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-center gap-4">
                <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-slate-800">
                  {profile?.logo ? (
                    <img
                      src={profile.logo}
                      alt={profile?.name}
                      onError={(event) => {
                        event.currentTarget.onerror = null;
                        event.currentTarget.src = `https://via.placeholder.com/120?text=${profile?.ticker || symbol}`;
                      }}
                      className="h-full w-full object-contain"
                    />
                  ) : (
                    <span className="text-3xl font-semibold text-slate-200">{profile?.name?.slice(0, 2) || "ST"}</span>
                  )}
                </div>
                <div>
                  <p className="text-sm uppercase tracking-[0.28em] text-slate-500">{profile?.exchange || symbol}</p>
                  <h1 className="mt-2 text-3xl font-semibold text-slate-100">{profile?.name || symbol}</h1>
                  <p className="text-sm text-slate-400">{profile?.industry || "Industry"}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleWatchlist}
                className="rounded-3xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
              >
                {isInWatchlist ? "Remove from Watchlist" : "Add to Watchlist"}
              </button>
            </div>
            {isDemo ? (
              <div className="mt-4 inline-flex rounded-full bg-amber-500/15 px-4 py-2 text-sm text-amber-300">
                Demo Mode
              </div>
            ) : null}
          </div>

          <div className="rounded-3xl border border-slate-800 bg-slate-900/95 p-6 shadow-sm">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Trade balance</p>
                <p className="mt-2 text-3xl font-semibold text-slate-100">${balance.toFixed(2)}</p>
              </div>
              <div className="rounded-3xl bg-slate-800 px-4 py-2 text-sm text-slate-300">
                {holding.shares} shares owned
              </div>
            </div>

            <div className="mt-6 grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
              <div className="space-y-3">
                <div className="text-sm text-slate-400">Enter quantity</div>
                <input
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={(event) => setQuantity(Number(event.target.value))}
                  className="w-full rounded-3xl border border-slate-800 bg-slate-950 px-4 py-3 text-lg text-slate-100 focus:border-cyan-500"
                />
                <div className="rounded-3xl bg-slate-900/95 p-4 text-sm text-slate-400">
                  <p>Current price: <span className="text-slate-100">${quote?.currentPrice?.toFixed(2) ?? "--"}</span></p>
                  <p>Estimated total: <span className="text-slate-100">${quote?.currentPrice ? (quantity * quote.currentPrice).toFixed(2) : "--"}</span></p>
                </div>
              </div>

              <div className="grid gap-3">
                <button
                  type="button"
                  onClick={handleBuy}
                  className="rounded-3xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
                >
                  Buy shares
                </button>
                <button
                  type="button"
                  onClick={handleSell}
                  className="rounded-3xl bg-rose-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-rose-400"
                >
                  Sell shares
                </button>
              </div>
            </div>

            {(tradeError || tradeSuccess) && (
              <div className={`mt-4 rounded-3xl px-4 py-3 text-sm ${tradeError ? "bg-rose-500/10 text-rose-200 border border-rose-600/30" : "bg-emerald-500/10 text-emerald-200 border border-emerald-600/30"}`}>
                {tradeError || tradeSuccess}
              </div>
            )}
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-slate-800 bg-slate-900/95 p-6">
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Current price</p>
              <div className="mt-4 flex items-center gap-4">
                <p className="text-4xl font-semibold text-slate-100">${quote?.currentPrice?.toFixed(2) ?? "--"}</p>
                <div className={quote?.change > 0 ? "rounded-3xl bg-emerald-500/10 px-4 py-2 text-emerald-300" : quote?.change < 0 ? "rounded-3xl bg-rose-500/10 px-4 py-2 text-rose-300" : "rounded-3xl bg-slate-800 px-4 py-2 text-slate-300"}>
                  <p className="text-sm font-semibold">
                    {quote?.change >= 0 ? "+" : ""}{quote?.change?.toFixed(2) ?? "--"}
                  </p>
                  <p className="text-sm text-slate-400">{quote?.changePercent?.toFixed(2) ?? "--"}%</p>
                </div>
              </div>
              <div className="mt-6 grid gap-3 text-sm text-slate-400 sm:grid-cols-2">
                <div>
                  <p className="text-slate-500">Day high</p>
                  <p className="text-slate-100">${quote?.dayHigh?.toFixed(2) ?? "--"}</p>
                </div>
                <div>
                  <p className="text-slate-500">Day low</p>
                  <p className="text-slate-100">${quote?.dayLow?.toFixed(2) ?? "--"}</p>
                </div>
                <div>
                  <p className="text-slate-500">Open</p>
                  <p className="text-slate-100">${quote?.openPrice?.toFixed(2) ?? "--"}</p>
                </div>
                <div>
                  <p className="text-slate-500">Prev close</p>
                  <p className="text-slate-100">${quote?.prevClose?.toFixed(2) ?? "--"}</p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-800 bg-slate-900/95 p-6">
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Company details</p>
              <div className="mt-4 space-y-3 text-sm text-slate-400">
                <p><span className="text-slate-200">Market:</span> {profile?.country ?? "--"}</p>
                <p><span className="text-slate-200">Currency:</span> {profile?.currency ?? "--"}</p>
                <p><span className="text-slate-200">IPO:</span> {profile?.ipoDate ?? "--"}</p>
                <p><span className="text-slate-200">Website:</span>{' '}
                  {profile?.website ? (
                    <a href={profile.website} target="_blank" rel="noreferrer" className="text-cyan-300 hover:text-cyan-200">
                      Visit site
                    </a>
                  ) : "--"}
                </p>
              </div>
            </div>
          </div>

          <PriceChart symbol={symbol} data={candleData} period={period} onPeriodChange={setPeriod} />
        </div>

        <aside className="space-y-6">
          <div className="rounded-3xl border border-slate-800 bg-slate-900/95 p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-100">Key metrics</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <NumberStat label="52W High" value={metrics?.metric?.["52WeekHigh"]?.toFixed(2) ?? "--"} />
              <NumberStat label="52W Low" value={metrics?.metric?.["52WeekLow"]?.toFixed(2) ?? "--"} />
              <NumberStat label="P/E Ratio" value={metrics?.metric?.peBasicExclExtraTTM?.toFixed(2) ?? "--"} />
              <NumberStat label="EPS" value={metrics?.metric?.epsTTM?.toFixed(2) ?? "--"} />
              <NumberStat label="Dividend Yield" value={metrics?.metric?.dividendYieldIndicatedAnnual?.toFixed(2) ?? "--"} suffix="%" />
              <NumberStat label="Beta" value={metrics?.metric?.beta?.toFixed(2) ?? "--"} />
            </div>
          </div>

          <div className="rounded-3xl border border-slate-800 bg-slate-900/95 p-6 shadow-sm">
            <div className="mb-4 flex items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold text-slate-100">Company news</h2>
                <p className="text-sm text-slate-500">Latest headlines for {symbol}</p>
              </div>
              <span className="rounded-full bg-slate-800 px-3 py-1 text-xs uppercase tracking-[0.24em] text-slate-400">{news.length} articles</span>
            </div>
            <div className="space-y-4">
              {news.map((article) => (
                <NewsCard key={article.id} article={article} />
              ))}
              {!news.length && <p className="text-sm text-slate-500">No news available for this stock.</p>}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default StockDetail;
