export const mockQuote = {
  c: 189.45,
  d: 2.31,
  dp: 1.24,
  h: 191.2,
  l: 187.6,
  o: 188.1,
  pc: 187.14,
  t: 1720000000,
};

export const mockQuotesBySymbol = {
  AAPL: { c: 189.45, d: 2.31, dp: 1.24, h: 191.2, l: 187.6, o: 188.1, pc: 187.14, t: 1720000000 },
  GOOGL: { c: 134.74, d: -0.56, dp: -0.41, h: 136.1, l: 133.5, o: 135.2, pc: 135.3, t: 1720000000 },
  MSFT: { c: 342.12, d: 1.9, dp: 0.56, h: 345.6, l: 339.2, o: 340.2, pc: 340.2, t: 1720000000 },
  TSLA: { c: 295.28, d: 4.2, dp: 1.44, h: 298.8, l: 290.4, o: 291.1, pc: 291.08, t: 1720000000 },
  AMZN: { c: 158.65, d: -0.82, dp: -0.51, h: 160.3, l: 157.1, o: 159.4, pc: 159.47, t: 1720000000 },
};

export const mockProfile = {
  country: "US",
  currency: "USD",
  exchange: "NASDAQ",
  finnhubIndustry: "Technology",
  ipo: "1980-12-12",
  logo: "https://static.finnhub.io/logo/87cb30d8-80df-11eb-8f52-0242ac130002.png",
  marketCapitalization: 2950000,
  name: "Apple Inc.",
  phone: "14089961010",
  shareOutstanding: 15441.88,
  ticker: "AAPL",
  weburl: "https://www.apple.com/",
};

export const mockProfilesBySymbol = {
  AAPL: { name: "Apple Inc.", ticker: "AAPL", exchange: "NASDAQ", industry: "Technology", marketCapitalization: 2950000, logo: "https://static.finnhub.io/logo/87cb30d8-80df-11eb-8f52-0242ac130002.png", weburl: "https://www.apple.com/", country: "US", currency: "USD", ipo: "1980-12-12" },
  GOOGL: { name: "Alphabet Inc.", ticker: "GOOGL", exchange: "NASDAQ", industry: "Technology", marketCapitalization: 1800000, logo: "https://via.placeholder.com/120?text=GOOGL", weburl: "https://www.abc.xyz/", country: "US", currency: "USD", ipo: "2004-08-19" },
  MSFT: { name: "Microsoft Corporation", ticker: "MSFT", exchange: "NASDAQ", industry: "Technology", marketCapitalization: 2300000, logo: "https://via.placeholder.com/120?text=MSFT", weburl: "https://www.microsoft.com/", country: "US", currency: "USD", ipo: "1986-03-13" },
  TSLA: { name: "Tesla Inc.", ticker: "TSLA", exchange: "NASDAQ", industry: "Automotive", marketCapitalization: 930000, logo: "https://via.placeholder.com/120?text=TSLA", weburl: "https://www.tesla.com/", country: "US", currency: "USD", ipo: "2010-06-29" },
  AMZN: { name: "Amazon.com Inc.", ticker: "AMZN", exchange: "NASDAQ", industry: "Consumer Cyclical", marketCapitalization: 1700000, logo: "https://via.placeholder.com/120?text=AMZN", weburl: "https://www.amazon.com/", country: "US", currency: "USD", ipo: "1997-05-15" },
};

export const mockWatchlist = ["AAPL", "GOOGL", "MSFT", "TSLA", "AMZN"];

export const mockCandleData = {
  s: "ok",
  c: [187.14, 188.9, 189.45, 191.2, 190.5, 192.3, 193.8, 194.6, 193.9, 196.1, 195.7, 197.5],
  h: [189.0, 191.2, 191.5, 192.4, 192.0, 193.6, 194.8, 195.2, 195.9, 197.2, 197.0, 198.0],
  l: [186.0, 187.6, 187.0, 189.3, 188.2, 190.8, 191.4, 192.7, 191.8, 194.3, 194.1, 195.8],
  o: [186.5, 188.1, 187.8, 190.2, 189.9, 191.7, 193.2, 193.9, 193.3, 195.0, 195.5, 196.9],
  t: [1717200000, 1717286400, 1717372800, 1717459200, 1717545600, 1717632000, 1717718400, 1717804800, 1717891200, 1717977600, 1718064000, 1718150400],
  v: [54321000, 48900000, 62000000, 51200000, 53000000, 60100000, 57500000, 59300000, 56000000, 61500000, 60400000, 62500000],
};

export const mockMarketNews = [
  {
    category: "general",
    datetime: 1720086400,
    headline: "Global markets pause as earnings season heats up",
    id: 1001,
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80",
    related: "MARKET",
    source: "Reuters",
    summary: "Investors are waiting on major tech reports and central bank comments ahead of the next trading session.",
    url: "https://www.reuters.com/finance/markets/global-markets-pause-2026-07-06/",
  },
  {
    category: "economy",
    datetime: 1720060000,
    headline: "Federal Reserve signals a slower pace of rate hikes",
    id: 1002,
    image: "",
    related: "FED",
    source: "Bloomberg",
    summary: "The Fed said economic activity is moderating after a strong first half of the year.",
    url: "https://www.bloomberg.com/news/articles/2026-07-06/fed-slower-rate-hikes",
  },
  {
    category: "technology",
    datetime: 1720027200,
    headline: "AI chip demand drives semiconductor stocks higher",
    id: 1003,
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
    related: "NVDA",
    source: "CNBC",
    summary: "Nvidia and other chipmakers surged as customers increased orders for artificial intelligence processors.",
    url: "https://www.cnbc.com/2026/07/06/ai-chip-demand-drives-semicon-stocks.html",
  },
];

export const mockCompanyNews = [
  {
    category: "technology",
    datetime: 1720000000,
    headline: "Apple reports record Q3 earnings",
    id: 7462837,
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80",
    related: "AAPL",
    source: "Reuters",
    summary: "Apple Inc. reported record revenue driven by services and Mac sales, beating analyst expectations.",
    url: "https://www.reuters.com/technology/apple-reports-record-q3-earnings-2026-07-06/",
  },
  {
    category: "technology",
    datetime: 1719950000,
    headline: "Apple expands AI investments with new research center",
    id: 7462838,
    image: "",
    related: "AAPL",
    source: "The Verge",
    summary: "The new research hub will focus on machine learning and next-generation device experiences.",
    url: "https://www.theverge.com/2026/07/05/apple-ai-research-center",
  },
];

export const mockMetrics = {
  metric: {
    "52WeekHigh": 199.62,
    "52WeekLow": 164.08,
    peBasicExclExtraTTM: 31.2,
    epsTTM: 6.42,
    dividendYieldIndicatedAnnual: 0.44,
    beta: 1.24,
  },
};

export const mockSearchResults = [
  { description: "Apple Inc", displaySymbol: "AAPL", symbol: "AAPL", type: "Common Stock" },
  { description: "Alphabet Inc", displaySymbol: "GOOGL", symbol: "GOOGL", type: "Common Stock" },
  { description: "Microsoft Corporation", displaySymbol: "MSFT", symbol: "MSFT", type: "Common Stock" },
  { description: "Tesla Inc", displaySymbol: "TSLA", symbol: "TSLA", type: "Common Stock" },
  { description: "Amazon.com Inc", displaySymbol: "AMZN", symbol: "AMZN", type: "Common Stock" },
  { description: "NVIDIA Corporation", displaySymbol: "NVDA", symbol: "NVDA", type: "Common Stock" },
  { description: "Meta Platforms Inc", displaySymbol: "META", symbol: "META", type: "Common Stock" },
  { description: "JPMorgan Chase & Co.", displaySymbol: "JPM", symbol: "JPM", type: "Common Stock" },
];
