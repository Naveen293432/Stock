import { motion } from 'framer-motion';
import { Heart, Plus, Trash2 } from 'lucide-react';
import { Stock } from '../types/stock';
import { AdvancedStockCard } from '../AdvancedStockCard';

interface WatchlistPageProps {
  stocks: Stock[];
  onRemove?: (symbol: string) => void;
  onAdd?: () => void;
  loading?: boolean;
}

export function WatchlistPage({ stocks, onRemove, onAdd, loading = false }: WatchlistPageProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div className="flex items-center gap-3">
          <motion.div
            className="p-3 rounded-lg bg-primary-500/20"
            whileHover={{ scale: 1.1 }}
          >
            <Heart className="w-6 h-6 text-primary-400" />
          </motion.div>
          <div>
            <h1 className="text-3xl font-bold text-white">My Watchlist</h1>
            <p className="text-slate-400">{stocks.length} items tracked</p>
          </div>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onAdd}
          className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-primary-500 hover:bg-primary-600 text-white font-medium transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Stock
        </motion.button>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-4 gap-4"
      >
        {[
          { label: 'Total Gain', value: '+$8,250', color: 'text-accent-emerald' },
          { label: 'Best Performer', value: 'NVDA +8.2%', color: 'text-accent-emerald' },
          { label: 'Worst Performer', value: 'TSLA -2.1%', color: 'text-accent-rose' },
          { label: 'Avg Return', value: '+2.45%', color: 'text-primary-400' },
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 + i * 0.05 }}
            className="card-glass p-4"
          >
            <p className="text-sm text-slate-400 mb-2">{stat.label}</p>
            <p className={`text-lg font-bold ${stat.color}`}>{stat.value}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* Empty State */}
      {stocks.length === 0 && !loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="card-glass p-12 text-center"
        >
          <Heart className="w-16 h-16 text-slate-600 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-white mb-2">Your watchlist is empty</h3>
          <p className="text-slate-400 mb-6">Add stocks to track your favorite companies</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onAdd}
            className="px-6 py-2.5 rounded-lg bg-primary-500 hover:bg-primary-600 text-white font-medium transition-colors"
          >
            Start Building Watchlist
          </motion.button>
        </motion.div>
      )}

      {/* Stock Grid */}
      {!loading && stocks.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {stocks.map((stock, index) => (
            <motion.div
              key={stock.symbol}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 + index * 0.05 }}
            >
              <AdvancedStockCard
                stock={stock}
                isWatchlisted={true}
                onRemoveFromWatchlist={() => onRemove?.(stock.symbol)}
              />
            </motion.div>
          ))}
        </motion.div>
      )}
    </motion.div>
  );
}
