import { motion } from 'framer-motion';
import { BarChart3, Briefcase, PieChart, TrendingUp } from 'lucide-react';
import { Cell, Pie, PieChart as RechartsPie, ResponsiveContainer, Tooltip } from 'recharts';

interface PortfolioSectionProps {
  totalInvestment: number;
  currentValue: number;
  assetAllocation?: Array<{ name: string; value: number; color: string }>;
}

export function PortfolioSection({
  totalInvestment,
  currentValue,
  assetAllocation = [
    { name: 'Equities', value: 52, color: '#0ea5e9' },
    { name: 'AI Basket', value: 18, color: '#10b981' },
    { name: 'Commodities', value: 16, color: '#f59e0b' },
    { name: 'Digital Assets', value: 14, color: '#a855f7' },
  ],
}: PortfolioSectionProps) {
  const profitLoss = currentValue - totalInvestment;
  const profitLossPercent = (profitLoss / totalInvestment) * 100;
  const isPositive = profitLoss >= 0;

  return (
    <motion.section initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
      <div className="card-glass p-5 sm:p-6">
        <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl border border-primary-400/20 bg-primary-500/15 p-3 text-primary-300">
              <Briefcase className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">Portfolio Intelligence</h2>
              <p className="text-sm text-slate-500">Allocation, exposure, and performance analytics</p>
            </div>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full border border-accent-emerald/20 bg-accent-emerald/10 px-3 py-1.5 text-sm font-bold text-accent-emerald">
            <TrendingUp className="h-4 w-4" />
            {isPositive ? '+' : ''}{profitLossPercent.toFixed(2)}%
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          <PortfolioMetric label="Total Investment" value={`$${totalInvestment.toLocaleString('en-US')}`} detail="Capital deployed" />
          <PortfolioMetric label="Current Value" value={`$${currentValue.toLocaleString('en-US')}`} detail="Live market value" />
          <PortfolioMetric
            label="Profit / Loss"
            value={`${isPositive ? '+' : '-'}$${Math.abs(profitLoss).toLocaleString('en-US')}`}
            detail="Realized and unrealized"
            positive={isPositive}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <div className="card-glass p-5 sm:p-6">
          <div className="mb-4 flex items-center gap-2">
            <PieChart className="h-5 w-5 text-primary-300" />
            <h3 className="font-bold text-white">Asset Allocation</h3>
          </div>
          <div className="h-[270px]">
            <ResponsiveContainer width="100%" height="100%">
              <RechartsPie>
                <Pie data={assetAllocation} dataKey="value" nameKey="name" innerRadius={62} outerRadius={96} paddingAngle={3}>
                  {assetAllocation.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  content={({ active, payload }) => {
                    if (!active || !payload?.length) return null;
                    const item = payload[0];
                    return (
                      <div className="rounded-2xl border border-white/10 bg-slate-950/95 px-3 py-2 text-sm text-white shadow-2xl">
                        {item.name}: {item.value}%
                      </div>
                    );
                  }}
                />
              </RechartsPie>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {assetAllocation.map((item) => (
              <div key={item.name} className="flex items-center gap-2 text-sm text-slate-300">
                <span className={`h-2.5 w-2.5 rounded-full ${getAllocationSwatch(item.color)}`} />
                {item.name} {item.value}%
              </div>
            ))}
          </div>
        </div>

        <div className="card-glass p-5 sm:p-6">
          <div className="mb-5 flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-primary-300" />
            <h3 className="font-bold text-white">Sector Distribution</h3>
          </div>
          <div className="space-y-4">
            {[
              { sector: 'Technology', percentage: 35, tone: 'bg-primary-500' },
              { sector: 'Financials', percentage: 20, tone: 'bg-accent-emerald' },
              { sector: 'Healthcare', percentage: 18, tone: 'bg-accent-purple' },
              { sector: 'Energy', percentage: 15, tone: 'bg-accent-amber' },
              { sector: 'Defensive', percentage: 12, tone: 'bg-slate-500' },
            ].map((item, index) => (
              <motion.div key={item.sector} initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.06 }}>
                <div className="mb-1.5 flex items-center justify-between text-sm">
                  <span className="text-slate-300">{item.sector}</span>
                  <span className="font-bold text-white">{item.percentage}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                  <motion.div
                    className={`h-full rounded-full ${item.tone}`}
                    initial={{ width: 0 }}
                    animate={{ width: `${item.percentage}%` }}
                    transition={{ duration: 0.9, delay: 0.1 + index * 0.05 }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}

function PortfolioMetric({ label, value, detail, positive }: { label: string; value: string; detail: string; positive?: boolean }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
      <p className="text-xs uppercase tracking-[0.16em] text-slate-500">{label}</p>
      <p className={`mt-2 text-2xl font-black ${positive === undefined ? 'text-white' : positive ? 'text-accent-emerald' : 'text-accent-rose'}`}>
        {value}
      </p>
      <p className="mt-1 text-sm text-slate-500">{detail}</p>
    </div>
  );
}

function getAllocationSwatch(color: string) {
  const swatches: Record<string, string> = {
    '#0ea5e9': 'bg-primary-500',
    '#10b981': 'bg-accent-emerald',
    '#f59e0b': 'bg-accent-amber',
    '#a855f7': 'bg-accent-purple',
  };

  return swatches[color] || 'bg-slate-500';
}
