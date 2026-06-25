import { HistoricalData, CompanyNews, StockWithNews } from '../types/stock';

const FINNHUB_API_KEY = import.meta.env.VITE_FINNHUB_API_KEY as string | undefined;
const FINNHUB_BASE_URL = 'https://finnhub.io/api/v1';
const USE_REAL_TIME_API = Boolean(FINNHUB_API_KEY);
const GOLD_MARKET_SYMBOL = 'OANDA:XAU_USD';

interface FinnhubNewsItem {
  datetime?: number;
  headline?: string;
  summary?: string;
  source?: string;
  url?: string;
}

interface FinnhubQuote {
  c?: number;
  d?: number;
  dp?: number;
  h?: number;
  l?: number;
  o?: number;
  pc?: number;
  v?: number;
}

interface FinnhubProfile {
  country?: string;
  currency?: string;
  exchange?: string;
  finnhubIndustry?: string;
  ipo?: string;
  logo?: string;
  marketCapitalization?: number;
  name?: string;
  phone?: string;
  shareOutstanding?: number;
  ticker?: string;
  weburl?: string;
  url?: string;
  ceo?: string;
  employees?: number;
}

interface FinnhubSearchItem {
  symbol: string;
}

const isFinnhubSearchItem = (item: unknown): item is FinnhubSearchItem => {
  return (
    typeof item === 'object' &&
    item !== null &&
    'symbol' in item &&
    typeof (item as { symbol?: unknown }).symbol === 'string'
  );
};

const fetchFinnhub = async (path: string, params: Record<string, string>) => {
  if (!FINNHUB_API_KEY) {
    throw new Error('Missing Finnhub API key');
  }

  const url = new URL(`${FINNHUB_BASE_URL}/${path}`);
  Object.entries(params).forEach(([key, value]) => url.searchParams.set(key, value));
  url.searchParams.set('token', FINNHUB_API_KEY);

  const response = await fetch(url.toString());
  if (!response.ok) {
    throw new Error(`Finnhub request failed: ${response.status} ${response.statusText}`);
  }

  return response.json();
};

const mapFinnhubNews = (ticker: string, items: FinnhubNewsItem[]): CompanyNews[] => {
  return (items || []).slice(0, 5).map((item) => ({
    id: `${ticker}-${item.datetime}-${item.headline}`,
    title: item.headline || `${ticker} News`,
    summary: item.summary || item.headline || 'No summary available.',
    publishedAt: item.datetime ? new Date(item.datetime * 1000).toISOString() : new Date().toISOString(),
    source: item.source || 'Finnhub',
    sentiment: 'neutral',
    url: item.url,
  }));
};

const getFinnhubResolution = (period: string) => {
  if (period === '1Y') return 'W';
  return 'D';
};

const makeStockFromFinnhub = (
  symbol: string,
  quote: FinnhubQuote,
  profile: FinnhubProfile,
  news: CompanyNews[] = []
): StockWithNews => {
  const previousClose = quote.pc ?? quote.c ?? 0;
  const currentPrice = quote.c ?? previousClose;
  const priceChange = currentPrice - previousClose;
  const changePercent = previousClose !== 0 ? (priceChange / previousClose) * 100 : 0;

  return {
    symbol,
    name: profile.name || symbol,
    assetType: profile.exchange === 'CRYPTO' || symbol === 'ALGO' ? 'crypto' : 'stock',
    blockchain: symbol === 'ALGO' ? 'Algorand' : undefined,
    price: Math.round(currentPrice * 100) / 100,
    change: Math.round(priceChange * 100) / 100,
    changePercent: Math.round(changePercent * 100) / 100,
    volume: quote.v || 0,
    marketCap: typeof profile.marketCapitalization === 'number' ? profile.marketCapitalization * 1_000_000 : undefined,
    previousClose: Math.round(previousClose * 100) / 100,
    open: Math.round((quote.o ?? currentPrice) * 100) / 100,
    high: Math.round((quote.h ?? currentPrice) * 100) / 100,
    low: Math.round((quote.l ?? currentPrice) * 100) / 100,
    lastUpdated: new Date().toISOString(),
    ceo: profile.ceo || 'N/A',
    establishedYear: profile.ipo ? new Date(profile.ipo).getFullYear() : 0,
    sector: profile.finnhubIndustry || 'Unknown',
    headquarters: [profile.country, profile.exchange].filter(Boolean).join(', ') || 'Global',
    employees: profile.employees ?? undefined,
    website: profile.weburl || profile.url || '',
    news,
  };
};

const makeGoldFromFinnhub = (quote: FinnhubQuote): StockWithNews => {
  const previousClose = quote.pc ?? quote.c ?? 0;
  const currentPrice = quote.c ?? previousClose;
  const priceChange = currentPrice - previousClose;
  const changePercent = previousClose !== 0 ? (priceChange / previousClose) * 100 : 0;

  return {
    symbol: 'GOLD',
    name: 'Gold Spot',
    sector: 'Commodity',
    price: Math.round(currentPrice * 100) / 100,
    change: Math.round(priceChange * 100) / 100,
    changePercent: Math.round(changePercent * 100) / 100,
    volume: quote.v || 0,
    previousClose: Math.round(previousClose * 100) / 100,
    open: Math.round((quote.o ?? currentPrice) * 100) / 100,
    high: Math.round((quote.h ?? currentPrice) * 100) / 100,
    low: Math.round((quote.l ?? currentPrice) * 100) / 100,
    lastUpdated: new Date().toISOString(),
    ceo: 'N/A',
    establishedYear: 0,
    headquarters: 'Global',
    website: 'https://www.investing.com/commodities/gold',
    news: [
      {
        id: 'gold-live-1',
        title: 'Gold spot price is updating live',
        summary: 'Gold is being tracked as a live commodity quote and refreshed with the rest of the watchlist.',
        publishedAt: new Date().toISOString(),
        source: 'Market Feed',
        sentiment: 'neutral'
      }
    ]
  };
};

const SYNTHETIC_STOCKS: Record<string, StockWithNews> = {};

const MOCK_STOCKS: Record<string, StockWithNews> = {
  'AAPL': {
    symbol: 'AAPL',
    name: 'Apple Inc.',
    price: 195.89,
    change: 2.34,
    changePercent: 1.21,
    volume: 45678900,
    marketCap: 3040000000000,
    previousClose: 193.55,
    open: 194.20,
    high: 196.45,
    low: 193.80,
    lastUpdated: new Date().toISOString(),
    ceo: 'Tim Cook',
    establishedYear: 1976,
    sector: 'Technology',
    headquarters: 'Cupertino, California',
    employees: 164000,
    website: 'apple.com',
    news: [
      {
        id: '1',
        title: 'Apple Reports Strong Q4 Earnings',
        summary: 'Apple exceeded expectations with iPhone sales driving revenue growth despite market challenges.',
        publishedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        source: 'Reuters',
        sentiment: 'positive'
      },
      {
        id: '2',
        title: 'New iPhone 15 Series Launch Success',
        summary: 'Apple\'s latest iPhone series shows strong initial sales with improved camera and USB-C adoption.',
        publishedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
        source: 'TechCrunch',
        sentiment: 'positive'
      }
    ]
  },
  'GOOGL': {
    symbol: 'GOOGL',
    name: 'Alphabet Inc.',
    price: 138.21,
    change: -1.87,
    changePercent: -1.33,
    volume: 28934500,
    marketCap: 1750000000000,
    previousClose: 140.08,
    open: 139.50,
    high: 140.25,
    low: 137.90,
    lastUpdated: new Date().toISOString(),
    ceo: 'Sundar Pichai',
    establishedYear: 1998,
    sector: 'Technology',
    headquarters: 'Mountain View, California',
    employees: 182502,
    website: 'abc.xyz',
    news: [
      {
        id: '3',
        title: 'Google AI Advances in Healthcare',
        summary: 'Alphabet\'s DeepMind announces breakthrough in protein structure prediction with potential medical applications.',
        publishedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
        source: 'Nature',
        sentiment: 'positive'
      },
      {
        id: '4',
        title: 'Regulatory Challenges in EU',
        summary: 'Google faces new antitrust investigations in Europe regarding search and advertising practices.',
        publishedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
        source: 'Financial Times',
        sentiment: 'negative'
      }
    ]
  },
  'MSFT': {
    symbol: 'MSFT',
    name: 'Microsoft Corporation',
    price: 414.67,
    change: 5.23,
    changePercent: 1.28,
    volume: 19876543,
    marketCap: 3080000000000,
    previousClose: 409.44,
    open: 411.20,
    high: 415.80,
    low: 410.50,
    lastUpdated: new Date().toISOString(),
    ceo: 'Satya Nadella',
    establishedYear: 1975,
    sector: 'Technology',
    headquarters: 'Redmond, Washington',
    employees: 221000,
    website: 'microsoft.com',
    news: [
      {
        id: '5',
        title: 'Azure Cloud Growth Continues',
        summary: 'Microsoft Azure shows 29% growth in Q4, maintaining strong position against AWS in cloud computing.',
        publishedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
        source: 'Bloomberg',
        sentiment: 'positive'
      },
      {
        id: '6',
        title: 'AI Integration Across Office Suite',
        summary: 'Microsoft announces deeper AI integration in Office 365 with new Copilot features for productivity.',
        publishedAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
        source: 'The Verge',
        sentiment: 'positive'
      }
    ]
  },
  'TSLA': {
    symbol: 'TSLA',
    name: 'Tesla, Inc.',
    price: 248.50,
    change: -3.21,
    changePercent: -1.27,
    volume: 67543210,
    marketCap: 792000000000,
    previousClose: 251.71,
    open: 250.30,
    high: 252.10,
    low: 247.80,
    lastUpdated: new Date().toISOString(),
    ceo: 'Elon Musk',
    establishedYear: 2003,
    sector: 'Automotive',
    headquarters: 'Austin, Texas',
    employees: 140473,
    website: 'tesla.com',
    news: [
      {
        id: '7',
        title: 'Cybertruck Production Ramp-Up',
        summary: 'Tesla begins mass production of Cybertruck with first deliveries expected to meet initial demand.',
        publishedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        source: 'Electrek',
        sentiment: 'positive'
      },
      {
        id: '8',
        title: 'Autopilot Safety Investigation',
        summary: 'NHTSA continues investigation into Tesla Autopilot system following recent safety concerns.',
        publishedAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
        source: 'CNN Business',
        sentiment: 'negative'
      }
    ]
  },
  'AMZN': {
    symbol: 'AMZN',
    name: 'Amazon.com, Inc.',
    price: 178.35,
    change: 4.12,
    changePercent: 2.36,
    volume: 34567890,
    marketCap: 1850000000000,
    previousClose: 174.23,
    open: 175.60,
    high: 179.20,
    low: 175.10,
    lastUpdated: new Date().toISOString(),
    ceo: 'Andy Jassy',
    establishedYear: 1994,
    sector: 'E-commerce',
    headquarters: 'Seattle, Washington',
    employees: 1541000,
    website: 'amazon.com',
    news: [
      {
        id: '9',
        title: 'AWS Revenue Beats Expectations',
        summary: 'Amazon Web Services continues to drive profitability with 12% growth in cloud infrastructure revenue.',
        publishedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
        source: 'MarketWatch',
        sentiment: 'positive'
      },
      {
        id: '10',
        title: 'Prime Day Sales Record',
        summary: 'Amazon reports record-breaking Prime Day sales with significant growth in international markets.',
        publishedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
        source: 'CNBC',
        sentiment: 'positive'
      }
    ]
  },
  'NVDA': {
    symbol: 'NVDA',
    name: 'NVIDIA Corporation',
    price: 875.60,
    change: 12.45,
    changePercent: 1.44,
    volume: 56789012,
    marketCap: 2160000000000,
    previousClose: 863.15,
    open: 868.90,
    high: 880.30,
    low: 865.40,
    lastUpdated: new Date().toISOString(),
    ceo: 'Jensen Huang',
    establishedYear: 1993,
    sector: 'Semiconductors',
    headquarters: 'Santa Clara, California',
    employees: 29600,
    website: 'nvidia.com',
    news: [
      {
        id: '11',
        title: 'AI Chip Demand Surge',
        summary: 'NVIDIA reports unprecedented demand for AI chips with data center revenue up 206% year-over-year.',
        publishedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
        source: 'Wall Street Journal',
        sentiment: 'positive'
      },
      {
        id: '12',
        title: 'New RTX 4090 Graphics Card',
        summary: 'NVIDIA launches next-generation RTX 4090 with improved performance for gaming and content creation.',
        publishedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
        source: 'Tom\'s Hardware',
        sentiment: 'positive'
      }
    ]
  },
  'ALGO': {
    symbol: 'ALGO',
    name: 'Algorand',
    assetType: 'crypto',
    blockchain: 'Algorand',
    price: 0.28,
    change: 0.01,
    changePercent: 3.70,
    volume: 120345678,
    marketCap: 2200000000,
    previousClose: 0.27,
    open: 0.27,
    high: 0.29,
    low: 0.26,
    lastUpdated: new Date().toISOString(),
    ceo: 'Staci Warden',
    establishedYear: 2019,
    sector: 'Blockchain',
    headquarters: 'Boston, Massachusetts',
    employees: 300,
    website: 'algorand.co',
    news: [
      {
        id: '13',
        title: 'Algorand Ecosystem Expands Enterprise Pilots',
        summary: 'Algorand-backed initiatives continue to add enterprise pilots focused on tokenized assets and payments.',
        publishedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        source: 'CoinDesk',
        sentiment: 'positive'
      },
      {
        id: '14',
        title: 'Developer Activity Increases on Algorand',
        summary: 'New tooling and grants programs are driving sustained developer activity across DeFi and RWA projects.',
        publishedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
        source: 'The Block',
        sentiment: 'positive'
      }
    ]
  },
  'GOLD': {
    symbol: 'GOLD',
    name: 'Gold Spot',
    sector: 'Commodity',
    price: 2350.75,
    change: 12.4,
    changePercent: 0.53,
    volume: 0,
    previousClose: 2338.35,
    open: 2342.1,
    high: 2362.8,
    low: 2340.2,
    lastUpdated: new Date().toISOString(),
    ceo: 'N/A',
    establishedYear: 0,
    headquarters: 'Global',
    website: 'https://www.investing.com/commodities/gold',
    news: [
      {
        id: 'gold-1',
        title: 'Gold remains a live safe-haven asset',
        summary: 'Gold pricing is refreshed alongside the rest of the dashboard so you can track the metal in real time.',
        publishedAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
        source: 'Market Feed',
        sentiment: 'neutral'
      }
    ]
  }
};

// Mock popular stocks for suggestions
export const POPULAR_STOCKS = [
  'AAPL', 'MSFT', 'GOOGL', 'AMZN', 'NVDA', 'META', 'TSLA', 'NFLX',
  'ORCL', 'CRM', 'ADBE', 'INTC', 'AMD', 'PYPL', 'UBER', 'SPOT',
  'SQ', 'SNAP', 'PINS', 'ROKU', 'ZM', 'DOCU', 'V', 'MA', 'JPM',
  'BAC', 'DIS', 'KO', 'PEP', 'WMT', 'MCD', 'COST', 'XOM', 'CVX',
  'IBM', 'CSCO', 'QCOM', 'AVGO', 'TSM', 'SHOP', 'SNOW', 'PANW', 'NOW',
  'GOLD', 'ALGO'
];

// Simulate real-time price fluctuations
const updateMockPrices = () => {
  Object.values(MOCK_STOCKS).forEach(stock => {
    const volatility = 0.002; // 0.2% max change per update
    const randomChange = (Math.random() - 0.5) * 2 * volatility;
    const newPrice = stock.price * (1 + randomChange);
    const priceChange = newPrice - stock.previousClose;
    const percentChange = (priceChange / stock.previousClose) * 100;

    stock.price = Math.round(newPrice * 100) / 100;
    stock.change = Math.round(priceChange * 100) / 100;
    stock.changePercent = Math.round(percentChange * 100) / 100;
    stock.lastUpdated = new Date().toISOString();
  });

  Object.values(SYNTHETIC_STOCKS).forEach(stock => {
    const volatility = 0.0015; // Keep synthetic moves smooth to reduce UI jitter
    const randomChange = (Math.random() - 0.5) * 2 * volatility;
    const newPrice = Math.max(stock.price * (1 + randomChange), 0.01);
    const priceChange = newPrice - stock.previousClose;
    const percentChange = (priceChange / stock.previousClose) * 100;

    stock.price = Math.round(newPrice * 100) / 100;
    stock.change = Math.round(priceChange * 100) / 100;
    stock.changePercent = Math.round(percentChange * 100) / 100;
    stock.high = Math.max(stock.high, stock.price);
    stock.low = Math.min(stock.low, stock.price);
    stock.lastUpdated = new Date().toISOString();
  });
};

const hashSymbol = (symbol: string) => {
  let hash = 0;
  for (let i = 0; i < symbol.length; i++) {
    hash = (hash << 5) - hash + symbol.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
};

const createSyntheticStock = (symbol: string): StockWithNews => {
  const normalizedSymbol = symbol.toUpperCase();
  const hash = hashSymbol(normalizedSymbol);
  const basePrice = (hash % 50000) / 100 + 10;
  const initialChange = ((hash % 1200) - 600) / 100;
  const previousClose = Math.max(basePrice - initialChange, 0.01);

  return {
    symbol: normalizedSymbol,
    name: `${normalizedSymbol} Holdings`,
    assetType: normalizedSymbol === 'ALGO' ? 'crypto' : 'stock',
    blockchain: normalizedSymbol === 'ALGO' ? 'Algorand' : undefined,
    price: Math.round(basePrice * 100) / 100,
    change: Math.round(initialChange * 100) / 100,
    changePercent: Math.round((initialChange / previousClose) * 10000) / 100,
    volume: 1000000 + (hash % 90000000),
    marketCap: 5000000000 + (hash % 500000000000),
    previousClose: Math.round(previousClose * 100) / 100,
    open: Math.round((previousClose * (1 + ((hash % 100) - 50) / 2000)) * 100) / 100,
    high: Math.round((basePrice * 1.02) * 100) / 100,
    low: Math.round((basePrice * 0.98) * 100) / 100,
    lastUpdated: new Date().toISOString(),
    ceo: 'N/A',
    establishedYear: 2000 + (hash % 24),
    sector: normalizedSymbol === 'ALGO' ? 'Blockchain' : 'Technology',
    headquarters: 'Global',
    employees: 1000 + (hash % 100000),
    website: `${normalizedSymbol.toLowerCase()}.com`,
    news: [
      {
        id: `${normalizedSymbol}-news-1`,
        title: `${normalizedSymbol} market update`,
        summary: `${normalizedSymbol} pricing is being simulated with stable intervals for smoother dashboard updates.`,
        publishedAt: new Date().toISOString(),
        source: 'Market Feed',
        sentiment: 'neutral'
      }
    ]
  };
};

let lastMockUpdateAt = 0;

const maybeUpdateMockPrices = (minIntervalMs: number = 10000) => {
  const now = Date.now();
  if (now - lastMockUpdateAt < minIntervalMs) {
    return;
  }
  updateMockPrices();
  lastMockUpdateAt = now;
};

export const searchStocks = async (query: string): Promise<string[]> => {
  if (USE_REAL_TIME_API && query.trim()) {
    try {
      const data = await fetchFinnhub('search', { q: query.trim() });
      if (Array.isArray(data.result)) {
        const searchResults = data.result as unknown[];
        return searchResults
          .filter((item: unknown): item is FinnhubSearchItem => isFinnhubSearchItem(item))
          .slice(0, 12)
          .map((item) => item.symbol.toUpperCase());
      }
    } catch (error) {
      console.warn('Finnhub search failed:', error);
    }
  }

  // Fallback to mock data when no API key is configured or the request fails
  await new Promise(resolve => setTimeout(resolve, 300));

  const results = POPULAR_STOCKS.filter(symbol =>
    symbol.toLowerCase().includes(query.toLowerCase()) ||
    (MOCK_STOCKS[symbol] && MOCK_STOCKS[symbol].name.toLowerCase().includes(query.toLowerCase()))
  );

  return results.slice(0, 10);
};

export const fetchStockData = async (symbol: string): Promise<StockWithNews | null> => {
  const normalizedSymbol = symbol.toUpperCase();
  const marketSymbol = normalizedSymbol === 'GOLD' ? GOLD_MARKET_SYMBOL : normalizedSymbol;

  if (USE_REAL_TIME_API) {
    try {
      const [quote, profile, news] = await Promise.all([
        fetchFinnhub('quote', { symbol: marketSymbol }),
        normalizedSymbol === 'GOLD'
          ? Promise.resolve({} as FinnhubProfile)
          : fetchFinnhub('stock/profile2', { symbol: marketSymbol }),
        normalizedSymbol === 'GOLD' ? Promise.resolve([] as CompanyNews[]) : fetchCompanyNews(normalizedSymbol),
      ]);

      if (!quote || typeof quote.c !== 'number') {
        throw new Error('Invalid quote data');
      }

      if (normalizedSymbol === 'GOLD') {
        return makeGoldFromFinnhub(quote);
      }

      return makeStockFromFinnhub(normalizedSymbol, quote, profile, news);
    } catch (error) {
      console.warn(`Real-time stock fetch failed for ${normalizedSymbol}:`, error);
    }
  }

  // Simulate API delay and fall back to mock data
  await new Promise(resolve => setTimeout(resolve, 500));

  const stock = MOCK_STOCKS[normalizedSymbol] ?? SYNTHETIC_STOCKS[normalizedSymbol];
  if (stock) {
    return { ...stock };
  }

  SYNTHETIC_STOCKS[normalizedSymbol] = createSyntheticStock(normalizedSymbol);
  return { ...SYNTHETIC_STOCKS[normalizedSymbol] };
};

export const fetchHistoricalData = async (symbol: string, period: string = '1M'): Promise<HistoricalData[]> => {
  const normalizedSymbol = symbol.toUpperCase();
  const marketSymbol = normalizedSymbol === 'GOLD' ? GOLD_MARKET_SYMBOL : normalizedSymbol;
  const resolution = getFinnhubResolution(period);

  if (USE_REAL_TIME_API) {
    try {
      const now = Math.floor(Date.now() / 1000);
      const days = period === '1W' ? 7 : period === '1M' ? 30 : period === '3M' ? 90 : 365;
      const from = now - days * 24 * 60 * 60;

      const response = await fetchFinnhub('stock/candle', {
        symbol: marketSymbol,
        resolution,
        from: String(from),
        to: String(now),
      });

      if (response.s !== 'ok' || !Array.isArray(response.t)) {
        throw new Error('Finnhub historical data unavailable');
      }

      return response.t.map((timestamp: number, index: number) => ({
        date: new Date(timestamp * 1000).toISOString().split('T')[0],
        open: Math.round(response.o[index] * 100) / 100,
        high: Math.round(response.h[index] * 100) / 100,
        low: Math.round(response.l[index] * 100) / 100,
        close: Math.round(response.c[index] * 100) / 100,
        volume: response.v[index] || 0,
      }));
    } catch (error) {
      console.warn(`Finnhub historical fetch failed for ${normalizedSymbol}:`, error);
    }
  }

  // Fallback to mock historical data
  await new Promise(resolve => setTimeout(resolve, 800));

  const days = period === '1W' ? 7 : period === '1M' ? 30 : period === '3M' ? 90 : 365;
  const basePrice = MOCK_STOCKS[normalizedSymbol]?.price || 100;
  const data: HistoricalData[] = [];

  for (let i = days; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);

    const dailyVolatility = 0.05;
    const trend = Math.sin(i / 10) * 0.02;
    const randomFactor = (Math.random() - 0.5) * dailyVolatility;
    const priceMultiplier = 1 + trend + randomFactor;

    const open = basePrice * priceMultiplier;
    const close = open * (1 + (Math.random() - 0.5) * 0.03);
    const high = Math.max(open, close) * (1 + Math.random() * 0.02);
    const low = Math.min(open, close) * (1 - Math.random() * 0.02);

    data.push({
      date: date.toISOString().split('T')[0],
      open: Math.round(open * 100) / 100,
      high: Math.round(high * 100) / 100,
      low: Math.round(low * 100) / 100,
      close: Math.round(close * 100) / 100,
      volume: Math.floor(Math.random() * 50000000) + 10000000,
    });
  }

  return data;
};

export const fetchMultipleStocks = async (symbols: string[]): Promise<StockWithNews[]> => {
  maybeUpdateMockPrices();

  const stocks = await Promise.all(
    symbols.map(symbol => fetchStockData(symbol))
  );

  return stocks.filter(stock => stock !== null) as StockWithNews[];
};

export const fetchCompanyNews = async (symbol: string): Promise<CompanyNews[]> => {
  const normalizedSymbol = symbol.toUpperCase();

  if (USE_REAL_TIME_API) {
    try {
      const today = new Date();
      const fromDate = new Date(today);
      fromDate.setDate(today.getDate() - 7);

      const data = await fetchFinnhub('company-news', {
        symbol: normalizedSymbol,
        from: fromDate.toISOString().split('T')[0],
        to: today.toISOString().split('T')[0],
      });

      return mapFinnhubNews(normalizedSymbol, data);
    } catch (error) {
      console.warn(`Finnhub news fetch failed for ${normalizedSymbol}:`, error);
    }
  }

  await new Promise(resolve => setTimeout(resolve, 400));
  const stock = MOCK_STOCKS[normalizedSymbol];
  return stock?.news || [];
};