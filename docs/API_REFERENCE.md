# 📡 StockPulse — API Reference

**Version:** 1.0  
**Date:** July 2026  
**Provider:** Finnhub Stock API  
**Base URL:** `https://finnhub.io/api/v1`  
**Docs:** https://finnhub.io/docs/api  

---

## 🔑 Authentication

Every request requires your API key passed as a query parameter.

```
https://finnhub.io/api/v1/{endpoint}?token=YOUR_API_KEY
```

Get your free API key at → https://finnhub.io

Store it in your `.env` file:
```env
VITE_FINNHUB_API_KEY=your api keys
```

Use it in code:
```js
const API_KEY = import.meta.env.VITE_FINNHUB_API_KEY;
const BASE_URL = "https://finnhub.io/api/v1";
```

---

## ⚠️ Rate Limits

| Plan | Calls/Minute | Data Delay |
|---|---|---|
| Free | 60 | 15 minutes |
| Starter ($50/mo) | 300 | Real-time |
| Premium ($200/mo) | Unlimited | Real-time |

**Tip:** Cache every response for 60 seconds on the client to stay within limits.

---

## ❌ Error Codes

| Code | Meaning | What To Do |
|---|---|---|
| 400 | Bad request / missing param | Check your query params |
| 401 | Unauthorized | API key is missing |
| 403 | Forbidden | API key invalid or no access |
| 429 | Too many requests | Rate limit hit — wait 1 minute |
| 500 | Server error | Finnhub issue — retry after delay |

---

## 📋 Endpoints

---

### 1. 📈 Stock Quote

Returns the latest price, change, and OHLC data for a stock.

**Used In:** `StockCard`, `StockDetail`, `Watchlist`

**Endpoint**
```
GET /quote
```

**Parameters**
| Param | Type | Required | Description |
|---|---|---|---|
| symbol | string | ✅ Yes | Stock ticker (e.g. AAPL) |
| token | string | ✅ Yes | Your API key |

**Request**
```
GET https://finnhub.io/api/v1/quote?symbol=AAPL&token=YOUR_KEY
```

**Response**
```json
{
  "c": 189.45,
  "d": 2.31,
  "dp": 1.24,
  "h": 191.20,
  "l": 187.60,
  "o": 188.10,
  "pc": 187.14,
  "t": 1720000000
}
```

**Field Descriptions**
| Field | Type | Description |
|---|---|---|
| c | float | Current price |
| d | float | Price change (absolute) |
| dp | float | Price change (percent) |
| h | float | Day high |
| l | float | Day low |
| o | float | Open price |
| pc | float | Previous close price |
| t | int | Unix timestamp of last update |

**JavaScript Code**
```js
const getQuote = async (symbol) => {
  try {
    const res = await fetch(
      `${BASE_URL}/quote?symbol=${symbol}&token=${API_KEY}`
    );
    if (!res.ok) throw new Error(`Error: ${res.status}`);
    const data = await res.json();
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
    console.error("getQuote failed:", err);
    return null;
  }
};
```

**Mock Data (Offline / Dev)**
```json
{
  "c": 189.45,
  "d": 2.31,
  "dp": 1.24,
  "h": 191.20,
  "l": 187.60,
  "o": 188.10,
  "pc": 187.14,
  "t": 1720000000
}
```

---

### 2. 🏢 Company Profile

Returns company information including name, logo, industry, and market cap.

**Used In:** `StockDetail`, `StockCard`

**Endpoint**
```
GET /stock/profile2
```

**Parameters**
| Param | Type | Required | Description |
|---|---|---|---|
| symbol | string | ✅ Yes | Stock ticker (e.g. MSFT) |
| token | string | ✅ Yes | Your API key |

**Request**
```
GET https://finnhub.io/api/v1/stock/profile2?symbol=AAPL&token=YOUR_KEY
```

**Response**
```json
{
  "country": "US",
  "currency": "USD",
  "exchange": "NASDAQ",
  "finnhubIndustry": "Technology",
  "ipo": "1980-12-12",
  "logo": "https://static.finnhub.io/logo/87cb30d8.png",
  "marketCapitalization": 2950000,
  "name": "Apple Inc.",
  "phone": "14089961010",
  "shareOutstanding": 15441.88,
  "ticker": "AAPL",
  "weburl": "https://www.apple.com/"
}
```

**Field Descriptions**
| Field | Type | Description |
|---|---|---|
| name | string | Full company name |
| ticker | string | Stock symbol |
| exchange | string | Exchange (NASDAQ, NYSE, etc.) |
| finnhubIndustry | string | Industry category |
| marketCapitalization | float | Market cap in millions USD |
| logo | string | URL of company logo image |
| weburl | string | Company website |
| ipo | string | IPO date (YYYY-MM-DD) |
| country | string | Country code |
| currency | string | Trading currency |
| shareOutstanding | float | Shares outstanding (millions) |

**JavaScript Code**
```js
const getCompanyProfile = async (symbol) => {
  try {
    const res = await fetch(
      `${BASE_URL}/stock/profile2?symbol=${symbol}&token=${API_KEY}`
    );
    if (!res.ok) throw new Error(`Error: ${res.status}`);
    const data = await res.json();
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
    console.error("getCompanyProfile failed:", err);
    return null;
  }
};
```

**Mock Data (Offline / Dev)**
```json
{
  "country": "US",
  "currency": "USD",
  "exchange": "NASDAQ",
  "finnhubIndustry": "Technology",
  "ipo": "1980-12-12",
  "logo": "https://static.finnhub.io/logo/87cb30d8.png",
  "marketCapitalization": 2950000,
  "name": "Apple Inc.",
  "ticker": "AAPL",
  "weburl": "https://www.apple.com/"
}
```

---

### 3. 📊 Stock Candle (Chart Data)

Returns OHLCV (Open, High, Low, Close, Volume) historical data for charting.

**Used In:** `PriceChart`

**Endpoint**
```
GET /stock/candle
```

**Parameters**
| Param | Type | Required | Description |
|---|---|---|---|
| symbol | string | ✅ Yes | Stock ticker |
| resolution | string | ✅ Yes | Candle interval (see below) |
| from | int | ✅ Yes | Start date as Unix timestamp |
| to | int | ✅ Yes | End date as Unix timestamp |
| token | string | ✅ Yes | Your API key |

**Resolution Options**
| Value | Interval |
|---|---|
| 1 | 1 minute |
| 5 | 5 minutes |
| 15 | 15 minutes |
| 30 | 30 minutes |
| 60 | 1 hour |
| D | 1 day |
| W | 1 week |
| M | 1 month |

**Request**
```
GET https://finnhub.io/api/v1/stock/candle
  ?symbol=AAPL
  &resolution=D
  &from=1717200000
  &to=1720000000
  &token=YOUR_KEY
```

**Response**
```json
{
  "c": [187.14, 188.90, 189.45, 190.20, 188.75],
  "h": [189.00, 191.20, 191.50, 192.00, 190.10],
  "l": [186.00, 187.60, 187.00, 188.50, 187.30],
  "o": [186.50, 188.10, 187.80, 189.00, 188.90],
  "s": "ok",
  "t": [1717200000, 1717286400, 1717372800, 1717459200, 1717545600],
  "v": [54321000, 48900000, 62000000, 71200000, 39800000]
}
```

**Field Descriptions**
| Field | Type | Description |
|---|---|---|
| c | float[] | Array of closing prices |
| h | float[] | Array of daily highs |
| l | float[] | Array of daily lows |
| o | float[] | Array of opening prices |
| v | int[] | Array of volumes |
| t | int[] | Array of Unix timestamps |
| s | string | Status: "ok" or "no_data" |

**Time Range Helper**
```js
const getTimeRange = (period) => {
  const to = Math.floor(Date.now() / 1000);
  const ranges = {
    "1D": to - 86400,
    "1W": to - 7 * 86400,
    "1M": to - 30 * 86400,
    "1Y": to - 365 * 86400,
  };
  return { from: ranges[period], to };
};
```

**JavaScript Code**
```js
const getCandleData = async (symbol, period = "1M") => {
  const { from, to } = getTimeRange(period);
  const resolution = period === "1D" ? "30" : "D";
  try {
    const res = await fetch(
      `${BASE_URL}/stock/candle?symbol=${symbol}&resolution=${resolution}&from=${from}&to=${to}&token=${API_KEY}`
    );
    if (!res.ok) throw new Error(`Error: ${res.status}`);
    const data = await res.json();
    if (data.s === "no_data") return null;
    return {
      timestamps: data.t,
      open: data.o,
      high: data.h,
      low: data.l,
      close: data.c,
      volume: data.v,
    };
  } catch (err) {
    console.error("getCandleData failed:", err);
    return null;
  }
};
```

**Mock Data (Offline / Dev)**
```json
{
  "c": [187.14, 188.90, 189.45, 190.20, 188.75, 191.30, 192.10],
  "h": [189.00, 191.20, 191.50, 192.00, 190.10, 193.00, 193.50],
  "l": [186.00, 187.60, 187.00, 188.50, 187.30, 190.00, 190.80],
  "o": [186.50, 188.10, 187.80, 189.00, 188.90, 190.50, 191.20],
  "s": "ok",
  "t": [1717200000, 1717286400, 1717372800, 1717459200, 1717545600, 1717632000, 1717718400],
  "v": [54321000, 48900000, 62000000, 71200000, 39800000, 55100000, 48200000]
}
```

---

### 4. 🔍 Symbol Search

Search for stocks by company name or ticker symbol.

**Used In:** `SearchBar`

**Endpoint**
```
GET /search
```

**Parameters**
| Param | Type | Required | Description |
|---|---|---|---|
| q | string | ✅ Yes | Search query (name or ticker) |
| token | string | ✅ Yes | Your API key |

**Request**
```
GET https://finnhub.io/api/v1/search?q=apple&token=YOUR_KEY
```

**Response**
```json
{
  "count": 3,
  "result": [
    {
      "description": "Apple Inc",
      "displaySymbol": "AAPL",
      "symbol": "AAPL",
      "type": "Common Stock"
    },
    {
      "description": "Apple Hospitality REIT Inc",
      "displaySymbol": "APLE",
      "symbol": "APLE",
      "type": "Common Stock"
    },
    {
      "description": "Apple Inc CDR",
      "displaySymbol": "AAPL:CC",
      "symbol": "AAPL:CC",
      "type": "CDR"
    }
  ]
}
```

**Field Descriptions**
| Field | Type | Description |
|---|---|---|
| count | int | Total number of results |
| result | array | List of matching symbols |
| description | string | Full company name |
| displaySymbol | string | Display ticker |
| symbol | string | Actual ticker used for API calls |
| type | string | Security type (Common Stock, ETF, etc.) |

**JavaScript Code**
```js
const searchSymbol = async (query) => {
  if (!query || query.length < 1) return [];
  try {
    const res = await fetch(
      `${BASE_URL}/search?q=${encodeURIComponent(query)}&token=${API_KEY}`
    );
    if (!res.ok) throw new Error(`Error: ${res.status}`);
    const data = await res.json();
    // Filter common stocks only
    return data.result
      .filter((item) => item.type === "Common Stock")
      .slice(0, 8);
  } catch (err) {
    console.error("searchSymbol failed:", err);
    return [];
  }
};
```

**Mock Data (Offline / Dev)**
```json
{
  "count": 4,
  "result": [
    { "description": "Apple Inc", "displaySymbol": "AAPL", "symbol": "AAPL", "type": "Common Stock" },
    { "description": "Microsoft Corp", "displaySymbol": "MSFT", "symbol": "MSFT", "type": "Common Stock" },
    { "description": "Tesla Inc", "displaySymbol": "TSLA", "symbol": "TSLA", "type": "Common Stock" },
    { "description": "Amazon.com Inc", "displaySymbol": "AMZN", "symbol": "AMZN", "type": "Common Stock" }
  ]
}
```

---

### 5. 📰 Company News

Returns latest news articles related to a specific stock.

**Used In:** `NewsCard`, `StockDetail`

**Endpoint**
```
GET /company-news
```

**Parameters**
| Param | Type | Required | Description |
|---|---|---|---|
| symbol | string | ✅ Yes | Stock ticker |
| from | string | ✅ Yes | Start date (YYYY-MM-DD) |
| to | string | ✅ Yes | End date (YYYY-MM-DD) |
| token | string | ✅ Yes | Your API key |

**Request**
```
GET https://finnhub.io/api/v1/company-news
  ?symbol=AAPL
  &from=2026-06-01
  &to=2026-07-06
  &token=YOUR_KEY
```

**Response (array)**
```json
[
  {
    "category": "technology",
    "datetime": 1720000000,
    "headline": "Apple Reports Record Q3 2026 Earnings",
    "id": 7462837,
    "image": "https://example.com/image.jpg",
    "related": "AAPL",
    "source": "Reuters",
    "summary": "Apple Inc. reported record revenue of $98.5 billion in Q3 2026, beating analyst expectations.",
    "url": "https://reuters.com/article/..."
  }
]
```

**Field Descriptions**
| Field | Type | Description |
|---|---|---|
| id | int | Unique article ID |
| headline | string | Article title |
| summary | string | Short article summary |
| source | string | News source name |
| url | string | Link to full article |
| image | string | Article thumbnail image URL |
| datetime | int | Unix timestamp of publication |
| category | string | News category |
| related | string | Related ticker symbol |

**JavaScript Code**
```js
const getCompanyNews = async (symbol, days = 7) => {
  const to = new Date().toISOString().split("T")[0];
  const from = new Date(Date.now() - days * 86400000)
    .toISOString()
    .split("T")[0];
  try {
    const res = await fetch(
      `${BASE_URL}/company-news?symbol=${symbol}&from=${from}&to=${to}&token=${API_KEY}`
    );
    if (!res.ok) throw new Error(`Error: ${res.status}`);
    const data = await res.json();
    return data.slice(0, 10); // Return latest 10 articles
  } catch (err) {
    console.error("getCompanyNews failed:", err);
    return [];
  }
};
```

**Mock Data (Offline / Dev)**
```json
[
  {
    "category": "technology",
    "datetime": 1720000000,
    "headline": "Apple Reports Record Q3 2026 Earnings",
    "id": 7462837,
    "image": "https://picsum.photos/200/120",
    "related": "AAPL",
    "source": "Reuters",
    "summary": "Apple Inc. reported record revenue of $98.5 billion in Q3 2026, beating analyst expectations by a wide margin.",
    "url": "https://reuters.com"
  },
  {
    "category": "technology",
    "datetime": 1719950000,
    "headline": "Apple Vision Pro 2 Rumoured for 2027 Launch",
    "id": 7462900,
    "image": "https://picsum.photos/200/121",
    "related": "AAPL",
    "source": "Bloomberg",
    "summary": "Sources close to Apple suggest a second-generation Vision Pro headset is in development.",
    "url": "https://bloomberg.com"
  }
]
```

---

### 6. 📉 Basic Financials (Key Metrics)

Returns key financial metrics like P/E ratio, EPS, 52-week range, beta, and dividend yield.

**Used In:** `StockDetail`

**Endpoint**
```
GET /stock/metric
```

**Parameters**
| Param | Type | Required | Description |
|---|---|---|---|
| symbol | string | ✅ Yes | Stock ticker |
| metric | string | ✅ Yes | Always pass `all` |
| token | string | ✅ Yes | Your API key |

**Request**
```
GET https://finnhub.io/api/v1/stock/metric?symbol=AAPL&metric=all&token=YOUR_KEY
```

**Response**
```json
{
  "metric": {
    "52WeekHigh": 199.62,
    "52WeekHighDate": "2026-05-14",
    "52WeekLow": 164.08,
    "52WeekLowDate": "2025-09-03",
    "10DayAverageTradingVolume": 58432100.5,
    "beta": 1.24,
    "dividendYieldIndicatedAnnual": 0.44,
    "epsTTM": 6.42,
    "peBasicExclExtraTTM": 31.2,
    "marketCapitalization": 2950000,
    "revenuePerShareTTM": 24.34,
    "roeTTM": 160.58,
    "currentRatioAnnual": 1.07
  },
  "series": {},
  "symbol": "AAPL"
}
```

**Key Fields Used in App**
| Field | Description |
|---|---|
| 52WeekHigh | Highest price in last 52 weeks |
| 52WeekLow | Lowest price in last 52 weeks |
| beta | Stock volatility vs market |
| dividendYieldIndicatedAnnual | Annual dividend yield % |
| epsTTM | Earnings per share (trailing 12 months) |
| peBasicExclExtraTTM | Price to earnings ratio |
| 10DayAverageTradingVolume | Average daily volume |

**JavaScript Code**
```js
const getFinancialMetrics = async (symbol) => {
  try {
    const res = await fetch(
      `${BASE_URL}/stock/metric?symbol=${symbol}&metric=all&token=${API_KEY}`
    );
    if (!res.ok) throw new Error(`Error: ${res.status}`);
    const data = await res.json();
    const m = data.metric;
    return {
      week52High: m["52WeekHigh"],
      week52Low: m["52WeekLow"],
      beta: m["beta"],
      dividendYield: m["dividendYieldIndicatedAnnual"],
      eps: m["epsTTM"],
      peRatio: m["peBasicExclExtraTTM"],
      avgVolume: m["10DayAverageTradingVolume"],
    };
  } catch (err) {
    console.error("getFinancialMetrics failed:", err);
    return null;
  }
};
```

**Mock Data (Offline / Dev)**
```json
{
  "metric": {
    "52WeekHigh": 199.62,
    "52WeekLow": 164.08,
    "beta": 1.24,
    "dividendYieldIndicatedAnnual": 0.44,
    "epsTTM": 6.42,
    "peBasicExclExtraTTM": 31.2,
    "10DayAverageTradingVolume": 58432100
  }
}
```

---

## 🧩 Complete API Service File

Put this in `src/services/api.js` — all 6 endpoints in one file:

```js
const API_KEY = import.meta.env.VITE_FINNHUB_API_KEY;
const BASE_URL = "https://finnhub.io/api/v1";
const cache = {};

const fetchWithCache = async (url) => {
  if (cache[url] && Date.now() - cache[url].time < 60000) {
    return cache[url].data;
  }
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  cache[url] = { data, time: Date.now() };
  return data;
};

export const getQuote = (symbol) =>
  fetchWithCache(`${BASE_URL}/quote?symbol=${symbol}&token=${API_KEY}`);

export const getCompanyProfile = (symbol) =>
  fetchWithCache(`${BASE_URL}/stock/profile2?symbol=${symbol}&token=${API_KEY}`);

export const getCandleData = (symbol, from, to, resolution = "D") =>
  fetchWithCache(`${BASE_URL}/stock/candle?symbol=${symbol}&resolution=${resolution}&from=${from}&to=${to}&token=${API_KEY}`);

export const searchSymbol = (query) =>
  fetchWithCache(`${BASE_URL}/search?q=${encodeURIComponent(query)}&token=${API_KEY}`);

export const getCompanyNews = (symbol, from, to) =>
  fetchWithCache(`${BASE_URL}/company-news?symbol=${symbol}&from=${from}&to=${to}&token=${API_KEY}`);

export const getFinancialMetrics = (symbol) =>
  fetchWithCache(`${BASE_URL}/stock/metric?symbol=${symbol}&metric=all&token=${API_KEY}`);
```

---

## 🧪 Dev Symbols for Testing

| Symbol | Company | Good For Testing |
|---|---|---|
| AAPL | Apple Inc. | General — most data available |
| MSFT | Microsoft | Profile + financials |
| TSLA | Tesla | High volume + volatility |
| GOOGL | Alphabet | News feed |
| AMZN | Amazon | Chart data |
| NVDA | NVIDIA | Recent high growth stock |
| JPM | JPMorgan | Dividend yield |
| META | Meta Platforms | Social/tech sector |

---

## 📁 Where This File Lives

```
stockpulse/
├── API_REFERENCE.md     ✅ this file
├── PROJECT_PLAN.md
├── SPEC.md
├── src/
│   └── services/
│       └── api.js       ← paste the service code here
```

---

## 🔗 Useful Links

- Finnhub Docs: https://finnhub.io/docs/api
- Free API Key: https://finnhub.io
- API Status: https://status.finnhub.io
