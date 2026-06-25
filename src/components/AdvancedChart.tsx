import { motion } from 'framer-motion';
import { useState } from 'react';
import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Area,
  AreaChart,
} from 'recharts';
import { TrendingUp } from 'lucide-react';

interface AdvancedChartProps {
  symbol?: string;
  data?: Array<{
    date: string;
    open: number;
    high: number;
    low: number;
    close: number;
    volume: number;
  }>;
  timeframe?: '1D' | '1W' | '1M' | '3M' | '6M' | '1Y' | '5Y';
  onTimeframeChange?: (timeframe: string) => void;
}

export function AdvancedChart({
  symbol = 'AAPL',
  data,
  timeframe = '1M',
  onTimeframeChange,
}: AdvancedChartProps) {
  const [activeIndicators, setActiveIndicators] = useState({
    sma: true,
    ema: false,
    rsi: false,
    macd: false,
    bollinger: true,
  });

  const timeframes = ['1D', '1W', '1M', '3M', '6M', '1Y', '5Y'];

  // Mock chart data
  const mockData = data || Array.from({ length: 100 }, (_, i) => ({
    date: `${i}d`,
    open: 150 + Math.sin(i / 20) * 20 + Math.random() * 10,
    close: 152 + Math.sin(i / 20) * 20 + Math.random() * 10,
    high: 158 + Math.sin(i / 20) * 20 + Math.random() * 10,
    low: 148 + Math.sin(i / 20) * 20 + Math.random() * 10,
    volume: Math.random() * 1000000 + 500000,
  }));

  const toggleIndicator = (indicator: string) => {
    setActiveIndicators((prev) => ({
      ...prev,
      [indicator]: !prev[indicator],
    }));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card-glass p-6 space-y-6"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <motion.div
            className="p-2.5 rounded-lg bg-primary-500/20"
            whileHover={{ scale: 1.1 }}
          >
            <TrendingUp className="w-5 h-5 text-primary-400" />
          </motion.div>
          <div>
            <h3 className="text-lg font-bold text-white">{symbol} Price Chart</h3>
            <p className="text-sm text-slate-500">Advanced technical analysis</p>
          </div>
        </div>
      </div>

      {/* Timeframe Selector */}
      <div className="flex flex-wrap gap-2">
        {timeframes.map((tf) => (
          <motion.button
            key={tf}
            onClick={() => onTimeframeChange?.(tf)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
              timeframe === tf
                ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/30'
                : 'bg-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-700'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {tf}
          </motion.button>
        ))}
      </div>

      {/* Main Candlestick Chart */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="w-full h-96 bg-slate-800/30 rounded-lg p-4"
      >
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart
            data={mockData}
            margin={{ top: 20, right: 30, left: 0, bottom: 20 }}
          >
            <defs>
              <linearGradient id="colorVolume" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(71, 85, 105, 0.1)" />
            <XAxis dataKey="date" stroke="#94a3b8" style={{ fontSize: '12px' }} />
            <YAxis stroke="#94a3b8" style={{ fontSize: '12px' }} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1e293b',
                border: '1px solid rgba(71, 85, 105, 0.3)',
                borderRadius: '8px',
                color: '#f1f5f9',
              }}
              cursor={{ fill: 'rgba(6, 182, 212, 0.1)' }}
            />
            <Legend />
            <Bar
              dataKey="volume"
              fill="url(#colorVolume)"
              opacity={0.3}
              yAxisId="right"
              name="Volume"
            />
            <Line
              type="monotone"
              dataKey="close"
              stroke="#0ea5e9"
              dot={false}
              strokeWidth={2}
              name="Price"
              isAnimationActive={true}
            />
            {activeIndicators.sma && (
              <Line
                type="monotone"
                dataKey="open"
                stroke="#f59e0b"
                dot={false}
                strokeWidth={1.5}
                strokeDasharray="5 5"
                name="SMA(20)"
              />
            )}
          </ComposedChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Technical Indicators Toggle */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="grid grid-cols-2 sm:grid-cols-5 gap-3"
      >
        {Object.entries({
          sma: 'SMA',
          ema: 'EMA',
          rsi: 'RSI',
          macd: 'MACD',
          bollinger: 'Bollinger',
        }).map(([key, label]) => (
          <motion.button
            key={key}
            onClick={() => toggleIndicator(key)}
            className={`p-2 rounded-lg text-sm font-medium transition-all ${
              activeIndicators[key as keyof typeof activeIndicators]
                ? 'bg-primary-500/20 text-primary-300 border border-primary-500/50'
                : 'bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-700/30'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {label}
          </motion.button>
        ))}
      </motion.div>

      {/* RSI Chart */}
      {activeIndicators.rsi && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="w-full h-48 bg-slate-800/30 rounded-lg p-4"
        >
          <h4 className="text-sm font-bold text-white mb-2">RSI (14)</h4>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={mockData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorRSI" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#a855f7" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#a855f7" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(71, 85, 105, 0.1)" />
              <XAxis dataKey="date" stroke="#94a3b8" style={{ fontSize: '10px' }} />
              <YAxis stroke="#94a3b8" domain={[0, 100]} style={{ fontSize: '10px' }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1e293b',
                  border: '1px solid rgba(71, 85, 105, 0.3)',
                  borderRadius: '8px',
                  color: '#f1f5f9',
                }}
              />
              <Area
                type="monotone"
                dataKey="close"
                stroke="#a855f7"
                fill="url(#colorRSI)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>
      )}

      {/* Analysis Summary */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="grid grid-cols-2 sm:grid-cols-4 gap-3"
      >
        {[
          { label: '52W High', value: '$185.64' },
          { label: '52W Low', value: '$124.17' },
          { label: 'Avg Volume', value: '52.3M' },
          { label: 'Beta', value: '1.24' },
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + i * 0.05 }}
            className="p-3 rounded-lg bg-slate-800/50 border border-slate-700/30"
          >
            <p className="text-xs text-slate-400 mb-1">{stat.label}</p>
            <p className="text-sm font-bold text-white">{stat.value}</p>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}
