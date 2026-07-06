import { useEffect, useRef, useState } from "react";
import { buyShares, getCashBalance, getCompanyDisplayName, getPortfolio, getQuote, sellShares } from "../services/api";

const formatCurrency = (value) => `$${Number(value).toFixed(2)}`;

const quickCommands = [
  "buy 5 AAPL",
  "sell 2 TSLA",
  "show portfolio",
  "what is my cash balance",
];

const TradeAssistant = ({ onUpdatePortfolio }) => {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hi! I can help you buy or sell stocks, show your holdings, or tell you your available cash. Try commands like 'buy 5 AAPL' or 'show portfolio'.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const addMessage = (role, text) => {
    setMessages((prev) => [...prev, { role, text, time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) }]);
  };

  const formatHoldingSummary = () => {
    const portfolio = getPortfolio();
    const entries = Object.entries(portfolio);
    const balance = getCashBalance();
    const totalInvested = entries.reduce((sum, [, holding]) => sum + holding.shares * holding.avgCost, 0);
    if (entries.length === 0) {
      return `You currently have no holdings. Cash available: ${formatCurrency(balance)}.`;
    }
    const lines = entries.map(([symbol, holding]) => {
      const name = getCompanyDisplayName(symbol);
      return `${holding.shares} shares of ${symbol} (${name}) bought at ${formatCurrency(holding.avgCost)} each.`;
    });
    return `Portfolio balance ${formatCurrency(balance)}, invested ${formatCurrency(totalInvested)}. Holdings:\n- ${lines.join("\n- ")}`;
  };

  const handleTrade = async (action, symbol, quantity) => {
    const quote = await getQuote(symbol);
    if (quote.error) {
      return `I could not fetch a quote for ${symbol}. ${quote.message || "Try again later."}`;
    }
    const price = quote.currentPrice;
    if (!price || Number.isNaN(price)) {
      return `I couldn't determine the current price for ${symbol}.`;
    }
    const displayName = getCompanyDisplayName(symbol);
    if (action === "buy") {
      const result = buyShares(symbol, quantity, price);
      if (result.error) {
        return `Buy failed: ${result.message}`;
      }
      onUpdatePortfolio?.();
      return `Bought ${quantity} shares of ${symbol} (${displayName}) at ${formatCurrency(price)} for a total of ${formatCurrency(quantity * price)}. Cash balance updated.`;
    }
    const result = sellShares(symbol, quantity, price);
    if (result.error) {
      return `Sell failed: ${result.message}`;
    }
    onUpdatePortfolio?.();
    return `Sold ${quantity} shares of ${symbol} (${displayName}) at ${formatCurrency(price)} for ${formatCurrency(quantity * price)}. Cash balance updated.`;
  };

  const parseCommand = async (text) => {
    const normalized = text.trim().toLowerCase();

    const buyMatch = normalized.match(/buy\s+(\d+)\s+([a-z\.]{1,5})/i) || normalized.match(/buy\s+([a-z\.]{1,5})\s+(\d+)/i);
    const sellMatch = normalized.match(/sell\s+(\d+)\s+([a-z\.]{1,5})/i) || normalized.match(/sell\s+([a-z\.]{1,5})\s+(\d+)/i);
    const sellAllMatch = normalized.match(/sell\s+all\s+([a-z\.]{1,5})/i);

    if (buyMatch) {
      const quantity = Number(buyMatch[1] || buyMatch[2]);
      const symbol = (buyMatch[2] || buyMatch[1]).toUpperCase();
      return handleTrade("buy", symbol, quantity);
    }

    if (sellMatch) {
      const quantity = Number(sellMatch[1] || sellMatch[2]);
      const symbol = (sellMatch[2] || sellMatch[1]).toUpperCase();
      return handleTrade("sell", symbol, quantity);
    }

    if (sellAllMatch) {
      const symbol = sellAllMatch[1].toUpperCase();
      const portfolio = getPortfolio();
      const holding = portfolio[symbol];
      if (!holding || holding.shares <= 0) {
        return `You do not have any shares of ${symbol} to sell.`;
      }
      return handleTrade("sell", symbol, holding.shares);
    }

    if (/portfolio|holdings|positions|invested/.test(normalized)) {
      return formatHoldingSummary();
    }

    if (/cash|balance/.test(normalized)) {
      return `Your current cash balance is ${formatCurrency(getCashBalance())}.`;
    }

    if (/help|what can you do|commands?/.test(normalized)) {
      return "I can buy or sell shares with commands like 'buy 5 AAPL' or 'sell 2 TSLA'. You can also ask for your portfolio, holdings, cash balance, or a summary of your positions.";
    }

    return "I didn't understand that command. Try 'buy 5 AAPL', 'sell 2 TSLA', or 'show portfolio'.";
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const text = input.trim();
    if (!text) return;

    addMessage("user", text);
    setInput("");
    setLoading(true);

    try {
      const reply = await parseCommand(text);
      addMessage("assistant", reply);
    } finally {
      setLoading(false);
    }
  };

  const handleQuickCommand = (command) => {
    setInput(command);
  };

  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900/95 p-6 shadow-sm">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.26em] text-cyan-400/80">Trade Assistant</p>
          <h2 className="mt-2 text-2xl font-semibold text-slate-100">Chat with your trading assistant</h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-400">Use natural commands to trade stocks, review your portfolio, and check your balance.</p>
        </div>
        <span className="inline-flex rounded-full bg-cyan-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-cyan-300">
          Command chat
        </span>
      </div>

      <div className="grid gap-3 rounded-3xl border border-slate-800 bg-slate-950/80 p-4">
        <div className="flex flex-wrap gap-2">
          {quickCommands.map((command) => (
            <button
              key={command}
              type="button"
              onClick={() => handleQuickCommand(command)}
              className="rounded-full border border-slate-700 bg-slate-900/90 px-4 py-2 text-xs font-medium text-slate-200 transition hover:border-cyan-500 hover:text-cyan-300"
            >
              {command}
            </button>
          ))}
        </div>

        <div className="max-h-[340px] overflow-y-auto px-1 py-2">
          <div className="space-y-4">
            {messages.map((message, index) => (
              <div
                key={`${message.role}-${index}`}
                className={`flex ${message.role === "assistant" ? "justify-start" : "justify-end"}`}
              >
                <div className={`max-w-[88%] rounded-3xl border px-4 py-3 text-sm leading-6 ${
                  message.role === "assistant"
                    ? "bg-slate-900/95 border-slate-700 text-slate-100"
                    : "bg-cyan-500/10 border-cyan-500/30 text-slate-100"
                }`}>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-xs uppercase tracking-[0.26em] text-slate-500">
                      {message.role === "assistant" ? "Assistant" : "You"}
                    </span>
                    <span className="text-[11px] text-slate-500">{message.time}</span>
                  </div>
                  <p className="mt-2 whitespace-pre-line">{message.text}</p>
                </div>
              </div>
            ))}
            <div ref={endRef} />
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-3 sm:flex-row">
        <input
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Type a command like 'buy 3 MSFT'"
          className="min-h-[52px] flex-1 rounded-3xl border border-slate-800 bg-slate-950/90 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-cyan-500/60 focus:ring-2 focus:ring-cyan-500/20"
        />
        <button
          type="submit"
          disabled={loading}
          className="inline-flex min-h-[52px] items-center justify-center rounded-3xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:bg-slate-700"
        >
          {loading ? "Processing..." : "Send"}
        </button>
      </form>
    </div>
  );
};

export default TradeAssistant;
