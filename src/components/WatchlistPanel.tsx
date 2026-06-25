import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Heart, X } from 'lucide-react';
import { Stock } from '../types/stock';

interface WatchlistPanelProps {
  stocks: Stock[];
  onRemove?: (symbol: string) => void;
  onClickStock?: (symbol: string) => void;
  title?: string;
}

export function WatchlistPanel({
  stocks,
  onRemove,
  onClickStock,
  title = 'Watchlist',
}: WatchlistPanelProps) {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, x: -20 },
    show: { opacity: 1, x: 0 },
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="card-glass p-6"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <Heart className="w-5 h-5 text-accent-rose" />
          {title}
        </h3>
        <span className="text-sm px-3 py-1 rounded-full bg-slate-700/50 text-slate-300">
          {stocks.length} items
        </span>
      </div>

      <div className="space-y-2 max-h-96 overflow-y-auto scrollbar-hidden">
        {stocks.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="py-8 text-center text-slate-400"
          >
            <Heart className="w-8 h-8 mx-auto mb-2 opacity-30" />
            <p className="text-sm">No stocks in your watchlist</p>
          </motion.div>
        ) : (
          stocks.map((stock) => {
            const isPositive = stock.change >= 0;

            return (
              <motion.div
                key={stock.symbol}
                variants={item}
                onClick={() => onClickStock?.(stock.symbol)}
                className="p-3 rounded-lg bg-slate-800/30 border border-slate-700/30 hover:border-slate-600/50 hover:bg-slate-800/50 cursor-pointer transition-all duration-200 group"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex-1">
                    <h4 className="font-bold text-white text-sm">{stock.symbol}</h4>
                    <p className="text-xs text-slate-500">{stock.name}</p>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      onRemove?.(stock.symbol);
                    }}
                    className="p-1.5 rounded-lg hover:bg-red-500/20 text-slate-500 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100"
                  >
                    <X className="w-4 h-4" />
                  </motion.button>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-white">${stock.price.toFixed(2)}</span>
                  <motion.span
                    className={`flex items-center gap-1 text-sm font-semibold ${
                      isPositive
                        ? 'text-accent-emerald'
                        : 'text-accent-rose'
                    }`}
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                    {isPositive ? '+' : ''}{stock.changePercent?.toFixed(2) || '0.00'}%
                  </motion.span>
                </div>

                {/* Mini Sparkline */}
                <div className="mt-2 h-6 flex items-end gap-0.5">
                  {[65, 70, 68, 72, 75, 73, 76, 79, 80, 78].map((value, i) => (
                    <motion.div
                      key={i}
                      className={`flex-1 rounded-full ${
                        isPositive
                          ? 'bg-gradient-to-t from-accent-emerald/30 to-accent-emerald'
                          : 'bg-gradient-to-t from-accent-rose/30 to-accent-rose'
                      }`}
                      animate={{ height: `${(value / 100) * 100}%` }}
                      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    />
                  ))}
                </div>
              </motion.div>
            );
          })
        )}
      </div>
    </motion.div>
  );
}
