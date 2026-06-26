import { motion } from 'framer-motion';
import { Bell, Building2, ExternalLink, MoreVertical, Star, TrendingDown, TrendingUp, UserRound, Zap } from 'lucide-react';
import type { ReactNode } from 'react';
import { useState } from 'react';
import { Stock } from '../types/stock';

interface AdvancedStockCardProps {
  stock: Stock;
  onAddToWatchlist?: () => void;
  onRemoveFromWatchlist?: () => void;
  onSetAlert?: () => void;
  isWatchlisted?: boolean;
}

export function AdvancedStockCard({
  stock,
  onAddToWatchlist,
  onRemoveFromWatchlist,
  onSetAlert,
  isWatchlisted = false,
}: AdvancedStockCardProps) {
  const [showMenu, setShowMenu] = useState(false);
  const isPositive = stock.change >= 0;
  const pe = stock.sector === 'Technology' ? 31.8 : 22.5;
  const dividendYield = stock.assetType === 'crypto' ? 0 : 1.85;
  const targetPrice = stock.price * (isPositive ? 1.08 : 1.035);

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      className="card-glass group h-full p-5 transition-all hover:border-primary-400/40 hover:shadow-glow-primary"
    >
      <div className="mb-5 flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br from-slate-800 to-slate-950 shadow-inner-glow">
            <span className="text-lg font-black text-white">{stock.symbol.slice(0, 2)}</span>
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="truncate text-lg font-black text-white">{stock.symbol}</h3>
              <button
                type="button"
                onClick={isWatchlisted ? onRemoveFromWatchlist : onAddToWatchlist}
                className="text-slate-500 transition-colors hover:text-accent-amber"
                aria-label={isWatchlisted ? `Remove ${stock.symbol} from watchlist` : `Add ${stock.symbol} to watchlist`}
              >
                <Star className={`h-4 w-4 ${isWatchlisted ? 'fill-accent-amber text-accent-amber' : ''}`} />
              </button>
            </div>
            <p className="truncate text-sm text-slate-400">{stock.name}</p>
          </div>
        </div>

        <div className="relative">
          <button
            type="button"
            onClick={() => setShowMenu((value) => !value)}
            className="rounded-xl p-2 text-slate-500 opacity-100 transition-colors hover:bg-white/10 hover:text-white lg:opacity-0 lg:group-hover:opacity-100"
            aria-label={`Open ${stock.symbol} actions`}
          >
            <MoreVertical className="h-4 w-4" />
          </button>
          {showMenu && (
            <div className="absolute right-0 top-10 z-20 w-44 overflow-hidden rounded-2xl border border-white/10 bg-slate-950/95 shadow-2xl backdrop-blur-xl">
              <button className="flex w-full items-center gap-2 px-4 py-3 text-left text-sm text-slate-300 hover:bg-white/10 hover:text-white">
                <Building2 className="h-4 w-4" />
                Details
              </button>
              <button onClick={onSetAlert} className="flex w-full items-center gap-2 px-4 py-3 text-left text-sm text-slate-300 hover:bg-white/10 hover:text-white">
                <Bell className="h-4 w-4" />
                Set Alert
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-2">
        <Badge>{stock.sector || 'Technology'}</Badge>
        <Badge>
          <UserRound className="h-3 w-3" />
          {stock.ceo || 'N/A'}
        </Badge>
      </div>

      <div className="mb-5 rounded-2xl border border-white/10 bg-black/20 p-4">
        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-slate-500">Current Price</p>
            <p className="mt-1 text-3xl font-black text-white">${stock.price.toFixed(2)}</p>
          </div>
          <div className={`rounded-2xl px-3 py-2 text-sm font-bold ${isPositive ? 'bg-accent-emerald/10 text-accent-emerald' : 'bg-accent-rose/10 text-accent-rose'}`}>
            <span className="flex items-center gap-1">
              {isPositive ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
              {isPositive ? '+' : ''}{stock.change.toFixed(2)} ({isPositive ? '+' : ''}{stock.changePercent.toFixed(2)}%)
            </span>
          </div>
        </div>
      </div>

      <div className="mb-5 grid grid-cols-2 gap-2">
        <Metric label="Market Cap" value={stock.marketCap ? formatNumber(stock.marketCap) : 'N/A'} />
        <Metric label="Volume" value={formatNumber(stock.volume)} />
        <Metric label="Day High" value={`$${stock.high.toFixed(2)}`} />
        <Metric label="Day Low" value={`$${stock.low.toFixed(2)}`} />
        <Metric label="P/E Ratio" value={pe.toFixed(1)} />
        <Metric label="Dividend" value={`${dividendYield.toFixed(2)}%`} />
      </div>

      <div className="mb-5 rounded-2xl border border-primary-400/20 bg-primary-500/10 p-4">
        <div className="mb-2 flex items-center gap-2 text-primary-300">
          <Zap className="h-4 w-4" />
          <span className="text-xs font-black uppercase tracking-[0.16em]">AI Prediction</span>
        </div>
        <div className="flex items-center justify-between gap-3">
          <span className="text-sm font-bold text-white">Target ${targetPrice.toFixed(2)}</span>
          <span className="rounded-full bg-accent-emerald/15 px-2.5 py-1 text-xs font-bold text-accent-emerald">
            {isPositive ? '+8.0%' : '+3.5%'}
          </span>
        </div>
      </div>

      <div className="mt-auto flex gap-2">
        <button className="flex-1 rounded-2xl bg-accent-emerald px-4 py-2.5 text-sm font-bold text-white transition-transform hover:scale-[1.02]">
          Buy
        </button>
        <button className="flex-1 rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-white/10">
          Sell
        </button>
        <button className="rounded-2xl border border-white/10 bg-white/[0.05] px-3 text-slate-300 transition-colors hover:bg-white/10 hover:text-white" aria-label={`Open ${stock.symbol}`}>
          <ExternalLink className="h-4 w-4" />
        </button>
      </div>
    </motion.article>
  );
}

function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex max-w-full items-center gap-1 rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-1 text-xs font-semibold text-slate-300">
      {children}
    </span>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3">
      <p className="text-[11px] uppercase tracking-[0.14em] text-slate-500">{label}</p>
      <p className="mt-1 truncate text-sm font-bold text-white">{value}</p>
    </div>
  );
}

function formatNumber(num: number) {
  if (num >= 1e12) return `${(num / 1e12).toFixed(2)}T`;
  if (num >= 1e9) return `${(num / 1e9).toFixed(1)}B`;
  if (num >= 1e6) return `${(num / 1e6).toFixed(1)}M`;
  if (num >= 1e3) return `${(num / 1e3).toFixed(1)}K`;
  return num.toLocaleString();
}
