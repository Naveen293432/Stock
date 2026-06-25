export interface Stock {
  symbol: string;
  name: string;
  assetType?: 'stock' | 'crypto';
  blockchain?: string;
  price: number;
  change: number;
  changePercent: number;
  volume: number;
  marketCap?: number;
  previousClose: number;
  open: number;
  high: number;
  low: number;
  lastUpdated: string;
  // New company details
  ceo: string;
  establishedYear: number;
  sector: string;
  headquarters: string;
  employees?: number;
  website?: string;
}

export interface StockAlert {
  id: string;
  symbol: string;
  targetPrice: number;
  type: 'above' | 'below';
  isActive: boolean;
  createdAt: string;
}

export interface HistoricalData {
  date: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface WatchlistItem {
  symbol: string;
  addedAt: string;
}

export interface CompanyNews {
  id: string;
  title: string;
  summary: string;
  publishedAt: string;
  source: string;
  sentiment: 'positive' | 'negative' | 'neutral';
  url?: string;
}

export interface StockWithNews extends Stock {
  news: CompanyNews[];
}

// Algorand specific types
export interface AlgorandAsset {
  assetId: number;
  name: string;
  unitName: string;
  total: number;
  decimals: number;
  balance: number;
  frozen: boolean;
  creator: string;
  manager?: string;
  description?: string;
}

export interface AlgorandTransaction {
  id: string;
  type: string;
  from: string;
  to?: string;
  amount?: number;
  fee: number;
  timestamp: number;
  round: number;
  confirmed: boolean;
  assetId?: number;
}

export interface BlockchainMetrics {
  currentRound: number;
  lastBlockTimestamp: number;
  totalTransactions: number;
  tps: number;
  onlineStake: number;
  totalStake: number;
  participationRate: string;
}

// User authentication types
export interface User {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  password: string;
  role: 'user' | 'admin' | 'dbmanager';
  approved: boolean;
  createdAt: string;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
}