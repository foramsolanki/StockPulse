import { useMemo } from "react";

const formatMarketCap = (value) => {
  if (!value && value !== 0) return "N/A";
  if (value >= 1000000) return `$${(value / 1000000).toFixed(2)}T`;
  if (value >= 1000) return `$${(value / 1000).toFixed(2)}B`;
  return `$${value.toLocaleString()}`;
};

const getInitials = (name) => {
  return name
    ? name
        .split(" ")
        .slice(0, 2)
        .map((word) => word.charAt(0))
        .join("")
        .toUpperCase()
    : "ST";
};

const StockCard = ({ symbol, quote, profile, onClick }) => {
  const changeColor = quote?.change > 0 ? "text-emerald-400" : quote?.change < 0 ? "text-rose-400" : "text-slate-300";
  const formattedCap = useMemo(() => formatMarketCap(profile?.marketCap), [profile]);

  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex w-full flex-col rounded-3xl border border-slate-800 bg-slate-900/95 p-5 text-left shadow-lg transition hover:-translate-y-0.5 hover:border-cyan-500/30 hover:bg-slate-900"
    >
      <div className="flex items-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-3xl bg-slate-800 text-xl font-semibold text-slate-200">
          {profile?.logo ? (
            <img
              src={profile.logo}
              alt={profile.name}
              onError={(event) => {
                event.currentTarget.onerror = null;
                event.currentTarget.src = `https://via.placeholder.com/120?text=${profile?.ticker || symbol}`;
              }}
              className="h-full w-full object-contain"
            />
          ) : (
            <span>{getInitials(profile?.name)}</span>
          )}
        </div>
        <div className="flex-1">
          <div className="text-sm uppercase tracking-[0.24em] text-slate-500">{profile?.exchange || "Exchange"}</div>
          <div className="text-xl font-semibold text-slate-100">{profile?.name || symbol}</div>
          <div className="text-sm text-slate-500">{symbol}</div>
        </div>
        <div className={`rounded-full px-3 py-1 text-xs font-semibold ${changeColor} bg-slate-800/80`}>{profile?.industry || "Industry"}</div>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <div>
          <p className="text-3xl font-semibold text-slate-100">${quote?.currentPrice?.toFixed(2) ?? "--"}</p>
          <p className={`text-sm ${changeColor}`}>
            {quote?.change >= 0 ? "+" : ""}
            {quote?.change?.toFixed(2) ?? "--"} ({quote?.changePercent?.toFixed(2) ?? "--"}%)
          </p>
        </div>
        <div className="rounded-3xl bg-slate-800 px-4 py-3 text-sm text-slate-400">
          <div className="font-medium text-slate-200">Market Cap</div>
          <div>{formattedCap}</div>
        </div>
      </div>
    </button>
  );
};

export default StockCard;
