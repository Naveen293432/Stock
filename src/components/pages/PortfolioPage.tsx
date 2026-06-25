import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';
import { PortfolioSection } from '../PortfolioSection';

export function PortfolioPage() {
  const portfolioHoldings = [
    {
      symbol: 'AAPL',
      name: 'Apple Inc.',
      shares: 50,
      purchasePrice: 140.5,
      currentPrice: 182.5,
      value: 9125,
      change: 2100,
    },
    {
      symbol: 'MSFT',
      name: 'Microsoft',
      shares: 30,
      purchasePrice: 310.0,
      currentPrice: 372.1,
      value: 11163,
      change: 1863,
    },
    {
      symbol: 'NVDA',
      name: 'NVIDIA',
      shares: 15,
      purchasePrice: 450.0,
      currentPrice: 875.3,
      value: 13129.5,
      change: 6379.5,
    },
    {
      symbol: 'TSLA',
      name: 'Tesla',
      shares: 20,
      purchasePrice: 280.0,
      currentPrice: 242.8,
      value: 4856,
      change: -744,
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8"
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
            <Briefcase className="w-6 h-6 text-primary-400" />
          </motion.div>
          <div>
            <h1 className="text-3xl font-bold text-white">Portfolio</h1>
            <p className="text-slate-400">Manage and analyze your investments</p>
          </div>
        </div>
      </motion.div>

      {/* Portfolio Overview */}
      <PortfolioSection
        totalInvestment={85000}
        currentValue={125430}
      />

      {/* Holdings Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="card-glass p-6 overflow-x-auto"
      >
        <h3 className="text-lg font-bold text-white mb-4">Holdings</h3>
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-700/30">
              <th className="text-left py-3 px-4 text-sm font-semibold text-slate-400">Symbol</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-slate-400">Shares</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-slate-400">Avg. Cost</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-slate-400">Current</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-slate-400">Value</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-slate-400">Gain/Loss</th>
            </tr>
          </thead>
          <tbody>
            {portfolioHoldings.map((holding, index) => {
              const isPositive = holding.change >= 0;
              return (
                <motion.tr
                  key={holding.symbol}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.35 + index * 0.05 }}
                  className="border-b border-slate-700/20 hover:bg-slate-800/30 transition-colors"
                >
                  <td className="py-3 px-4 text-sm font-semibold text-white">{holding.symbol}</td>
                  <td className="py-3 px-4 text-sm text-slate-300">{holding.shares}</td>
                  <td className="py-3 px-4 text-sm text-slate-300">${holding.purchasePrice.toFixed(2)}</td>
                  <td className="py-3 px-4 text-sm text-slate-300">${holding.currentPrice.toFixed(2)}</td>
                  <td className="py-3 px-4 text-sm font-semibold text-white">${holding.value.toFixed(2)}</td>
                  <td className={`py-3 px-4 text-sm font-semibold ${isPositive ? 'text-accent-emerald' : 'text-accent-rose'}`}>
                    {isPositive ? '+' : ''}${holding.change.toFixed(2)} ({((holding.change / (holding.purchasePrice * holding.shares)) * 100).toFixed(2)}%)
                  </td>
                </motion.tr>
              );
            })}
          </tbody>
        </table>
      </motion.div>
    </motion.div>
  );
}
