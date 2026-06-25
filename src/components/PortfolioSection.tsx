import { motion } from 'framer-motion';
import { Briefcase, TrendingUp, PieChart, BarChart3 } from 'lucide-react';
import { PieChart as RechartsPie, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

interface PortfolioSectionProps {
  totalInvestment: number;
  currentValue: number;
  assetAllocation?: Array<{ name: string; value: number; color: string }>;
}

export function PortfolioSection({
  totalInvestment,
  currentValue,
  assetAllocation = [
    { name: 'Stocks', value: 45, color: '#0ea5e9' },
    { name: 'Crypto', value: 25, color: '#a855f7' },
    { name: 'Gold', value: 20, color: '#f59e0b' },
    { name: 'ETFs', value: 10, color: '#10b981' },
  ],
}: PortfolioSectionProps) {
  const profitLoss = currentValue - totalInvestment;
  const profitLossPercent = (profitLoss / totalInvestment) * 100;
  const isPositive = profitLoss >= 0;

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <motion.section
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-6"
    >
      <motion.div variants={item} className="card-glass p-6">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-3">
            <motion.div
              className="p-3 rounded-lg bg-primary-500/20"
              whileHover={{ scale: 1.1 }}
            >
              <Briefcase className="w-6 h-6 text-primary-400" />
            </motion.div>
            <div>
              <h3 className="text-lg font-bold text-white">Portfolio Overview</h3>
              <p className="text-sm text-slate-500">Your investment performance</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Total Investment */}
          <motion.div
            className="p-4 rounded-lg bg-slate-800/50 border border-slate-700/30"
            whileHover={{ scale: 1.02 }}
          >
            <p className="text-sm text-slate-400 mb-2">Total Investment</p>
            <h4 className="text-2xl font-bold text-white">${totalInvestment.toLocaleString('en-US', { maximumFractionDigits: 2 })}</h4>
            <p className="text-xs text-slate-500 mt-2">Capital Invested</p>
          </motion.div>

          {/* Current Value */}
          <motion.div
            className="p-4 rounded-lg bg-slate-800/50 border border-slate-700/30"
            whileHover={{ scale: 1.02 }}
          >
            <p className="text-sm text-slate-400 mb-2">Current Value</p>
            <h4 className="text-2xl font-bold text-white">${currentValue.toLocaleString('en-US', { maximumFractionDigits: 2 })}</h4>
            <p className="text-xs text-slate-500 mt-2">Market Value</p>
          </motion.div>

          {/* Profit / Loss */}
          <motion.div
            className={`p-4 rounded-lg border ${
              isPositive
                ? 'bg-accent-emerald/10 border-accent-emerald/30'
                : 'bg-accent-rose/10 border-accent-rose/30'
            }`}
            whileHover={{ scale: 1.02 }}
          >
            <p className="text-sm text-slate-400 mb-2">Profit / Loss</p>
            <div className="flex items-baseline gap-2">
              <h4 className={`text-2xl font-bold ${isPositive ? 'text-accent-emerald' : 'text-accent-rose'}`}>
                {isPositive ? '+' : ''}${Math.abs(profitLoss).toLocaleString('en-US', { maximumFractionDigits: 2 })}
              </h4>
              <span className={`text-sm font-bold ${isPositive ? 'text-accent-emerald' : 'text-accent-rose'}`}>
                {isPositive ? '+' : ''}{profitLossPercent.toFixed(2)}%
              </span>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Asset Allocation Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Pie Chart */}
        <motion.div variants={item} className="card-glass p-6">
          <div className="flex items-center gap-2 mb-4">
            <PieChart className="w-5 h-5 text-primary-400" />
            <h4 className="font-bold text-white">Asset Allocation</h4>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <RechartsPie
              data={assetAllocation}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, value }) => `${name} ${value}%`}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {assetAllocation.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </RechartsPie>
          </ResponsiveContainer>
        </motion.div>

        {/* Sector Distribution */}
        <motion.div variants={item} className="card-glass p-6">
          <div className="flex items-center gap-2 mb-4">
            <BarChart3 className="w-5 h-5 text-primary-400" />
            <h4 className="font-bold text-white">Sector Distribution</h4>
          </div>

          <div className="space-y-3">
            {[
              { sector: 'Technology', percentage: 35, color: 'from-primary-500 to-accent-cyan' },
              { sector: 'Healthcare', percentage: 20, color: 'from-accent-emerald to-cyan-400' },
              { sector: 'Finance', percentage: 20, color: 'from-accent-purple to-primary-500' },
              { sector: 'Energy', percentage: 15, color: 'from-accent-amber to-orange-400' },
              { sector: 'Others', percentage: 10, color: 'from-slate-600 to-slate-500' },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-slate-300">{item.sector}</span>
                  <span className="text-sm font-bold text-white">{item.percentage}%</span>
                </div>
                <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                  <motion.div
                    className={`h-full bg-gradient-to-r ${item.color}`}
                    initial={{ width: 0 }}
                    animate={{ width: `${item.percentage}%` }}
                    transition={{ delay: 0.5 + index * 0.1, duration: 1 }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
