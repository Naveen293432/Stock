import { motion } from 'framer-motion';
import { AlertCircle, BarChart3, Brain, Newspaper, ShieldAlert, Target, TrendingUp } from 'lucide-react';

interface AIInsightsProps {
  recommendation: 'buy' | 'sell' | 'hold';
  confidence: number;
  symbol?: string;
  name?: string;
}

export function AIInsightsPanel({ recommendation, confidence, symbol = 'AAPL', name = 'Apple Inc.' }: AIInsightsProps) {
  const recommendationConfig = {
    buy: { color: 'text-accent-emerald', bg: 'bg-accent-emerald/10', border: 'border-accent-emerald/30', label: 'Strong Buy' },
    sell: { color: 'text-accent-rose', bg: 'bg-accent-rose/10', border: 'border-accent-rose/30', label: 'Reduce' },
    hold: { color: 'text-accent-amber', bg: 'bg-accent-amber/10', border: 'border-accent-amber/30', label: 'Hold' },
  };

  const config = recommendationConfig[recommendation];

  const signals = [
    { icon: <TrendingUp className="h-4 w-4" />, label: 'Trend Prediction', value: 'Bullish 12h', tone: 'text-accent-emerald' },
    { icon: <ShieldAlert className="h-4 w-4" />, label: 'Risk Analysis', value: 'Moderate', tone: 'text-accent-amber' },
    { icon: <Newspaper className="h-4 w-4" />, label: 'News Impact', value: '+0.8 alpha', tone: 'text-primary-300' },
    { icon: <BarChart3 className="h-4 w-4" />, label: 'Sentiment', value: '72 / 100', tone: 'text-accent-emerald' },
  ];

  return (
    <motion.aside initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="card-glass p-5 sm:p-6">
      <div className="mb-5 flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl border border-primary-400/20 bg-primary-500/15 p-3 text-primary-300">
            <Brain className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white">AI Insights</h2>
            <p className="text-xs text-slate-500">{symbol} / {name}</p>
          </div>
        </div>
        <span className={`rounded-full border px-3 py-1 text-xs font-bold ${config.bg} ${config.color} ${config.border}`}>
          {config.label}
        </span>
      </div>

      <div className={`mb-5 rounded-2xl border p-4 ${config.bg} ${config.border}`}>
        <div className="mb-3 flex items-center justify-between">
          <span className="text-sm font-semibold text-white">Confidence</span>
          <span className={`text-2xl font-black ${config.color}`}>{confidence}%</span>
        </div>
        <div className="h-2.5 overflow-hidden rounded-full bg-black/30">
          <motion.div
            className={recommendation === 'buy' ? 'h-full rounded-full bg-accent-emerald' : recommendation === 'sell' ? 'h-full rounded-full bg-accent-rose' : 'h-full rounded-full bg-accent-amber'}
            initial={{ width: 0 }}
            animate={{ width: `${confidence}%` }}
            transition={{ duration: 1, ease: 'easeOut' }}
          />
        </div>
        <p className="mt-3 text-sm text-slate-300">
          Momentum, options flow, and news sentiment align with a favorable risk-adjusted setup.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {signals.map((signal, index) => (
          <motion.div
            key={signal.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.07 }}
            className="rounded-2xl border border-white/10 bg-white/[0.04] p-3"
          >
            <div className={`mb-2 ${signal.tone}`}>{signal.icon}</div>
            <p className="text-xs text-slate-500">{signal.label}</p>
            <p className="mt-1 text-sm font-bold text-white">{signal.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="mt-5 space-y-3 rounded-2xl border border-white/10 bg-black/20 p-4">
        <RiskLine label="Downside Risk" value="-8.5%" width="w-2/3" tone="bg-accent-rose" />
        <RiskLine label="Upside Potential" value="+12.3%" width="w-4/5" tone="bg-accent-emerald" />
        <RiskLine label="News Shock" value="Low" width="w-1/3" tone="bg-primary-500" />
      </div>

      <div className="mt-5 rounded-2xl border border-accent-amber/20 bg-accent-amber/10 p-4">
        <div className="mb-2 flex items-center gap-2 text-accent-amber">
          <AlertCircle className="h-4 w-4" />
          <span className="text-sm font-bold">Model Note</span>
        </div>
        <p className="text-sm text-slate-300">
          Confirmation improves above the prior high with volume at least 18% above the 20-day average.
        </p>
      </div>

      <button className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-primary-500 to-accent-cyan px-4 py-3 text-sm font-bold text-white shadow-glow-primary transition-transform hover:scale-[1.01]">
        <Target className="h-4 w-4" />
        View Detailed Analysis
      </button>
    </motion.aside>
  );
}

function RiskLine({ label, value, width, tone }: { label: string; value: string; width: string; tone: string }) {
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between text-xs">
        <span className="text-slate-400">{label}</span>
        <span className="font-bold text-white">{value}</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-slate-800">
        <div className={`h-full rounded-full ${width} ${tone}`} />
      </div>
    </div>
  );
}
