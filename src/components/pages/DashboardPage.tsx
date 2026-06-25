import { motion } from 'framer-motion';
import { Stock } from '../types/stock';
import { DashboardHero } from '../DashboardHero';
import { AIInsightsPanel } from '../AIInsightsPanel';
import { WatchlistPanel } from '../WatchlistPanel';
import { AdvancedChart } from '../AdvancedChart';
import { PortfolioSection } from '../PortfolioSection';
import { MarketNews } from '../MarketNews';

interface DashboardPageProps {
  stocks: Stock[];
  loading?: boolean;
  onStockSelect?: (symbol: string) => void;
  onRemoveFromWatchlist?: (symbol: string) => void;
  onAddToWatchlist?: (symbol: string) => void;
}

export function DashboardPage({
  stocks,
  loading = false,
  onStockSelect,
  onRemoveFromWatchlist,
  onAddToWatchlist,
}: DashboardPageProps) {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-8"
    >
      {/* Hero Section */}
      <DashboardHero
        portfolioValue={125430}
        dailyPnL={3250}
        marketSentiment={72}
        aiConfidence={82}
        trendingStock="NVDA"
      />

      {/* Main Grid: Chart + Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Advanced Chart */}
        <motion.div className="lg:col-span-2">
          <AdvancedChart symbol="AAPL" timeframe="1M" />
        </motion.div>

        {/* Right: AI Insights */}
        <motion.div>
          <AIInsightsPanel
            recommendation="buy"
            confidence={82}
            symbol="AAPL"
            name="Apple Inc."
          />
        </motion.div>
      </div>

      {/* Portfolio & News */}
      <PortfolioSection
        totalInvestment={85000}
        currentValue={125430}
      />

      {/* Bottom Grid: Watchlist + News */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Watchlist */}
        <motion.div className="lg:col-span-1">
          <WatchlistPanel
            stocks={stocks.slice(0, 5)}
            onRemove={onRemoveFromWatchlist}
            onClickStock={onStockSelect}
            title="Top Watchlist"
          />
        </motion.div>

        {/* News */}
        <motion.div className="lg:col-span-2">
          <MarketNews />
        </motion.div>
      </div>

      {/* Loading State */}
      {loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50"
        >
          <div className="card-glass p-8">
            <div className="flex flex-col items-center gap-4">
              <div className="w-10 h-10 rounded-full border-2 border-primary-500 border-t-transparent animate-spin" />
              <p className="text-white font-medium">Loading market data...</p>
            </div>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
