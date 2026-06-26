import { motion } from 'framer-motion';
import { ExternalLink, Newspaper, TrendingDown, TrendingUp } from 'lucide-react';

interface NewsItem {
  id: string;
  title: string;
  summary: string;
  source: string;
  timestamp: string;
  impact: 'positive' | 'negative' | 'neutral';
  sentiment: number;
  link?: string;
}

interface MarketNewsProps {
  news?: NewsItem[];
  title?: string;
}

const mockNews: NewsItem[] = [
  {
    id: '1',
    title: 'AI chip demand lifts semiconductor guidance',
    summary: 'Large-cap technology names extend gains as enterprise AI infrastructure spending remains resilient.',
    source: 'Reuters',
    timestamp: '2h ago',
    impact: 'positive',
    sentiment: 85,
    link: '#',
  },
  {
    id: '2',
    title: 'Rates desk prices lower volatility into close',
    summary: 'Treasury volatility eases while growth stocks recover from early-session pressure.',
    source: 'Bloomberg',
    timestamp: '4h ago',
    impact: 'neutral',
    sentiment: 54,
    link: '#',
  },
  {
    id: '3',
    title: 'Regulatory pressure weighs on mega-cap platforms',
    summary: 'Fresh proposals in Europe could add margin pressure to digital advertising leaders.',
    source: 'Financial Times',
    timestamp: '6h ago',
    impact: 'negative',
    sentiment: 28,
    link: '#',
  },
];

export function MarketNews({ news = mockNews, title = 'Market News' }: MarketNewsProps) {
  return (
    <motion.section initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="card-glass p-5 sm:p-6">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl border border-primary-400/20 bg-primary-500/15 p-3 text-primary-300">
            <Newspaper className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white">{title}</h2>
            <p className="text-sm text-slate-500">Sentiment-scored market headlines</p>
          </div>
        </div>
        <button className="rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-2 text-sm font-bold text-white hover:bg-white/10">
          View All
        </button>
      </div>

      <div className="grid gap-3">
        {news.map((newsItem, index) => {
          const positive = newsItem.impact === 'positive';
          const negative = newsItem.impact === 'negative';

          return (
            <motion.a
              key={newsItem.id}
              href={newsItem.link}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.06 }}
              className="group rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition-all hover:border-primary-400/30 hover:bg-white/[0.07]"
            >
              <div className="mb-3 flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold ${
                      positive ? 'bg-accent-emerald/10 text-accent-emerald' : negative ? 'bg-accent-rose/10 text-accent-rose' : 'bg-slate-700/30 text-slate-300'
                    }`}>
                      {positive && <TrendingUp className="h-3 w-3" />}
                      {negative && <TrendingDown className="h-3 w-3" />}
                      {newsItem.impact}
                    </span>
                    <span className="text-xs text-slate-500">{newsItem.source} / {newsItem.timestamp}</span>
                  </div>
                  <h3 className="text-base font-bold text-white transition-colors group-hover:text-primary-200">{newsItem.title}</h3>
                </div>
                <ExternalLink className="h-4 w-4 shrink-0 text-slate-600 transition-colors group-hover:text-primary-300" />
              </div>
              <p className="mb-3 text-sm text-slate-400">{newsItem.summary}</p>
              <div className="flex items-center gap-3">
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-800">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${newsItem.sentiment}%` }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                    className={`h-full rounded-full ${positive ? 'bg-accent-emerald' : negative ? 'bg-accent-rose' : 'bg-primary-500'}`}
                  />
                </div>
                <span className="text-xs font-bold text-slate-400">{newsItem.sentiment}%</span>
              </div>
            </motion.a>
          );
        })}
      </div>
    </motion.section>
  );
}
