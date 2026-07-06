import {
  mockQuote,
  mockProfile,
  mockQuotesBySymbol,
  mockProfilesBySymbol,
  mockWatchlist,
  mockCandleData,
  mockCompanyNews,
  mockMarketNews,
  mockMetrics,
  mockSearchResults,
} from "./mockData";

const API_KEY = import.meta.env.VITE_FINNHUB_API_KEY;
const BASE_URL = "https://finnhub.io/api/v1";
const USE_MOCK = import.meta.env.VITE_USE_MOCK_DATA === "true";

const PORTFOLIO_KEY = "stockpulse_portfolio";
const BALANCE_KEY = "stockpulse_balance";
const STARTING_BALANCE = 10000;

const isDemoMode = !API_KEY || USE_MOCK;

const buildUrl = (endpoint, params) => {
  const search = new URLSearchParams({ token: API_KEY || "", ...params });
  return `${BASE_URL}/${endpoint}?${search.toString()}`;
};

const fetchJson = async (url) => {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      const error = new Error(`HTTP ${response.status}`);
      error.status = response.status;
      throw error;
    }
    return await response.json();
  } catch (err) {
    throw err;
  }
};

const wrapError = (err) => {
  if (err?.status === 429) {
    return { error: "rate-limit", message: "Rate limit reached. Try again in 1 minute." };
  }
  if (err?.status === 401 || err?.status === 403) {
    return { error: "unauthorized", message: "API key invalid or missing." };
  }
  return { error: "network", message: "Unable to connect. Check your internet." };
};

const getMockQuoteForSymbol = (symbol) => {
  const entry = mockQuotesBySymbol[symbol];
  const quote = entry || mockQuote;
  return {
    symbol,
    currentPrice: quote.c,
    change: quote.d,
    changePercent: quote.dp,
    dayHigh: quote.h,
    dayLow: quote.l,
    openPrice: quote.o,
    prevClose: quote.pc,
    timestamp: quote.t,
  };
};

const getMockProfileForSymbol = (symbol) => {
  const entry = mockProfilesBySymbol[symbol];
  if (entry) {
    return {
      name: entry.name,
      ticker: entry.ticker,
      exchange: entry.exchange,
      industry: entry.industry,
      marketCap: entry.marketCapitalization,
      logo: entry.logo,
      website: entry.weburl,
      country: entry.country,
      currency: entry.currency,
      ipoDate: entry.ipo,
    };
  }
  return {
    name: `${symbol} Corporation`,
    ticker: symbol,
    exchange: "NASDAQ",
    industry: "Technology",
    marketCap: 500000,
    logo: `https://via.placeholder.com/120?text=${symbol}`,
    website: "https://www.example.com/",
    country: "US",
    currency: "USD",
    ipoDate: "2020-01-01",
  };
};

export const getQuote = async (symbol) => {
  if (isDemoMode) {
    return getMockQuoteForSymbol(symbol);
  }

  try {
    const data = await fetchJson(buildUrl("quote", { symbol }));
    return {
      symbol,
      currentPrice: data.c,
      change: data.d,
      changePercent: data.dp,
      dayHigh: data.h,
      dayLow: data.l,
      openPrice: data.o,
      prevClose: data.pc,
      timestamp: data.t,
    };
  } catch (err) {
    if (err.status) return wrapError(err);
    return { error: "network", message: "Unable to connect. Check your internet." };
  }
};

export const getCompanyProfile = async (symbol) => {
  if (isDemoMode) {
    return getMockProfileForSymbol(symbol);
  }

  try {
    const data = await fetchJson(buildUrl("stock/profile2", { symbol }));
    return {
      name: data.name,
      ticker: data.ticker,
      exchange: data.exchange,
      industry: data.finnhubIndustry,
      marketCap: data.marketCapitalization,
      logo: data.logo,
      website: data.weburl,
      country: data.country,
      currency: data.currency,
      ipoDate: data.ipo,
    };
  } catch (err) {
    if (err.status) return wrapError(err);
    return { error: "network", message: "Unable to connect. Check your internet." };
  }
};

export const getCandleData = async (symbol, resolution = "D", from, to) => {
  if (isDemoMode) {
    return {
      symbol,
      ...mockCandleData,
    };
  }

  try {
    const data = await fetchJson(
      buildUrl("stock/candle", { symbol, resolution, from: String(from), to: String(to) })
    );
    if (data.s !== "ok") {
      return { error: "chart-unavailable", message: "Chart data not available for this symbol" };
    }
    return { symbol, ...data };
  } catch (err) {
    if (err.status) return wrapError(err);
    return { error: "network", message: "Unable to connect. Check your internet." };
  }
};

export const getStockMetrics = async (symbol) => {
  if (isDemoMode) {
    return mockMetrics;
  }

  try {
    const data = await fetchJson(buildUrl("stock/metric", { symbol, metric: "all" }));
    return data;
  } catch (err) {
    if (err.status) return wrapError(err);
    return { error: "network", message: "Unable to connect. Check your internet." };
  }
};

export const searchSymbols = async (query) => {
  if (!query) return [];
  if (isDemoMode) {
    const normalized = query.toLowerCase();
    return mockSearchResults.filter(
      (item) =>
        item.symbol.toLowerCase().includes(normalized) ||
        item.description.toLowerCase().includes(normalized)
    );
  }

  try {
    const data = await fetchJson(buildUrl("search", { q: query }));
    return data.result || [];
  } catch (err) {
    if (err.status === 429) throw wrapError(err);
    return [];
  }
};

export const getCompanyNews = async (symbol, from, to) => {
  if (isDemoMode) {
    return mockCompanyNews;
  }

  try {
    const data = await fetchJson(buildUrl("company-news", { symbol, from, to }));
    return data || [];
  } catch (err) {
    if (err.status) return wrapError(err);
    return [];
  }
};

export const getMarketNews = async () => {
  if (isDemoMode) {
    return mockMarketNews;
  }

  try {
    const data = await fetchJson(buildUrl("news", { category: "general" }));
    return data || [];
  } catch (err) {
    if (err.status) return wrapError(err);
    return [];
  }
};

const readJsonStorage = (key, fallback) => {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

const writeJsonStorage = (key, value) => {
  window.localStorage.setItem(key, JSON.stringify(value));
};

export const getCashBalance = () => {
  return Number(window.localStorage.getItem(BALANCE_KEY) ?? STARTING_BALANCE);
};

export const getPortfolio = () => {
  return readJsonStorage(PORTFOLIO_KEY, {});
};

export const getPortfolioHolding = (symbol) => {
  const portfolio = getPortfolio();
  return portfolio[symbol] || { shares: 0, avgCost: 0 };
};

export const buyShares = (symbol, quantity, price) => {
  const qty = Number(quantity);
  if (qty <= 0) {
    return { error: "invalid-quantity", message: "Enter a positive quantity to buy." };
  }

  const balance = getCashBalance();
  const cost = qty * price;
  if (cost > balance) {
    return { error: "insufficient-balance", message: "Insufficient balance to complete this purchase." };
  }

  const portfolio = getPortfolio();
  const existing = portfolio[symbol] || { shares: 0, avgCost: 0 };
  const totalShares = existing.shares + qty;
  const totalCost = existing.shares * existing.avgCost + cost;
  portfolio[symbol] = {
    shares: totalShares,
    avgCost: totalCost / totalShares,
  };

  const nextBalance = balance - cost;
  writeJsonStorage(PORTFOLIO_KEY, portfolio);
  window.localStorage.setItem(BALANCE_KEY, String(nextBalance));

  return { portfolio, balance: nextBalance };
};

export const sellShares = (symbol, quantity, price) => {
  const qty = Number(quantity);
  if (qty <= 0) {
    return { error: "invalid-quantity", message: "Enter a positive quantity to sell." };
  }

  const portfolio = getPortfolio();
  const existing = portfolio[symbol];
  if (!existing || existing.shares < qty) {
    return { error: "insufficient-shares", message: "Not enough shares to complete this sale." };
  }

  const proceeds = qty * price;
  const remainingShares = existing.shares - qty;
  if (remainingShares > 0) {
    portfolio[symbol] = {
      shares: remainingShares,
      avgCost: existing.avgCost,
    };
  } else {
    delete portfolio[symbol];
  }

  const balance = getCashBalance();
  const nextBalance = balance + proceeds;
  writeJsonStorage(PORTFOLIO_KEY, portfolio);
  window.localStorage.setItem(BALANCE_KEY, String(nextBalance));

  return { portfolio, balance: nextBalance };
};

export const getCompanyDisplayName = (symbol) => {
  const profile = mockProfilesBySymbol[symbol];
  return profile?.name || symbol;
};

export const getDemoMode = () => isDemoMode;
export const getDefaultWatchlist = () => mockWatchlist;
