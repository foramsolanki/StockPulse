# 📈 StockPulse — Project Plan

## Project Overview
**Project Name:** StockPulse  
**Type:** Stock Market Web Application  
**Data Source:** Finnhub API (Free Tier)  
**API Base URL:** `https://finnhub.io/api/v1`  
**API Key:** Register free at https://finnhub.io  

---

## Goals
- Build a responsive stock market dashboard with real-time and historical data
- Allow users to search stocks, view charts, and track a watchlist
- Use Finnhub's free public API for all market data
- Keep the stack simple: HTML/CSS/JS (or React frontend) + no backend required

---

## Phases & Milestones

### Phase 1 — Setup & Foundation (Week 1)
| Task | Description | Owner | Status |
|---|---|---|---|
| Project scaffold | Create folder structure, install dependencies | Dev | ⬜ Todo |
| API integration | Connect to Finnhub, test endpoints | Dev | ⬜ Todo |
| UI wireframes | Design dashboard, search, stock detail pages | Designer | ⬜ Todo |
| Dummy data layer | Create mock JSON fallback for offline dev | Dev | ⬜ Todo |

### Phase 2 — Core Features (Week 2–3)
| Task | Description | Owner | Status |
|---|---|---|---|
| Stock search | Search by ticker symbol or company name | Dev | ⬜ Todo |
| Quote display | Show live price, change, % change, volume | Dev | ⬜ Todo |
| Price chart | Line chart with 1D / 1W / 1M / 1Y views | Dev | ⬜ Todo |
| Company profile | Logo, name, industry, market cap, description | Dev | ⬜ Todo |
| Watchlist | Add/remove stocks, persist in localStorage | Dev | ⬜ Todo |

### Phase 3 — Extended Features (Week 4)
| Task | Description | Owner | Status |
|---|---|---|---|
| Market overview | Top gainers, losers, most active | Dev | ⬜ Todo |
| News feed | Latest news per stock via Finnhub news API | Dev | ⬜ Todo |
| Financials panel | EPS, P/E ratio, 52-week high/low | Dev | ⬜ Todo |
| Responsive design | Mobile-first layout, works on all screens | Dev | ⬜ Todo |

### Phase 4 — Polish & Launch (Week 5)
| Task | Description | Owner | Status |
|---|---|---|---|
| Error handling | API rate limit messages, empty states | Dev | ⬜ Todo |
| Loading skeletons | Skeleton UI while data fetches | Dev | ⬜ Todo |
| Performance | Debounce search, cache API responses | Dev | ⬜ Todo |
| Deployment | Deploy to Vercel / Netlify / GitHub Pages | Dev | ⬜ Todo |

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React (Vite) or plain HTML/CSS/JS |
| Charts | Chart.js or Recharts |
| Styling | Tailwind CSS |
| API | Finnhub REST API |
| State | React useState / localStorage |
| Deployment | Vercel (free) |

---

## Folder Structure

```
stockpulse/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── SearchBar.jsx
│   │   ├── StockCard.jsx
│   │   ├── PriceChart.jsx
│   │   ├── Watchlist.jsx
│   │   ├── NewsCard.jsx
│   │   └── MarketOverview.jsx
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   └── StockDetail.jsx
│   ├── services/
│   │   ├── api.js           ← All Finnhub API calls
│   │   └── mockData.js      ← Dummy data fallback
│   ├── App.jsx
│   └── main.jsx
├── .env                     ← VITE_FINNHUB_API_KEY=your_key
├── package.json
└── README.md
```

---

## API Endpoints Used (Finnhub Free Tier)

| Feature | Endpoint |
|---|---|
| Stock quote | `GET /quote?symbol=AAPL` |
| Company profile | `GET /stock/profile2?symbol=AAPL` |
| Candle (chart) data | `GET /stock/candle?symbol=AAPL&resolution=D&from=...&to=...` |
| Symbol search | `GET /search?q=apple` |
| Company news | `GET /company-news?symbol=AAPL&from=...&to=...` |
| Basic financials | `GET /stock/metric?symbol=AAPL&metric=all` |
| Market news | `GET /news?category=general` |

---

## Dummy Data (for Offline / Development)

When the API key is not set or rate limit is hit, the app falls back to `mockData.js`:

```js
// src/services/mockData.js
export const mockQuote = {
  c: 189.45,       // Current price
  d: 2.31,         // Change
  dp: 1.24,        // Change percent
  h: 191.20,       // High
  l: 187.60,       // Low
  o: 188.10,       // Open
  pc: 187.14,      // Previous close
};

export const mockProfile = {
  name: "Apple Inc.",
  ticker: "AAPL",
  exchange: "NASDAQ",
  industry: "Technology",
  marketCapitalization: 2950000,
  logo: "https://static.finnhub.io/logo/87cb30d8-80df-11eb-8f52-0242ac130002.png",
  weburl: "https://www.apple.com",
};

export const mockWatchlist = ["AAPL", "GOOGL", "MSFT", "TSLA", "AMZN"];
```

---

## Risks & Mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| Finnhub free tier rate limit (60/min) | Medium | Cache responses, debounce search |
| API key exposed on frontend | High | Use env variables, proxy in prod |
| Real-time data delay (free tier = 15 min delay) | Low | Label data as "delayed" in UI |
| Candle data not available for all symbols | Medium | Fallback to mock chart data |

---

## Deliverables
- [ ] Working web app deployed online
- [ ] Source code on GitHub
- [ ] This project plan
- [ ] Technical spec document (`SPEC.md`)
- [ ] README with setup instructions
