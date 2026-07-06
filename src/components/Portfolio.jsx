const Portfolio = ({ balance, holdings = [], onSelect }) => {
  const totalInvested = holdings.reduce((sum, holding) => sum + holding.shares * holding.avgCost, 0);
  const portfolioValue = balance + totalInvested;
  const holdingCount = holdings.length;

  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900/95 p-6 shadow-sm">
      <div className="mb-6 grid gap-6 md:grid-cols-[1.3fr_0.9fr]">
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm uppercase tracking-[0.26em] text-cyan-400/80">
            <span className="h-2.5 w-2.5 rounded-full bg-cyan-400" />
            Portfolio overview
          </div>
          <div>
            <h2 className="text-3xl font-semibold text-slate-100">${portfolioValue.toFixed(2)}</h2>
            <p className="mt-2 text-sm text-slate-500">Your total portfolio value, including available cash and invested capital.</p>
          </div>
        </div>

        <div className="grid gap-3 rounded-3xl border border-slate-800 bg-slate-950/80 p-4 text-sm text-slate-300">
          <div className="rounded-3xl bg-slate-900/80 p-4">
            <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Cash available</p>
            <p className="mt-2 text-xl font-semibold text-slate-100">${balance.toFixed(2)}</p>
          </div>
          <div className="rounded-3xl bg-slate-900/80 p-4">
            <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Invested capital</p>
            <p className="mt-2 text-xl font-semibold text-slate-100">${totalInvested.toFixed(2)}</p>
          </div>
          <div className="rounded-3xl bg-slate-900/80 p-4">
            <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Positions</p>
            <p className="mt-2 text-xl font-semibold text-slate-100">{holdingCount}</p>
          </div>
        </div>
      </div>

      {holdingCount === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-700 bg-slate-950/80 p-6 text-center text-slate-400">
          No holdings yet. Buy stocks from the stock detail page to start allocating your portfolio.
        </div>
      ) : (
        <div className="space-y-4">
          <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-5">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Investment destinations</p>
                <p className="mt-2 text-lg font-semibold text-slate-100">Where your money is invested</p>
              </div>
              <p className="text-sm text-slate-400">Total invested ${totalInvested.toFixed(2)}</p>
            </div>
          </div>

          {holdings.map((holding) => {
            const invested = holding.shares * holding.avgCost;
            const allocation = totalInvested ? invested / totalInvested : 0;
            return (
              <button
                type="button"
                key={holding.symbol}
                onClick={() => onSelect(holding.symbol)}
                className="w-full rounded-3xl border border-slate-800 bg-slate-950/80 p-5 text-left transition hover:border-cyan-500/40 hover:bg-slate-900"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
                      <div>
                        <p className="text-lg font-semibold text-slate-100">{holding.name || holding.symbol}</p>
                        <p className="text-sm uppercase tracking-[0.24em] text-slate-500">{holding.symbol}</p>
                      </div>
                      <div>
                        <p className="text-sm text-slate-500">{holding.shares} shares</p>
                      </div>
                    </div>
                    <p className="mt-3 text-sm text-slate-400">Bought at ${holding.avgCost.toFixed(2)} per share</p>
                  </div>

                  <div className="text-right">
                    <p className="text-sm text-slate-400">Invested</p>
                    <p className="mt-2 text-2xl font-semibold text-slate-100">${invested.toFixed(2)}</p>
                  </div>
                </div>

                <div className="mt-5 rounded-full bg-slate-900/80 h-2 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-cyan-400 transition-all duration-300"
                    style={{ width: `${Math.max(8, Math.round(allocation * 100))}%` }}
                  />
                </div>
                <p className="mt-2 text-xs text-slate-500">
                  {Math.round(allocation * 1000) / 10}% of invested capital
                </p>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Portfolio;
