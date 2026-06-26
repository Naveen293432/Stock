import { motion } from 'framer-motion';
import { BarChart3, CandlestickChart, LineChart, Waves } from 'lucide-react';
import { useMemo, useState } from 'react';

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

type IndicatorKey = 'rsi' | 'macd' | 'movingAverage' | 'bollinger';

const timeframes = ['1D', '1W', '1M', '3M', '6M', '1Y', '5Y'] as const;

export function AdvancedChart({
  symbol = 'AAPL',
  data,
  timeframe = '1M',
  onTimeframeChange,
}: AdvancedChartProps) {
  const [activeTimeframe, setActiveTimeframe] = useState(timeframe);
  const [activeIndicators, setActiveIndicators] = useState<Record<IndicatorKey, boolean>>({
    rsi: true,
    macd: true,
    movingAverage: true,
    bollinger: true,
  });

  const chartData = useMemo(() => data ?? createMockCandles(symbol, activeTimeframe), [activeTimeframe, data, symbol]);
  const closeValues = chartData.map((point) => point.close);
  const high = Math.max(...chartData.map((point) => point.high));
  const low = Math.min(...chartData.map((point) => point.low));
  const maxVolume = Math.max(...chartData.map((point) => point.volume));
  const priceRange = high - low || 1;
  const last = chartData[chartData.length - 1];
  const first = chartData[0];
  const trend = last.close - first.open;
  const trendPercent = (trend / first.open) * 100;

  const mapY = (value: number) => 260 - ((value - low) / priceRange) * 210;
  const mapX = (index: number) => 24 + (index / Math.max(chartData.length - 1, 1)) * 732;
  const movingAveragePath = closeValues
    .map((value, index) => `${index === 0 ? 'M' : 'L'} ${mapX(index).toFixed(2)} ${mapY(value).toFixed(2)}`)
    .join(' ');
  const upperBandPath = closeValues
    .map((value, index) => `${index === 0 ? 'M' : 'L'} ${mapX(index).toFixed(2)} ${mapY(value * 1.025).toFixed(2)}`)
    .join(' ');
  const lowerBandPath = closeValues
    .map((value, index) => `${index === 0 ? 'M' : 'L'} ${mapX(index).toFixed(2)} ${mapY(value * 0.975).toFixed(2)}`)
    .join(' ');
  const bandAreaPath = [
    ...closeValues.map((value, index) => `${index === 0 ? 'M' : 'L'} ${mapX(index).toFixed(2)} ${mapY(value * 1.025).toFixed(2)}`),
    ...closeValues
      .map((value, index) => `L ${mapX(index).toFixed(2)} ${mapY(value * 0.975).toFixed(2)}`)
      .reverse(),
    'Z',
  ].join(' ');

  const toggleIndicator = (indicator: IndicatorKey) => {
    setActiveIndicators((previous) => ({ ...previous, [indicator]: !previous[indicator] }));
  };

  const selectTimeframe = (nextTimeframe: typeof timeframes[number]) => {
    setActiveTimeframe(nextTimeframe);
    onTimeframeChange?.(nextTimeframe);
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      className="card-glass p-4 sm:p-6"
    >
      <div className="mb-5 flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl border border-primary-400/20 bg-primary-500/15 p-3 text-primary-300">
            <CandlestickChart className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white sm:text-xl">{symbol} Advanced Chart</h2>
            <p className="text-sm text-slate-500">Candles, volume, RSI, MACD, MA, and Bollinger overlays</p>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-1 rounded-2xl border border-white/10 bg-black/20 p-1">
          {timeframes.map((tf) => (
            <button
              key={tf}
              type="button"
              onClick={() => selectTimeframe(tf)}
              className={`rounded-xl px-2.5 py-2 text-xs font-bold transition-all ${
                activeTimeframe === tf
                  ? 'bg-primary-500 text-white shadow-glow-primary'
                  : 'text-slate-400 hover:bg-white/10 hover:text-white'
              }`}
            >
              {tf}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          ['Last Price', `$${last.close.toFixed(2)}`],
          ['Session High', `$${high.toFixed(2)}`],
          ['Session Low', `$${low.toFixed(2)}`],
          ['Trend', `${trendPercent >= 0 ? '+' : ''}${trendPercent.toFixed(2)}%`],
        ].map(([label, value]) => (
          <div key={label} className="rounded-2xl border border-white/10 bg-white/[0.04] p-3">
            <p className="text-xs uppercase tracking-[0.16em] text-slate-500">{label}</p>
            <p className={`mt-1 text-lg font-bold ${label === 'Trend' && trendPercent < 0 ? 'text-accent-rose' : 'text-white'}`}>
              {value}
            </p>
          </div>
        ))}
      </div>

      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#070B12]/90">
        <svg viewBox="0 0 780 360" role="img" aria-label={`${symbol} candlestick price chart`} className="h-[360px] w-full candlestick-shadow">
          <defs>
            <linearGradient id="volumeGradient" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.42" />
              <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.04" />
            </linearGradient>
            <linearGradient id="bandGradient" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.13" />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.01" />
            </linearGradient>
          </defs>
          {[64, 116, 168, 220, 272].map((lineY) => (
            <line key={lineY} x1="20" x2="760" y1={lineY} y2={lineY} stroke="#1e293b" strokeDasharray="4 8" />
          ))}
          {[120, 260, 400, 540, 680].map((lineX) => (
            <line key={lineX} x1={lineX} x2={lineX} y1="38" y2="324" stroke="#111827" strokeDasharray="4 10" />
          ))}

          {activeIndicators.bollinger && (
            <>
              <path d={bandAreaPath} fill="url(#bandGradient)" opacity="0.7" />
              <path d={upperBandPath} fill="none" stroke="#38bdf8" strokeOpacity="0.32" strokeWidth="1.5" />
              <path d={lowerBandPath} fill="none" stroke="#38bdf8" strokeOpacity="0.32" strokeWidth="1.5" />
            </>
          )}

          {chartData.map((point, index) => {
            const x = mapX(index);
            const candleTop = mapY(Math.max(point.open, point.close));
            const candleBottom = mapY(Math.min(point.open, point.close));
            const candleHeight = Math.max(candleBottom - candleTop, 3);
            const positive = point.close >= point.open;
            const volumeHeight = (point.volume / maxVolume) * 52;

            return (
              <g key={`${point.date}-${index}`}>
                <rect
                  x={x - 3}
                  y={326 - volumeHeight}
                  width="6"
                  height={volumeHeight}
                  rx="2"
                  fill={positive ? '#10b981' : '#f43f5e'}
                  opacity="0.28"
                />
                <line x1={x} x2={x} y1={mapY(point.high)} y2={mapY(point.low)} stroke={positive ? '#10b981' : '#f43f5e'} strokeWidth="1.4" />
                <rect
                  x={x - 4.5}
                  y={candleTop}
                  width="9"
                  height={candleHeight}
                  rx="2"
                  fill={positive ? '#10b981' : '#f43f5e'}
                />
              </g>
            );
          })}

          {activeIndicators.movingAverage && <path d={movingAveragePath} fill="none" stroke="#f59e0b" strokeWidth="2.2" strokeLinecap="round" />}
          <text x="28" y="34" fill="#94a3b8" fontSize="12">{`H ${high.toFixed(2)}`}</text>
          <text x="684" y="34" fill="#94a3b8" fontSize="12">{`L ${low.toFixed(2)}`}</text>
          <text x="28" y="344" fill="#64748b" fontSize="12">Volume</text>
        </svg>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {[
          ['rsi', 'RSI', <Waves className="h-4 w-4" />],
          ['macd', 'MACD', <BarChart3 className="h-4 w-4" />],
          ['movingAverage', 'Moving Avg', <LineChart className="h-4 w-4" />],
          ['bollinger', 'Bollinger', <CandlestickChart className="h-4 w-4" />],
        ].map(([key, label, icon]) => (
          <button
            key={key as string}
            type="button"
            onClick={() => toggleIndicator(key as IndicatorKey)}
            className={`flex items-center justify-center gap-2 rounded-2xl border px-3 py-2.5 text-sm font-semibold transition-all ${
              activeIndicators[key as IndicatorKey]
                ? 'border-primary-400/30 bg-primary-500/15 text-primary-200'
                : 'border-white/10 bg-white/[0.035] text-slate-400 hover:bg-white/10 hover:text-white'
            }`}
          >
            {icon}
            {label}
          </button>
        ))}
      </div>

      {(activeIndicators.rsi || activeIndicators.macd) && (
        <div className="mt-4 grid gap-3 lg:grid-cols-2">
          {activeIndicators.rsi && <IndicatorMeter label="RSI" value={68} hint="Momentum strong, near overbought" />}
          {activeIndicators.macd && <IndicatorMeter label="MACD" value={74} hint="Bullish crossover strengthening" />}
        </div>
      )}
    </motion.section>
  );
}

function IndicatorMeter({ label, value, hint }: { label: string; value: number; hint: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-sm font-bold text-white">{label}</span>
        <span className="text-sm font-bold text-primary-300">{value}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-slate-800">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 0.9 }}
          className="h-full rounded-full bg-gradient-to-r from-primary-500 to-accent-emerald"
        />
      </div>
      <p className="mt-2 text-xs text-slate-500">{hint}</p>
    </div>
  );
}

function createMockCandles(symbol: string, timeframe: string) {
  const points = timeframe === '1D' ? 34 : timeframe === '1W' ? 42 : timeframe === '5Y' ? 70 : 58;
  const seed = symbol.split('').reduce((sum, char) => sum + char.charCodeAt(0), 0);
  let lastClose = 140 + (seed % 80);

  return Array.from({ length: points }, (_, index) => {
    const wave = Math.sin((index + seed) / 5) * 4 + Math.cos(index / 7) * 2.5;
    const open = lastClose + wave * 0.22;
    const close = open + Math.sin((index + seed) / 3) * 2.8 + (index / points) * 0.9;
    const high = Math.max(open, close) + 2.4 + Math.abs(Math.sin(index)) * 3.2;
    const low = Math.min(open, close) - 2.2 - Math.abs(Math.cos(index)) * 2.6;
    lastClose = close;

    return {
      date: `${index + 1}`,
      open: round(open),
      high: round(high),
      low: round(low),
      close: round(close),
      volume: 18_000_000 + ((seed * (index + 7)) % 55_000_000),
    };
  });
}

function round(value: number) {
  return Math.round(value * 100) / 100;
}
