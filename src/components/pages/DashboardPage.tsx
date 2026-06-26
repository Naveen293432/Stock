import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { Stock } from '../../types/stock';
import { AdvancedChart } from '../AdvancedChart';
import { AdvancedStockCard } from '../AdvancedStockCard';
import { AIInsightsPanel } from '../AIInsightsPanel';
import { DashboardHero } from '../DashboardHero';
import { MarketNews } from '../MarketNews';
import { PortfolioSection } from '../PortfolioSection';
import { WatchlistPanel } from '../WatchlistPanel';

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
  const featuredStocks = stocks.slice(0, 6);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <DashboardHero
        portfolioValue={125430}
        dailyPnL={3250}
        marketSentiment={72}
        aiConfidence={82}
        trendingStock="NVDA"
      />

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_390px]">
        <div className="space-y-6">
          <AdvancedChart symbol={featuredStocks[0]?.symbol || 'AAPL'} timeframe="1M" />

          <section>
            <div className="mb-4 flex items-center justify-between gap-3">
              <div>
                <h2 className="flex items-center gap-2 text-xl font-black text-white">
                  <Sparkles className="h-5 w-5 text-primary-300" />
                  AI Ranked Opportunities
                </h2>
                <p className="text-sm text-slate-500">Company fundamentals, technicals, and model targets</p>
              </div>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 2xl:grid-cols-3">
                {Array.from({ length: 6 }).map((_, index) => (
                  <div key={index} className="card-glass p-5">
                    <div className="mb-4 h-12 rounded-2xl skeleton" />
                    <div className="mb-3 h-24 rounded-2xl skeleton" />
                    <div className="grid grid-cols-2 gap-2">
                      <div className="h-14 rounded-2xl skeleton" />
                      <div className="h-14 rounded-2xl skeleton" />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 2xl:grid-cols-3">
                {featuredStocks.map((stock) => (
                  <AdvancedStockCard
                    key={stock.symbol}
                    stock={stock}
                    isWatchlisted
                    onAddToWatchlist={() => onAddToWatchlist?.(stock.symbol)}
                    onRemoveFromWatchlist={() => onRemoveFromWatchlist?.(stock.symbol)}
                  />
                ))}
              </div>
            )}
          </section>

          <PortfolioSection totalInvestment={85000} currentValue={125430} />
          <MarketNews />
        </div>

        <div className="space-y-6 xl:sticky xl:top-24 xl:self-start">
          <AIInsightsPanel
            recommendation="buy"
            confidence={82}
            symbol={featuredStocks[0]?.symbol || 'AAPL'}
            name={featuredStocks[0]?.name || 'Apple Inc.'}
          />
          <WatchlistPanel
            stocks={stocks.slice(0, 7)}
            onRemove={onRemoveFromWatchlist}
            onClickStock={onStockSelect}
            title="Live Watchlist"
          />
        </div>
      </div>
    </motion.div>
  );
}
