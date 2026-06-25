import { motion } from 'framer-motion';
import { Brain, ArrowUp, ArrowDown } from 'lucide-react';

export function PredictionsPage() {
  const predictions = [
    {
      symbol: 'NVDA',
      name: 'NVIDIA',
      current: 875.3,
      predicted: 945.2,
      confidence: 88,
      timeframe: '1 Month',
      trend: 'bullish' as const,
    },
    {
      symbol: 'AAPL',
      name: 'Apple',
      current: 182.5,
      predicted: 195.8,
      confidence: 82,
      timeframe: '1 Month',
      trend: 'bullish' as const,
    },
    {
      symbol: 'TSLA',
      name: 'Tesla',
      current: 242.8,
      predicted: 215.3,
      confidence: 75,
      timeframe: '1 Month',
      trend: 'bearish' as const,
    },
    {
      symbol: 'MSFT',
      name: 'Microsoft',
      current: 372.1,
      predicted: 398.5,
      confidence: 80,
      timeframe: '1 Month',
      trend: 'bullish' as const,
    },
  ];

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
            <Brain className="w-6 h-6 text-primary-400" />
          </motion.div>
          <div>
            <h1 className="text-3xl font-bold text-white">AI Predictions</h1>
            <p className="text-slate-400">Machine learning-based stock price forecasts</p>
          </div>
        </div>
      </motion.div>

      {/* Info Box */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="card-glass p-6 border-primary-500/30"
      >
        <h3 className="font-semibold text-white mb-2">How Our AI Works</h3>
        <p className="text-sm text-slate-400">
          Our advanced machine learning models analyze historical data, technical indicators, sentiment analysis, and market trends to predict future price movements. Predictions are updated daily and confidence scores reflect model accuracy.
        </p>
      </motion.div>

      {/* Predictions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {predictions.map((pred, index) => (
          <motion.div
            key={pred.symbol}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 + index * 0.05 }}
            className="card-glass p-6"
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg font-bold text-white">{pred.symbol}</h3>
                <p className="text-sm text-slate-400">{pred.name}</p>
              </div>
              <motion.div
                className={`p-2 rounded-lg ${
                  pred.trend === 'bullish'
                    ? 'bg-accent-emerald/20 text-accent-emerald'
                    : 'bg-accent-rose/20 text-accent-rose'
                }`}
              >
                {pred.trend === 'bullish' ? (
                  <ArrowUp className="w-5 h-5" />
                ) : (
                  <ArrowDown className="w-5 h-5" />
                )}
              </motion.div>
            </div>

            {/* Price Info */}
            <div className="space-y-3 mb-4 pb-4 border-b border-slate-700/30">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-400">Current Price</span>
                <span className="text-lg font-bold text-white">${pred.current}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-400">Predicted Price</span>
                <span className="text-lg font-bold text-white">${pred.predicted}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-400">Potential Return</span>
                <motion.span
                  className={`text-lg font-bold ${
                    pred.trend === 'bullish'
                      ? 'text-accent-emerald'
                      : 'text-accent-rose'
                  }`}
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  {pred.trend === 'bullish' ? '+' : '-'}
                  {Math.abs(((pred.predicted - pred.current) / pred.current) * 100).toFixed(2)}%
                </motion.span>
              </div>
            </div>

            {/* Confidence */}
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-slate-400">AI Confidence</span>
                <span className="text-sm font-bold text-primary-400">{pred.confidence}%</span>
              </div>
              <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-primary-500 to-accent-cyan"
                  initial={{ width: 0 }}
                  animate={{ width: `${pred.confidence}%` }}
                  transition={{ duration: 1 }}
                />
              </div>
            </div>

            {/* Timeframe */}
            <div className="text-xs text-slate-500">
              Prediction Timeframe: <span className="text-slate-300 font-medium">{pred.timeframe}</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Disclaimer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="card-glass p-4 border-accent-amber/30 bg-accent-amber/5"
      >
        <p className="text-xs text-slate-400">
          <span className="font-semibold text-accent-amber">Disclaimer:</span> These predictions are for educational purposes only. Actual results may differ significantly. Always conduct your own research and consult with financial advisors before making investment decisions.
        </p>
      </motion.div>
    </motion.div>
  );
}
