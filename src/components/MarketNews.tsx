import { motion } from 'framer-motion';
import { Newspaper, ExternalLink, TrendingUp, TrendingDown } from 'lucide-react';

interface NewsItem {
  id: string;
  title: string;
  summary: string;
  source: string;
  timestamp: string;
  impact: 'positive' | 'negative' | 'neutral';
  sentiment: number; // 0-100
  link?: string;
}

interface MarketNewsProps {
  news?: NewsItem[];
  title?: string;
}

const mockNews: NewsItem[] = [
  {
    id: '1',
    title: 'Apple Reports Record Q4 Earnings, Beats Expectations',
    summary: 'Apple Inc. exceeded quarterly expectations with strong iPhone sales and services revenue growth.',
    source: 'Reuters',
    timestamp: '2 hours ago',
    impact: 'positive',
    sentiment: 85,
    link: '#',
  },
  {
    id: '2',
    title: 'Tech Sector Faces Regulatory Headwinds',
    summary: 'New regulatory proposals could impact major tech companies\' profitability in Q1 2024.',
    source: 'Bloomberg',
    timestamp: '4 hours ago',
    impact: 'negative',
    sentiment: 25,
    link: '#',
  },
  {
    id: '3',
    title: 'Market Rally Continues as Inflation Concerns Ease',
    summary: 'Stock markets rally on expectations of slower interest rate increases from the Federal Reserve.',
    source: 'CNBC',
    timestamp: '6 hours ago',
    impact: 'positive',
    sentiment: 72,
    link: '#',
  },
  {
    id: '4',
    title: 'Earnings Season Kicks Off with Mixed Results',
    summary: 'Early earnings reports show diverging trends across sectors as companies navigate challenging economy.',
    source: 'Financial Times',
    timestamp: '8 hours ago',
    impact: 'neutral',
    sentiment: 50,
    link: '#',
  },
];

export function MarketNews({ news = mockNews, title = 'Market News' }: MarketNewsProps) {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  const getImpactColors = (impact: string) => {
    switch (impact) {
      case 'positive':
        return 'border-accent-emerald/30 bg-accent-emerald/5';
      case 'negative':
        return 'border-accent-rose/30 bg-accent-rose/5';
      default:
        return 'border-slate-700/30 bg-slate-800/30';
    }
  };

  const getImpactBadge = (impact: string) => {
    switch (impact) {
      case 'positive':
        return { text: 'Positive', color: 'bg-accent-emerald/20 text-accent-emerald' };
      case 'negative':
        return { text: 'Negative', color: 'bg-accent-rose/20 text-accent-rose' };
      default:
        return { text: 'Neutral', color: 'bg-slate-700/20 text-slate-400' };
    }
  };

  return (
    <motion.section
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-6"
    >
      <motion.div variants={item} className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <motion.div
            className="p-2.5 rounded-lg bg-primary-500/20"
            whileHover={{ scale: 1.1 }}
          >
            <Newspaper className="w-5 h-5 text-primary-400" />
          </motion.div>
          <div>
            <h3 className="text-lg font-bold text-white">{title}</h3>
            <p className="text-sm text-slate-500">Latest market updates and insights</p>
          </div>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-4 py-2 rounded-lg bg-primary-500 hover:bg-primary-600 text-white font-medium text-sm transition-colors"
        >
          View All
        </motion.button>
      </motion.div>

      <div className="space-y-4">
        {news.map((newsItem, index) => {
          const badge = getImpactBadge(newsItem.impact);

          return (
            <motion.a
              key={newsItem.id}
              variants={item}
              href={newsItem.link}
              className={`block p-5 rounded-lg border transition-all duration-300 hover:border-primary-500/50 hover:shadow-lg cursor-pointer group ${getImpactColors(newsItem.impact)}`}
              whileHover={{ x: 4 }}
            >
              <div className="flex items-start justify-between gap-4 mb-3">
                <div className="flex-1">
                  <div className="flex items-start gap-2 mb-2">
                    <h4 className="text-base font-bold text-white group-hover:text-primary-300 transition-colors line-clamp-2">
                      {newsItem.title}
                    </h4>
                    <motion.div
                      className={`flex-shrink-0 px-2 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${badge.color}`}
                      animate={{ scale: [1, 1.05, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      {newsItem.impact === 'positive' && <TrendingUp className="w-3 h-3 inline mr-1" />}
                      {newsItem.impact === 'negative' && <TrendingDown className="w-3 h-3 inline mr-1" />}
                      {badge.text}
                    </motion.div>
                  </div>
                  <p className="text-sm text-slate-400 mb-3 line-clamp-2">{newsItem.summary}</p>
                </div>
                <motion.div
                  className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"
                  whileHover={{ scale: 1.1 }}
                >
                  <ExternalLink className="w-4 h-4 text-primary-400" />
                </motion.div>
              </div>

              {/* Sentiment Bar */}
              <div className="flex items-center gap-3 mb-3">
                <div className="flex-1 h-1.5 bg-slate-700 rounded-full overflow-hidden">
                  <motion.div
                    className={`h-full ${
                      newsItem.impact === 'positive'
                        ? 'bg-accent-emerald'
                        : newsItem.impact === 'negative'
                        ? 'bg-accent-rose'
                        : 'bg-slate-500'
                    }`}
                    initial={{ width: 0 }}
                    animate={{ width: `${newsItem.sentiment}%` }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                  />
                </div>
                <span className="text-xs font-bold text-slate-400">{newsItem.sentiment}%</span>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span className="font-medium">{newsItem.source}</span>
                <span>{newsItem.timestamp}</span>
              </div>
            </motion.a>
          );
        })}
      </div>
    </motion.section>
  );
}
