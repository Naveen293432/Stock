# 🚀 Quick Start Guide - StockAI

## Installation & Setup

### Step 1: Install Dependencies
```bash
cd j:\boltai-project-main
npm install
```

### Step 2: Start Development Server
```bash
npm run dev
```

The app will open at `http://localhost:5173`

### Step 3: Build for Production
```bash
npm run build
npm run preview
```

---

## 📁 New Files Created

### Layout Components
- `src/components/layout/Sidebar.tsx` - Collapsible navigation sidebar
- `src/components/layout/Navbar.tsx` - Premium top navigation bar

### Page Components
- `src/components/pages/DashboardPage.tsx` - Main dashboard with hero, charts, insights
- `src/components/pages/MarketsPage.tsx` - Browse all stocks with filters
- `src/components/pages/WatchlistPage.tsx` - Your favorite stocks
- `src/components/pages/PortfolioPage.tsx` - Portfolio analytics
- `src/components/pages/PredictionsPage.tsx` - AI price predictions
- `src/components/pages/NewsPage.tsx` - Market news feed
- `src/components/pages/SettingsPage.tsx` - User settings & preferences

### Feature Components
- `src/components/DashboardHero.tsx` - Hero section with key metrics
- `src/components/AIInsightsPanel.tsx` - AI recommendations & analysis
- `src/components/AdvancedStockCard.tsx` - Premium stock card component
- `src/components/AdvancedChart.tsx` - TradingView-style chart with indicators
- `src/components/WatchlistPanel.tsx` - Real-time watchlist widget
- `src/components/PortfolioSection.tsx` - Portfolio overview & charts
- `src/components/MarketNews.tsx` - News feed with sentiment

### Updated Files
- `src/App.tsx` - Complete redesign with new layout
- `tailwind.config.js` - Comprehensive design system (colors, shadows, animations)
- `src/index.css` - Global styles & theme variables
- `package.json` - New dependencies added

---

## 🎨 Design System

### Colors
- **Primary**: Cyan `#0ea5e9`
- **Success**: Emerald `#10b981`
- **Danger**: Rose `#f43f5e`
- **Warning**: Amber `#f59e0b`
- **Dark**: `#0a0e17`

### Spacing
- Base unit: 4px
- Cards: 24px padding
- Sections: 32px gap

### Typography
- Font: Inter
- Heading: 300-900 weights

### Border Radius
- Small: 4px, 8px
- Medium: 12px, 16px
- Large: 20px, 24px

---

## 🗂️ How to Navigate

### In Sidebar
1. **Dashboard** - Overview of portfolio & market
2. **Markets** - Browse all available stocks
3. **Watchlist** - Your tracked stocks
4. **Portfolio** - Detailed holdings
5. **Predictions** - AI forecasts
6. **News** - Market news
7. **Settings** - Preferences

### Features Accessible
- Real-time stock prices
- AI recommendations (Buy/Sell/Hold)
- Advanced charts with technical indicators
- Portfolio allocation visualization
- Market news with sentiment analysis
- Price alerts
- Watchlist management

---

## 💻 Key Shortcuts

| Action | Location |
|--------|----------|
| Search stocks | Navbar search box |
| Toggle dark mode | Navbar sun/moon icon |
| View user profile | Navbar right corner |
| Collapse sidebar | Sidebar toggle button |
| Access settings | Sidebar bottom |
| View notifications | Navbar bell icon |
| Logout | Sidebar bottom |

---

## 🎯 Main Changes from Original

| Aspect | Before | After |
|--------|--------|-------|
| Layout | Horizontal tabs | Sidebar + main area |
| Design | Basic gray theme | Premium dark with glassmorphism |
| Navigation | Tab-based | Sidebar-based |
| Components | Standard cards | Advanced + animated |
| Pages | 7 tabs | 7 dedicated pages |
| Animations | None | Smooth transitions throughout |
| Responsiveness | Basic | Fully responsive |
| Charts | Chart.js only | Recharts + indicators |
| Visual Design | Minimal | Premium/professional |

---

## 🔧 Configuration

### Market Status
In `Navbar.tsx`, change:
```tsx
marketStatus="open" // 'open' | 'closed' | 'premarket'
```

### Notification Count
In `App.tsx`:
```tsx
notifications={alerts.filter(a => a.isActive).length}
```

### Theme Colors
In `tailwind.config.js`, modify color values.

---

## 📦 Dependencies Added

```json
{
  "framer-motion": "^10.16.4",    // Animations
  "recharts": "^2.10.2",           // Charts
  "clsx": "^2.0.0",                // Class utilities
  "tailwind-merge": "^2.2.0"       // Tailwind helpers
}
```

All existing dependencies maintained for backward compatibility.

---

## 🚨 Important Notes

1. **Backward Compatibility**: All old components still work
2. **Authentication**: Login/Register flows unchanged
3. **Blockchain**: Algorand wallet integration preserved
4. **Database**: Admin & DBManager roles functional
5. **Type Safety**: 100% TypeScript throughout

---

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Use different port
npm run dev -- --port 3000
```

### Module Not Found
```bash
# Clear node_modules and reinstall
rm -r node_modules package-lock.json
npm install
```

### Animations Not Working
- Check browser hardware acceleration
- Ensure Framer Motion is installed: `npm list framer-motion`

### Styles Not Applying
```bash
# Rebuild Tailwind
npm run dev -- --force
```

---

## 📈 Performance Tips

1. **Use Chrome DevTools** for performance profiling
2. **Check Lighthouse** - Target 90+ score
3. **Monitor Bundle Size** - Should be < 1MB
4. **Test Responsiveness** - Use mobile device emulation

---

## 🎓 Component Usage Examples

### Using Dashboard Page
```tsx
import { DashboardPage } from './components/pages/DashboardPage';

<DashboardPage
  stocks={stocks}
  loading={loading}
  onStockSelect={setSelectedStock}
  onRemoveFromWatchlist={removeFromWatchlist}
  onAddToWatchlist={addToWatchlist}
/>
```

### Using Advanced Stock Card
```tsx
import { AdvancedStockCard } from './components/AdvancedStockCard';

<AdvancedStockCard
  stock={stock}
  onAddToWatchlist={() => addToWatchlist(stock.symbol)}
  isWatchlisted={true}
/>
```

### Using AI Insights Panel
```tsx
import { AIInsightsPanel } from './components/AIInsightsPanel';

<AIInsightsPanel
  recommendation="buy"
  confidence={82}
  symbol="AAPL"
  name="Apple Inc."
/>
```

---

## 📚 Component Props Reference

### DashboardHero
- `portfolioValue`: number
- `dailyPnL`: number
- `marketSentiment`: number (0-100)
- `aiConfidence`: number (0-100)
- `trendingStock`: string

### AdvancedChart
- `symbol`: string
- `data`: ChartData[]
- `timeframe`: '1D' | '1W' | '1M' | '3M' | '6M' | '1Y' | '5Y'
- `onTimeframeChange`: (tf: string) => void

### WatchlistPanel
- `stocks`: Stock[]
- `onRemove`: (symbol: string) => void
- `onClickStock`: (symbol: string) => void
- `title`: string

---

## 🎉 You're All Set!

Your premium AI Stock Intelligence Platform is ready to use. Start exploring:

```bash
npm run dev
```

Then navigate to http://localhost:5173 and experience the transformation!

---

**Questions?** Check the files or review the components in `src/components/`.
