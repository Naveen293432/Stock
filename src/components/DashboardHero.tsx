import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Zap, Brain, AlertCircle } from 'lucide-react';

interface DashboardHeroProps {
  portfolioValue: number;
  dailyPnL: number;
  marketSentiment: number;
  aiConfidence: number;
  trendingStock?: string;
}

export function DashboardHero({
  portfolioValue,
  dailyPnL,
  marketSentiment,
  aiConfidence,
  trendingStock = 'NVDA',
}: DashboardHeroProps) {
  const isPositive = dailyPnL >= 0;

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <motion.section
      variants={container}
      initial="hidden"
      animate="show"
      className="mb-8 space-y-6"
    >
      {/* Main Hero Card */}
      <motion.div
        variants={item}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        {/* Portfolio Value */}
        <div className="card-glass p-6 group hover:border-primary-500/50 cursor-pointer transition-all duration-300">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-slate-400 text-sm font-medium mb-2">Portfolio Value</p>
              <h3 className="text-4xl font-bold text-white">
                ${portfolioValue.toLocaleString('en-US', { maximumFractionDigits: 2 })}
              </h3>
            </div>
            <motion.div
              className="p-3 rounded-lg bg-primary-500/20 group-hover:bg-primary-500/30 transition-colors"
              whileHover={{ scale: 1.1 }}
            >
              <Zap className="w-6 h-6 text-primary-400" />
            </motion.div>
          </div>

          <div className="flex items-center gap-2 text-sm">
            {isPositive ? (
              <TrendingUp className="w-4 h-4 text-accent-emerald" />
            ) : (
              <TrendingDown className="w-4 h-4 text-accent-rose" />
            )}
            <span className={isPositive ? 'text-accent-emerald' : 'text-accent-rose'}>
              {isPositive ? '+' : ''}${Math.abs(dailyPnL).toLocaleString('en-US', { maximumFractionDigits: 2 })} Today
            </span>
            <span className="text-slate-500">
              ({isPositive ? '+' : ''}{dailyPnL > 0 ? '2.45' : '-1.23'}%)
            </span>
          </div>

          <div className="mt-4 pt-4 border-t border-slate-700/30 flex items-center gap-2">
            <div className="flex-1 h-1 bg-gradient-to-r from-accent-emerald to-primary-500 rounded-full"></div>
            <span className="text-xs text-slate-500">+2.45% vs S&P 500</span>
          </div>
        </div>

        {/* Daily Stats */}
        <div className="grid grid-cols-2 gap-4">
          {/* Market Sentiment */}
          <motion.div
            variants={item}
            className="card-glass p-4 hover:border-primary-500/50 transition-all duration-300"
          >
            <p className="text-slate-400 text-xs font-medium mb-3">Market Sentiment</p>
            <div className="flex items-end justify-between">
              <div>
                <h4 className="text-2xl font-bold text-white">{marketSentiment}%</h4>
                <p className="text-xs text-accent-emerald">Bullish</p>
              </div>
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <div
                    key={i}
                    className={`w-1.5 h-6 rounded-sm ${
                      i < Math.round(marketSentiment / 20)
                        ? 'bg-accent-emerald'
                        : 'bg-slate-700'
                    }`}
                  />
                ))}
              </div>
            </div>
          </motion.div>

          {/* AI Confidence */}
          <motion.div
            variants={item}
            className="card-glass p-4 hover:border-primary-500/50 transition-all duration-300"
          >
            <p className="text-slate-400 text-xs font-medium mb-3">AI Confidence</p>
            <div className="flex items-end justify-between">
              <div>
                <h4 className="text-2xl font-bold text-white">{aiConfidence}%</h4>
                <p className="text-xs text-primary-400 flex items-center gap-1">
                  <Brain className="w-3 h-3" /> High Accuracy
                </p>
              </div>
              <div className="text-right">
                <div className="w-12 h-12 rounded-full border-2 border-primary-500 flex items-center justify-center text-sm font-bold text-primary-400">
                  {aiConfidence}%
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Trending & Quick Stats */}
      <motion.div
        variants={item}
        className="grid grid-cols-1 md:grid-cols-3 gap-4"
      >
        <div className="card-glass p-4 hover:border-accent-emerald/50 transition-all duration-300">
          <p className="text-slate-400 text-xs font-medium mb-2">Top Trending</p>
          <p className="text-2xl font-bold text-white">{trendingStock}</p>
          <p className="text-xs text-accent-emerald mt-1">+8.25% • Most Active</p>
        </div>

        <div className="card-glass p-4 hover:border-primary-500/50 transition-all duration-300">
          <p className="text-slate-400 text-xs font-medium mb-2">24h Volume</p>
          <p className="text-2xl font-bold text-white">$2.4T</p>
          <p className="text-xs text-slate-500 mt-1">+12% vs Yesterday</p>
        </div>

        <div className="card-glass p-4 hover:border-accent-rose/50 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-xs font-medium mb-2">Volatility Index</p>
              <p className="text-2xl font-bold text-white">18.5</p>
            </div>
            <AlertCircle className="w-6 h-6 text-accent-amber opacity-60" />
          </div>
          <p className="text-xs text-slate-500 mt-1">Low - Good for Trading</p>
        </div>
      </motion.div>
    </motion.section>
  );
}
