import { motion } from 'framer-motion';
import { Activity, Brain, Radio, ShieldCheck, TrendingDown, TrendingUp, Zap } from 'lucide-react';
import type { ReactNode } from 'react';

interface DashboardHeroProps {
  portfolioValue: number;
  dailyPnL: number;
  marketSentiment: number;
  aiConfidence: number;
  trendingStock?: string;
}

export function DashboardHero({
  portfolioValue,
  dailyPnL,
  marketSentiment,
  aiConfidence,
  trendingStock = 'NVDA',
}: DashboardHeroProps) {
  const isPositive = dailyPnL >= 0;

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.1 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 18 },
    show: { opacity: 1, y: 0, transition: { duration: 0.45 } },
  };

  return (
    <motion.section variants={container} initial="hidden" animate="show" className="space-y-5">
      <motion.div variants={item} className="card-glass overflow-hidden p-5 sm:p-6 lg:p-7">
        <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
          <div className="max-w-3xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-accent-emerald/20 bg-accent-emerald/10 px-3 py-1.5 text-xs font-semibold text-accent-emerald">
              <Radio className="h-3.5 w-3.5" />
              Live AI market intelligence
            </div>
            <h1 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
              Institutional Stock Intelligence
            </h1>
            <p className="mt-3 max-w-2xl text-sm text-slate-400 sm:text-base">
              Real-time portfolio telemetry, market sentiment, risk signals, and AI prediction confidence in one command center.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 xl:min-w-[640px]">
            <HeroMetric
              icon={<Zap className="h-5 w-5" />}
              label="Portfolio Value"
              value={`$${portfolioValue.toLocaleString('en-US', { maximumFractionDigits: 2 })}`}
              detail={`${isPositive ? '+' : '-'}$${Math.abs(dailyPnL).toLocaleString('en-US')} today`}
              tone="cyan"
            />
            <HeroMetric
              icon={isPositive ? <TrendingUp className="h-5 w-5" /> : <TrendingDown className="h-5 w-5" />}
              label="Daily P/L"
              value={`${isPositive ? '+' : '-'}2.45%`}
              detail={isPositive ? 'Outperforming S&P' : 'Below benchmark'}
              tone={isPositive ? 'emerald' : 'rose'}
            />
            <HeroMetric
              icon={<Activity className="h-5 w-5" />}
              label="Sentiment"
              value={`${marketSentiment}%`}
              detail="Bullish breadth"
              tone="emerald"
            />
            <HeroMetric
              icon={<Brain className="h-5 w-5" />}
              label="AI Confidence"
              value={`${aiConfidence}%`}
              detail="High conviction"
              tone="cyan"
            />
          </div>
        </div>

        <div className="market-tape mt-6 overflow-hidden rounded-2xl border border-white/10 bg-black/20">
          <motion.div
            className="flex min-w-max gap-6 px-4 py-3 text-sm"
            animate={{ x: ['0%', '-35%'] }}
            transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
          >
            {[
              [trendingStock, '+8.25%'],
              ['AAPL', '+1.21%'],
              ['MSFT', '+1.28%'],
              ['TSLA', '-1.27%'],
              ['GOLD', '+0.53%'],
              ['ALGO', '+3.70%'],
              ['VIX', '18.5'],
              ['NASDAQ', '+1.62%'],
            ].map(([symbol, change]) => (
              <span key={`${symbol}-${change}`} className="flex items-center gap-2 text-slate-300">
                <ShieldCheck className="h-3.5 w-3.5 text-primary-400" />
                <strong className="text-white">{symbol}</strong>
                <span className={change.startsWith('-') ? 'text-accent-rose' : 'text-accent-emerald'}>{change}</span>
              </span>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </motion.section>
  );
}

function HeroMetric({
  icon,
  label,
  value,
  detail,
  tone,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  detail: string;
  tone: 'cyan' | 'emerald' | 'rose';
}) {
  const toneClass = {
    cyan: 'text-primary-300 bg-primary-500/15 border-primary-400/20',
    emerald: 'text-accent-emerald bg-accent-emerald/10 border-accent-emerald/20',
    rose: 'text-accent-rose bg-accent-rose/10 border-accent-rose/20',
  }[tone];

  return (
    <motion.div whileHover={{ y: -3 }} className="rounded-2xl border border-white/10 bg-white/[0.045] p-4">
      <div className={`mb-4 inline-flex rounded-2xl border p-2 ${toneClass}`}>{icon}</div>
      <p className="text-xs font-medium uppercase tracking-[0.18em] text-slate-500">{label}</p>
      <p className="mt-2 text-xl font-bold text-white sm:text-2xl">{value}</p>
      <p className="mt-1 text-xs text-slate-400">{detail}</p>
    </motion.div>
  );
}
