const marketIndices = [
  { name: "S&P 500", value: 5290.24, change: 0.92 },
  { name: "NASDAQ", value: 16840.13, change: 1.24 },
  { name: "DOW", value: 38620.79, change: 0.72 },
  { name: "FTSE", value: 7810.55, change: -0.18 },
  { name: "Nifty", value: 22410.88, change: 0.44 },
];

const MarketOverview = () => {
  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900/95 p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-slate-100">Market overview</h2>
          <p className="text-sm text-slate-500">Top indices from global markets</p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        {marketIndices.map((index) => {
          const positive = index.change >= 0;
          return (
            <div key={index.name} className="rounded-3xl border border-slate-800 bg-slate-950/60 p-4">
              <div className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">{index.name}</div>
              <div className="mt-3 text-2xl font-semibold text-slate-100">{index.value.toFixed(2)}</div>
              <div className={`mt-2 text-sm ${positive ? "text-emerald-400" : "text-rose-400"}`}>
                {positive ? "+" : ""}{index.change.toFixed(2)}%
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MarketOverview;
