import { motion } from 'framer-motion';
import { Newspaper } from 'lucide-react';
import { MarketNews } from '../MarketNews';

export function NewsPage() {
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
            <Newspaper className="w-6 h-6 text-primary-400" />
          </motion.div>
          <div>
            <h1 className="text-3xl font-bold text-white">Market News</h1>
            <p className="text-slate-400">Latest updates and market insights</p>
          </div>
        </div>
      </motion.div>

      {/* Filter Section */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="card-glass p-4 flex flex-wrap gap-2"
      >
        {['All', 'Earnings', 'M&A', 'IPO', 'Ratings', 'Economic', 'Crypto'].map((filter) => (
          <motion.button
            key={filter}
            className="px-4 py-1.5 rounded-full text-sm font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {filter}
          </motion.button>
        ))}
      </motion.div>

      {/* News Feed */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.15 }}
      >
        <MarketNews title="Market News Feed" />
      </motion.div>
    </motion.div>
  );
}
