# 📋 StockPulse — Technical Specification

**Version:** 1.0  
**Date:** July 2026  
**Status:** Draft  

---

## 1. Purpose

This document defines the technical requirements, API contracts, data models, UI components, and behaviour specifications for the StockPulse web application.

---

## 2. Scope

StockPulse is a client-side single-page application (SPA) that allows users to:
- Search and view real-time (or delayed) stock quotes
- Visualise price history via charts
- Maintain a personal watchlist
- Read relevant market news
- Use a chat-style assistant to place buy/sell commands and request portfolio info

Out of scope (v1.0): User authentication, portfolio tracking, order placement, push notifications.

---

## 3. API Specification

### 3.1 Data Provider
**Provider:** Finnhub Stock API  
**Base URL:** `https://finnhub.io/api/v1`  
**Authentication:** API key passed as query param `?token=YOUR_KEY`  
**Rate Limit (Free):** 60 API calls/minute  
**Data Delay (Free):** 15 minutes for US stocks  

### 3.2 Endpoint Contracts

#### GET /quote
Returns real-time quote for a symbol.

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

| Field | Type | Description |
|---|---|---|
| c | float | Current price |
| d | float | Change (absolute) |
| dp | float | Change (percent) |
| h | float | Day high |
| l | float | Day low |
| o | float | Open price |
| pc | float | Previous close |
| t | int | Unix timestamp |

---

#### GET /stock/profile2
Returns company profile information.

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
  "logo": "https://static.finnhub.io/logo/...",
  "marketCapitalization": 2950000,
  "name": "Apple Inc.",
  "phone": "14089961010",
  "shareOutstanding": 15441.88,
  "ticker": "AAPL",
  "weburl": "https://www.apple.com/"
}
```

---

#### GET /stock/candle
Returns OHLCV data for charting.

**Request**
```
GET https://finnhub.io/api/v1/stock/candle
  ?symbol=AAPL
  &resolution=D
  &from=1717200000
  &to=1720000000
  &token=YOUR_KEY
```

| Param | Options | Description |
|---|---|---|
| resolution | 1, 5, 15, 30, 60, D, W, M | Candle interval |
| from | Unix timestamp | Start date |
| to | Unix timestamp | End date |

**Response**
```json
{
  "c": [187.14, 188.90, 189.45],
  "h": [189.00, 191.20, 191.50],
  "l": [186.00, 187.60, 187.00],
  "o": [186.50, 188.10, 187.80],
  "s": "ok",
  "t": [1717200000, 1717286400, 1717372800],
  "v": [54321000, 48900000, 62000000]
}
```

---

#### GET /search
Symbol/company search.

**Request**
```
GET https://finnhub.io/api/v1/search?q=apple&token=YOUR_KEY
```

**Response**
```json
{
  "count": 3,
  "result": [
    { "description": "Apple Inc", "displaySymbol": "AAPL", "symbol": "AAPL", "type": "Common Stock" },
    { "description": "Apple Hospitality REIT", "displaySymbol": "APLE", "symbol": "APLE", "type": "Common Stock" }
  ]
}
```

---

#### GET /company-news
Fetches news articles for a given stock.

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
    "headline": "Apple Reports Record Q3 Earnings",
    "id": 7462837,
    "image": "https://...",
    "related": "AAPL",
    "source": "Reuters",
    "summary": "Apple Inc. reported record revenue...",
    "url": "https://..."
  }
]
```

---

#### GET /stock/metric
Returns key financial metrics.

**Request**
```
GET https://finnhub.io/api/v1/stock/metric?symbol=AAPL&metric=all&token=YOUR_KEY
```

**Key Fields in Response**
```json
{
  "metric": {
    "52WeekHigh": 199.62,
    "52WeekLow": 164.08,
    "peBasicExclExtraTTM": 31.2,
    "epsTTM": 6.42,
    "dividendYieldIndicatedAnnual": 0.44,
    "beta": 1.24
  }
}
```

---

## 4. Data Models (Frontend)

### 4.1 StockQuote
```typescript
interface StockQuote {
  symbol: string;
  currentPrice: number;
  change: number;
  changePercent: number;
  dayHigh: number;
  dayLow: number;
  openPrice: number;
  prevClose: number;
  timestamp: number;
}
```

### 4.2 CompanyProfile
```typescript
interface CompanyProfile {
  name: string;
  ticker: string;
  exchange: string;
  industry: string;
  marketCap: number;         // in millions USD
  logo: string;
  website: string;
  country: string;
  currency: string;
  ipoDate: string;
}
```

### 4.3 CandleData
```typescript
interface CandleData {
  timestamps: number[];
  open: number[];
  high: number[];
  low: number[];
  close: number[];
  volume: number[];
}
```

### 4.4 NewsArticle
```typescript
interface NewsArticle {
  id: number;
  headline: string;
  summary: string;
  source: string;
  url: string;
  image: string;
  datetime: number;
  category: string;
}
```

### 4.5 Watchlist
```typescript
type Watchlist = string[];  // Array of ticker symbols, stored in localStorage
```

### 4.6 PortfolioHolding
```typescript
interface PortfolioHolding {
  symbol: string;
  name?: string;           // Full company name for display
  shares: number;
  avgCost: number;
}
```

### 4.7 PortfolioSummary
```typescript
interface PortfolioSummary {
  balance: number;
  holdings: PortfolioHolding[];
}
```

---

## 5. Component Specification

### 5.1 SearchBar
| Property | Type | Description |
|---|---|---|
| onSelect | (symbol: string) => void | Callback when user picks a result |
| placeholder | string | Input placeholder text |

**Behaviour:**
- Debounce input by 400ms before firing API call
- Show dropdown with up to 8 results
- Clear results on blur after 200ms delay
- Show spinner while loading

---

### 5.2 StockCard
| Property | Type | Description |
|---|---|---|
| symbol | string | Ticker symbol |
| quote | StockQuote | Price data |
| profile | CompanyProfile | Company info |
| onClick | () => void | Navigate to detail page |

**Behaviour:**
- Green colour if change > 0, red if < 0
- Show logo if available, else initials fallback
- Format large numbers: 2950000 → $2.95T

---

### 5.3 PriceChart
| Property | Type | Description |
|---|---|---|
| symbol | string | Ticker symbol |
| data | CandleData | OHLCV data |
| period | '1D' \| '1W' \| '1M' \| '1Y' | Selected time range |
| onPeriodChange | (p: string) => void | Tab change callback |

**Behaviour:**
- Line chart using Chart.js / Recharts
- Period tabs: 1D, 1W, 1M, 1Y
- Tooltip showing price + date on hover
- Chart line colour green if current > open, else red
- Show volume bars at bottom (secondary axis)

---

### 5.4 Watchlist
| Property | Type | Description |
|---|---|---|
| symbols | string[] | Array of watched tickers |
| onRemove | (symbol: string) => void | Remove from watchlist |
| onSelect | (symbol: string) => void | View stock detail |

**Behaviour:**
- Persisted to `localStorage` key `stockpulse_watchlist`
- Max 20 symbols
- Show live price update every 30 seconds
- Drag to reorder (optional v1.1)

---

### 5.5 NewsCard
| Property | Type | Description |
|---|---|---|
| article | NewsArticle | Article data |

**Behaviour:**
- Clicking opens URL in new tab
- Show relative time (e.g. "2 hours ago")
- Truncate summary at 120 characters
- Fallback image if article image is missing

---

### 5.6 Portfolio
| Property | Type | Description |
|---|---|---|
| balance | number | Available cash balance |
| holdings | PortfolioHolding[] | Current user holdings |
| onSelect | (symbol: string) => void | View stock detail |

**Behaviour:**
- Show available cash balance starting at $10,000
- Display each holding with company name, symbol, shares, average cost, and invested value
- Show portfolio total value, invested capital, cash available, and number of holdings
- Show allocation bars for each holding as a percent of invested capital
- Link each holding to the stock detail page
- Show empty state when no holdings exist

### 5.7 TradeAssistant
| Property | Type | Description |
|---|---|---|
| onUpdatePortfolio | () => void | Refresh portfolio after trade actions |

**Behaviour:**
- Accept natural language commands such as "buy 5 AAPL" or "sell 3 TSLA"
- Support quick command buttons for common actions like buying, selling, portfolio review, and cash balance checks
- Use current quote data for trade price calculations and total cost updates
- Display chat messages for user input and assistant response in a chat panel format
- Support portfolio queries, cash balance checks, holdings summaries, and simple help prompts
- Update the simulated portfolio and cash balance after successful buy/sell actions
- Provide a fallback help response when a command is not recognized
- Work in demo mode with mock or fallback market data when live API data is unavailable

---

## 6. Page Specifications

### 6.1 Dashboard (Home)
**URL:** `/`  
**Sections:**
1. Search bar (top centre)
2. Market overview strip — top 5 indices (S&P 500, NASDAQ, DOW, FTSE, Nifty)
3. Cash balance and portfolio summary
4. Trade assistant chat panel for buy/sell commands and portfolio queries
5. Watchlist cards grid
6. Latest market news feed

---

### 6.2 Stock Detail
**URL:** `/stock/:symbol`  
**Sections:**
1. Company header (logo, name, exchange, industry)
2. Price quote block (current price, change, % change)
3. Price chart with period selector
4. Key metrics panel (52W High/Low, P/E, EPS, Dividend Yield, Beta)
5. Company news feed (last 10 articles)
6. Add to / Remove from Watchlist button
7. Buy / Sell controls with quantity input
8. Display current cash balance, holdings for selected symbol, and transaction feedback

---

## 7. Error Handling

| Error | UI Behaviour |
|---|---|
| API rate limit (429) | Show toast: "Rate limit reached. Try again in 1 minute." |
| Symbol not found | Show empty state: "No results found for [query]" |
| Network error | Show banner: "Unable to connect. Check your internet." |
| Candle data unavailable | Show message: "Chart data not available for this symbol" |
| API key missing | Fall back silently to mock data, show "Demo Mode" badge |

---

## 8. Performance Requirements

| Metric | Target |
|---|---|
| First Contentful Paint | < 1.5s |
| Time to Interactive | < 3s |
| API response cache | 60 seconds (client-side) |
| Search debounce | 400ms |
| Watchlist refresh interval | 30 seconds |
| Bundle size (gzipped) | < 200KB |

---

## 9. Environment Variables

```env
VITE_FINNHUB_API_KEY=your_finnhub_api_key_here
VITE_USE_MOCK_DATA=false        # Set to true for offline dev
VITE_CACHE_TTL_SECONDS=60
```

---

## 10. Dummy / Mock Data Reference

Use these tickers for development and testing:

| Symbol | Company | Exchange |
|---|---|---|
| AAPL | Apple Inc. | NASDAQ |
| GOOGL | Alphabet Inc. | NASDAQ |
| MSFT | Microsoft Corp. | NASDAQ |
| TSLA | Tesla Inc. | NASDAQ |
| AMZN | Amazon.com Inc. | NASDAQ |
| NVDA | NVIDIA Corp. | NASDAQ |
| META | Meta Platforms | NASDAQ |
| JPM | JPMorgan Chase | NYSE |

---

## 11. Out of Scope (Future Versions)

| Feature | Version |
|---|---|
| User login / auth | v2.0 |
| Portfolio P&L tracking | v2.0 |
| Price alerts / notifications | v2.0 |
| Options chain data | v2.1 |
| Crypto markets | v2.1 |
| Dark / light mode toggle | v1.1 |
| CSV export of watchlist | v1.1 |

---

## 12. Revision History

| Version | Date | Author | Notes |
|---|---|---|---|
| 1.0 | July 2026 | — | Initial draft |
