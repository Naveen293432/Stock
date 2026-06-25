import { motion } from 'framer-motion';
import { Brain, TrendingUp, TrendingDown, AlertCircle, BarChart3, Zap } from 'lucide-react';

interface AIInsightsProps {
  recommendation: 'buy' | 'sell' | 'hold';
  confidence: number;
  symbol?: string;
  name?: string;
}

export function AIInsightsPanel({ recommendation, confidence, symbol = 'AAPL', name = 'Apple Inc.' }: AIInsightsProps) {
  const recommendationConfig = {
    buy: { color: 'text-accent-emerald', bg: 'bg-accent-emerald/10', border: 'border-accent-emerald/30', label: 'Strong Buy' },
    sell: { color: 'text-accent-rose', bg: 'bg-accent-rose/10', border: 'border-accent-rose/30', label: 'Strong Sell' },
    hold: { color: 'text-accent-amber', bg: 'bg-accent-amber/10', border: 'border-accent-amber/30', label: 'Hold' },
  };

  const config = recommendationConfig[recommendation];

  const insights = [
    {
      icon: <TrendingUp className="w-4 h-4" />,
      label: 'Trend Prediction',
      value: 'Uptrend (12h)',
      positive: true,
    },
    {
      icon: <BarChart3 className="w-4 h-4" />,
      label: 'RSI Signal',
      value: 'Overbought',
      positive: false,
    },
    {
      icon: <AlertCircle className="w-4 h-4" />,
      label: 'Risk Level',
      value: 'Moderate',
      positive: false,
    },
    {
      icon: <Zap className="w-4 h-4" />,
      label: 'Volume',
      value: 'Above Average',
      positive: true,
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card-glass p-6"
    >
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-center gap-3">
          <motion.div
            className="p-2.5 rounded-lg bg-primary-500/20"
            whileHover={{ scale: 1.1 }}
          >
            <Brain className="w-5 h-5 text-primary-400" />
          </motion.div>
          <div>
            <h3 className="text-lg font-bold text-white">AI Insights</h3>
            <p className="text-xs text-slate-500">{symbol} • {name}</p>
          </div>
        </div>
      </div>

      {/* Recommendation */}
      <motion.div
        className={`p-4 rounded-lg mb-6 border ${config.bg} ${config.border}`}
        whileHover={{ scale: 1.02 }}
      >
        <div className="flex items-start justify-between mb-2">
          <h4 className="font-semibold text-white">AI Recommendation</h4>
          <motion.span
            className={`text-sm font-bold px-3 py-1 rounded-full ${config.bg} ${config.color} border ${config.border}`}
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            {config.label}
          </motion.span>
        </div>
        <div className="flex items-center gap-2 mb-3">
          <div className="flex-1 h-2 bg-slate-700 rounded-full overflow-hidden">
            <motion.div
              className={`h-full ${recommendation === 'buy' ? 'bg-accent-emerald' : recommendation === 'sell' ? 'bg-accent-rose' : 'bg-accent-amber'}`}
              initial={{ width: 0 }}
              animate={{ width: `${confidence}%` }}
              transition={{ duration: 1, ease: 'easeOut' }}
            />
          </div>
          <span className="text-sm font-bold text-white">{confidence}%</span>
        </div>
        <p className="text-sm text-slate-300">
          {recommendation === 'buy' && 'Strong buying signals detected. Technical indicators align bullishly.'}
          {recommendation === 'sell' && 'Selling pressure indicated. Consider profit-taking positions.'}
          {recommendation === 'hold' && 'Mixed signals suggest maintaining current positions.'}
        </p>
      </motion.div>

      {/* Insights Grid */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        {insights.map((insight, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="p-3 rounded-lg bg-slate-800/50 border border-slate-700/30 hover:border-slate-600/50 transition-all"
          >
            <div className="flex items-center gap-2 mb-1">
              <span className={insight.positive ? 'text-accent-emerald' : 'text-accent-rose'}>
                {insight.icon}
              </span>
              <p className="text-xs text-slate-400">{insight.label}</p>
            </div>
            <p className="text-sm font-semibold text-white">{insight.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Risk Analysis */}
      <motion.div
        className="p-4 rounded-lg bg-slate-800/50 border border-slate-700/30"
        whileHover={{ borderColor: 'rgba(244, 63, 94, 0.3)' }}
      >
        <h4 className="text-sm font-semibold text-white mb-3">Risk Analysis</h4>
        <div className="space-y-2">
          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-slate-400">Downside Risk</span>
              <span className="text-xs font-bold text-accent-rose">-8.5%</span>
            </div>
            <div className="h-1.5 bg-slate-700 rounded-full overflow-hidden">
              <div className="h-full w-2/3 bg-accent-rose" />
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-slate-400">Upside Potential</span>
              <span className="text-xs font-bold text-accent-emerald">+12.3%</span>
            </div>
            <div className="h-1.5 bg-slate-700 rounded-full overflow-hidden">
              <div className="h-full w-4/5 bg-accent-emerald" />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Action Button */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full mt-6 py-2.5 rounded-lg bg-gradient-to-r from-primary-500 to-accent-cyan text-white font-semibold text-sm hover:shadow-glow-primary transition-all duration-300"
      >
        View Detailed Analysis
      </motion.button>
    </motion.div>
  );
}
