# StockPulse

StockPulse is a React app (Vite) that lets users search stocks, view price charts, read market news, maintain a watchlist, and simulate trading with a built-in chat-style Trade Assistant.

## Spec-driven development

This project was built using a spec-first workflow. The implementation was guided by the requirements in `docs/SPEC.md`, which defined the app goals, API contracts, data models, UI components, pages, and expected behaviors before coding began.

### What spec-driven development means here

- The spec served as the blueprint for the project.
- Features were implemented by mapping them to concrete requirements in the spec.
- UI components and services were designed around the documented data structures and endpoints.
- The app was built incrementally, checking each feature against the spec rather than improvising as development progressed.

### How the spec was used in this project

1. The specification described the core product scope: stock search, charts, watchlist, news, and portfolio/trading features.
2. It defined the required API integration points, especially Finnhub endpoints such as quote, profile, candle, search, and news.
3. It documented the frontend data models for quotes, profiles, charts, portfolio holdings, and news articles.
4. It guided the implementation of key UI pages like the dashboard and stock detail view.
5. It helped structure the implementation of the Trade Assistant, portfolio card, and demo/mock fallback experience.

### Why this approach was useful

Using a specification made the development process more organized and easier to validate. It helped keep the codebase aligned with the intended user experience and made it easier to add new features without losing consistency.

## AI chat assistant details

The built-in Trade Assistant is a chat-style trading helper that sits on the dashboard and supports portfolio-focused commands.

### What it can do

- Understand natural language prompts such as "buy 5 AAPL", "sell 2 TSLA", "show portfolio", and "what is my cash balance"
- Use the current quote data to calculate trade totals before updating the local demo portfolio
- Show portfolio holdings, invested capital, and available cash in plain English
- Offer quick-action buttons for common commands so the experience feels more like a real assistant UI
- Work in demo mode with mock data, making it usable even without a live Finnhub API key

### Implementation note

This assistant is a lightweight, demo-friendly command parser rather than a fully hosted LLM integration. It is designed to feel interactive and realistic while staying simple to run locally.

## Quick start

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create `.env` from the template and add your Finnhub API key (optional):
   ```env
   VITE_FINNHUB_API_KEY=your_finnhub_api_key_here
   VITE_USE_MOCK_DATA=true
   ```

3. Run the dev server:
   ```bash
   npm run dev
   ```

4. Build for production:
   ```bash
   npm run build
   ```

## What we built (high level)

- Dashboard with search, market overview, watchlist, and news
- Stock detail pages with price quotes, OHLCV charts, and company profile
- Local portfolio simulation with buy/sell via the Trade Assistant chat
- Demo/mock data fallback for offline development

All features were implemented to match the `docs/SPEC.md` contracts (endpoints, data models, and component behaviour).

## Project structure

- `src/components/` — UI components (`Portfolio`, `TradeAssistant`, `Watchlist`, `PriceChart`, `StockCard`, etc.)
- `src/pages/` — top-level pages (`Dashboard.jsx`, `StockDetail.jsx`)
- `src/services/` — API + mock data (`api.js`, `mockData.js`)
- `docs/` — specification, API reference, and project plan (`SPEC.md`, `API_REFERENCE.md`, `PROJECT_PLAN.md`)
- `public/` — static assets and `index.html`
- `.env` — environment variables (not committed; added to `.gitignore`)

## Security & Git

- Sensitive files (e.g. `.env`) are listed in `.gitignore` to avoid accidental commits.
- If `.env` was previously committed, follow the standard process to remove it from history (I can help).

## Next steps and suggestions

- Add unit/integration tests under `tests/` (not yet comprehensive). I can scaffold tests that validate core behaviours from `docs/SPEC.md`.
- Consider adding deployment scripts (Vercel/Netlify) and a CI workflow that runs `npm run build` and tests.

## Where to find the spec and docs

- Technical spec: `docs/SPEC.md`
- API reference: `docs/API_REFERENCE.md`
- Project plan: `docs/PROJECT_PLAN.md`

---
If you want, I can also update `PROJECT_PLAN.md` to reflect completed work and add a simple CI workflow file.
