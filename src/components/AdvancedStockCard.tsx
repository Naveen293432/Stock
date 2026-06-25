import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Star, MoreVertical, ExternalLink, Zap } from 'lucide-react';
import { useState } from 'react';
import { Stock } from '../types/stock';

interface AdvancedStockCardProps {
  stock: Stock;
  onAddToWatchlist?: () => void;
  onRemoveFromWatchlist?: () => void;
  onSetAlert?: () => void;
  isWatchlisted?: boolean;
}

export function AdvancedStockCard({
  stock,
  onAddToWatchlist,
  onRemoveFromWatchlist,
  onSetAlert,
  isWatchlisted = false,
}: AdvancedStockCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

  const isPositive = stock.change >= 0;
  const changePercent = stock.changePercent || 0;
  const pe = 22.5; // Mock P/E ratio
  const dividendYield = 1.85; // Mock dividend yield

  const formatNumber = (num: number) => {
    if (num >= 1e9) return `${(num / 1e9).toFixed(1)}B`;
    if (num >= 1e6) return `${(num / 1e6).toFixed(1)}M`;
    if (num >= 1e3) return `${(num / 1e3).toFixed(1)}K`;
    return num.toLocaleString();
  };

  const container = {
    hidden: { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="h-full"
    >
      <motion.div
        className="card-glass p-6 h-full flex flex-col group hover:border-primary-500/50 transition-all duration-300 relative"
        whileHover={{ y: -4 }}
        animate={isHovered ? { boxShadow: '0 0 30px rgba(14, 165, 233, 0.2)' } : {}}
      >
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3 flex-1">
            {/* Company Logo Placeholder */}
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary-400 to-accent-cyan flex items-center justify-center flex-shrink-0">
              <span className="text-white font-bold text-lg">{stock.symbol[0]}</span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="text-lg font-bold text-white truncate">{stock.symbol}</h3>
                <motion.button
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={isWatchlisted ? onRemoveFromWatchlist : onAddToWatchlist}
                  className="flex-shrink-0"
                >
                  <Star
                    className={`w-4 h-4 ${
                      isWatchlisted
                        ? 'fill-accent-amber text-accent-amber'
                        : 'text-slate-500 hover:text-slate-400'
                    }`}
                  />
                </motion.button>
              </div>
              <p className="text-sm text-slate-400 truncate">{stock.name}</p>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-xs px-2 py-1 rounded-full bg-slate-700/50 text-slate-300">
                  {stock.sector || 'Technology'}
                </span>
                <span className="text-xs px-2 py-1 rounded-full bg-primary-500/20 text-primary-300">
                  {stock.ceo ? 'CEO: ' + stock.ceo.split(' ')[0] : 'Premium'}
                </span>
              </div>
            </div>
          </div>

          {/* Menu Button */}
          <div className="relative">
            <motion.button
              whileHover={{ scale: 1.1 }}
              onClick={() => setShowMenu(!showMenu)}
              className="p-2 rounded-lg hover:bg-slate-700/50 text-slate-500 hover:text-slate-300 transition-colors opacity-0 group-hover:opacity-100"
            >
              <MoreVertical className="w-4 h-4" />
            </motion.button>
            {showMenu && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute right-0 top-10 bg-slate-800 rounded-lg border border-slate-700 shadow-xl z-10 min-w-max"
              >
                <button className="w-full px-4 py-2 text-left text-sm text-slate-300 hover:text-white hover:bg-slate-700/50 first:rounded-t-lg transition-colors">
                  View Details
                </button>
                <button
                  onClick={onSetAlert}
                  className="w-full px-4 py-2 text-left text-sm text-slate-300 hover:text-white hover:bg-slate-700/50 transition-colors"
                >
                  Set Alert
                </button>
                <button className="w-full px-4 py-2 text-left text-sm text-slate-300 hover:text-white hover:bg-slate-700/50 last:rounded-b-lg transition-colors">
                  Add to Portfolio
                </button>
              </motion.div>
            )}
          </div>
        </div>

        {/* Price Section */}
        <div className="mb-4 pb-4 border-b border-slate-700/30">
          <div className="flex items-baseline gap-2 mb-2">
            <h4 className="text-3xl font-bold text-white">${stock.price.toFixed(2)}</h4>
            <motion.span
              className={`flex items-center gap-1 px-2 py-1 rounded-lg text-sm font-semibold ${
                isPositive
                  ? 'text-accent-emerald bg-accent-emerald/10'
                  : 'text-accent-rose bg-accent-rose/10'
              }`}
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
              {isPositive ? '+' : ''}{stock.change.toFixed(2)} ({isPositive ? '+' : ''}{changePercent.toFixed(2)}%)
            </motion.span>
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs text-slate-400">
            <div>Day Low: <span className="text-slate-300 font-medium">${stock.low.toFixed(2)}</span></div>
            <div>Day High: <span className="text-slate-300 font-medium">${stock.high.toFixed(2)}</span></div>
          </div>
        </div>

        {/* Key Metrics Grid */}
        <div className="grid grid-cols-2 gap-3 mb-4 flex-1">
          <MetricBox label="Market Cap" value={stock.marketCap ? formatNumber(stock.marketCap) : 'N/A'} />
          <MetricBox label="Volume" value={formatNumber(stock.volume)} />
          <MetricBox label="P/E Ratio" value={pe.toFixed(2)} />
          <MetricBox label="Dividend" value={`${dividendYield.toFixed(2)}%`} />
          <MetricBox label="52W High" value={`$${(stock.price * 1.25).toFixed(2)}`} />
          <MetricBox label="52W Low" value={`$${(stock.price * 0.75).toFixed(2)}`} />
        </div>

        {/* AI Prediction */}
        <motion.div
          className="p-3 rounded-lg bg-gradient-to-r from-primary-500/20 to-accent-cyan/20 border border-primary-500/30 mb-4"
          whileHover={{ borderColor: 'rgba(6, 182, 212, 0.5)' }}
        >
          <div className="flex items-center gap-2 mb-2">
            <Zap className="w-4 h-4 text-primary-400" />
            <span className="text-xs font-bold text-primary-300">AI Prediction</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-white">Target: ${(stock.price * 1.08).toFixed(2)}</span>
            <span className="text-xs px-2 py-1 rounded-full bg-accent-emerald/20 text-accent-emerald font-bold">
              +8%
            </span>
          </div>
        </motion.div>

        {/* Actions */}
        <div className="flex gap-2 pt-4 border-t border-slate-700/30">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex-1 py-2 rounded-lg bg-primary-500 hover:bg-primary-600 text-white font-medium text-sm transition-colors shadow-lg hover:shadow-glow-primary"
          >
            Buy
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex-1 py-2 rounded-lg bg-slate-700 hover:bg-slate-600 text-white font-medium text-sm transition-colors border border-slate-600"
          >
            Sell
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-200 font-medium text-sm transition-colors"
          >
            <ExternalLink className="w-4 h-4" />
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}

function MetricBox({ label, value }: { label: string; value: string }) {
  return (
    <div className="p-2 rounded-lg bg-slate-800/50 border border-slate-700/30">
      <p className="text-xs text-slate-500 mb-1">{label}</p>
      <p className="text-sm font-bold text-white">{value}</p>
    </div>
  );
}
