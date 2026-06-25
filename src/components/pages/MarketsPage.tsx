import { motion } from 'framer-motion';
import { TrendingUp, Search } from 'lucide-react';
import { useState } from 'react';
import { Stock } from '../types/stock';
import { AdvancedStockCard } from '../AdvancedStockCard';

interface MarketsPageProps {
  stocks: Stock[];
  onAddToWatchlist?: (symbol: string) => void;
  loading?: boolean;
}

export function MarketsPage({ stocks, onAddToWatchlist, loading = false }: MarketsPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'gainers' | 'losers' | 'mostActive' | 'volumeTop'>('gainers');

  const filteredStocks = stocks.filter(
    (s) =>
      s.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const sortedStocks = [...filteredStocks].sort((a, b) => {
    switch (sortBy) {
      case 'gainers':
        return b.changePercent - a.changePercent;
      case 'losers':
        return a.changePercent - b.changePercent;
      case 'mostActive':
        return b.volume - a.volume;
      case 'volumeTop':
        return b.volume - a.volume;
      default:
        return 0;
    }
  });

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
      >
        <div className="flex items-center gap-3 mb-6">
          <motion.div
            className="p-3 rounded-lg bg-primary-500/20"
            whileHover={{ scale: 1.1 }}
          >
            <TrendingUp className="w-6 h-6 text-primary-400" />
          </motion.div>
          <div>
            <h1 className="text-3xl font-bold text-white">Markets</h1>
            <p className="text-slate-400">Explore and track market movements</p>
          </div>
        </div>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="card-glass p-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search stocks..."
              className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20"
            />
          </div>

          {/* Sort */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            className="px-4 py-2.5 rounded-lg bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20"
          >
            <option value="gainers">Top Gainers</option>
            <option value="losers">Top Losers</option>
            <option value="mostActive">Most Active</option>
            <option value="volumeTop">Highest Volume</option>
          </select>
        </div>
      </motion.div>

      {/* Stats Overview */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4"
      >
        {[
          { label: 'Market Cap', value: '$94.2T' },
          { label: '24h Volume', value: '$2.4T' },
          { label: 'S&P 500', value: '+2.45%' },
          { label: 'VIX Index', value: '18.5' },
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + i * 0.05 }}
            className="card-glass p-4 text-center"
          >
            <p className="text-sm text-slate-400 mb-2">{stat.label}</p>
            <p className="text-2xl font-bold text-white">{stat.value}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* Stock Grid */}
      {loading ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {[...Array(6)].map((_, i) => (
            <div key={i} className="card-glass p-6 animate-pulse">
              <div className="h-8 bg-slate-700/50 rounded mb-4" />
              <div className="h-12 bg-slate-700/50 rounded mb-4" />
              <div className="space-y-2">
                <div className="h-4 bg-slate-700/50 rounded" />
                <div className="h-4 bg-slate-700/50 rounded w-2/3" />
              </div>
            </div>
          ))}
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {sortedStocks.map((stock, index) => (
            <motion.div
              key={stock.symbol}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 + index * 0.05 }}
            >
              <AdvancedStockCard
                stock={stock}
                onAddToWatchlist={() => onAddToWatchlist?.(stock.symbol)}
              />
            </motion.div>
          ))}
        </motion.div>
      )}
    </motion.div>
  );
}
