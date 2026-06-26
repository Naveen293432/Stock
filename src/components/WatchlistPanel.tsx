import { motion } from 'framer-motion';
import { Heart, TrendingDown, TrendingUp, X } from 'lucide-react';
import { Stock } from '../types/stock';

interface WatchlistPanelProps {
  stocks: Stock[];
  onRemove?: (symbol: string) => void;
  onClickStock?: (symbol: string) => void;
  title?: string;
}

export function WatchlistPanel({ stocks, onRemove, onClickStock, title = 'Watchlist' }: WatchlistPanelProps) {
  return (
    <motion.section initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="card-glass p-5">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="flex items-center gap-2 text-lg font-bold text-white">
            <Heart className="h-5 w-5 text-accent-rose" />
            {title}
          </h2>
          <p className="text-sm text-slate-500">Real-time movers and favorites</p>
        </div>
        <span className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-xs font-bold text-slate-300">
          {stocks.length}
        </span>
      </div>

      <div className="max-h-[520px] space-y-3 overflow-y-auto pr-1 scrollbar-hidden">
        {stocks.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] py-10 text-center text-slate-400">
            <Heart className="mx-auto mb-2 h-8 w-8 opacity-40" />
            <p className="text-sm">No stocks in your watchlist</p>
          </div>
        ) : (
          stocks.map((stock, index) => {
            const isPositive = stock.change >= 0;

            return (
              <motion.button
                key={stock.symbol}
                type="button"
                initial={{ opacity: 0, x: -14 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.04 }}
                onClick={() => onClickStock?.(stock.symbol)}
                className="group w-full rounded-2xl border border-white/10 bg-white/[0.04] p-3 text-left transition-all hover:border-primary-400/30 hover:bg-white/[0.07]"
              >
                <div className="mb-3 flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-black text-white">{stock.symbol}</p>
                    <p className="truncate text-xs text-slate-500">{stock.name}</p>
                  </div>
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      onRemove?.(stock.symbol);
                    }}
                    className="rounded-xl p-1.5 text-slate-600 opacity-100 transition-colors hover:bg-accent-rose/10 hover:text-accent-rose lg:opacity-0 lg:group-hover:opacity-100"
                    aria-label={`Remove ${stock.symbol}`}
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="mb-3 flex items-center justify-between">
                  <span className="text-lg font-black text-white">${stock.price.toFixed(2)}</span>
                  <span className={`flex items-center gap-1 text-sm font-bold ${isPositive ? 'text-accent-emerald' : 'text-accent-rose'}`}>
                    {isPositive ? <TrendingUp className="h-3.5 w-3.5" /> : <TrendingDown className="h-3.5 w-3.5" />}
                    {isPositive ? '+' : ''}{stock.changePercent.toFixed(2)}%
                  </span>
                </div>

                <svg viewBox="0 0 180 28" aria-hidden="true" className="h-7 w-full">
                  <polyline
                    points={createSparkline(index, isPositive)}
                    fill="none"
                    stroke={isPositive ? '#10b981' : '#f43f5e'}
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </motion.button>
            );
          })
        )}
      </div>
    </motion.section>
  );
}

function createSparkline(index: number, positive: boolean) {
  return Array.from({ length: 12 }, (_, i) => {
    const baseline = positive ? 20 - i * 0.9 : 9 + i * 0.8;
    const y = baseline + Math.sin(i + index) * 4;
    return `${i * 16},${Math.max(4, Math.min(24, y)).toFixed(1)}`;
  }).join(' ');
}
