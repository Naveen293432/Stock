import { useState } from 'react';
import { TrendingUp, TrendingDown, MoreVertical, AlertCircle, Building2, Calendar, User, Globe, QrCode, X } from 'lucide-react';
import { StockWithNews } from '../types/stock';
import { CompanyDetailsModal } from './CompanyDetailsModal';
import { InvestModal } from './InvestModal';
import { formatInr } from '../utils/currency';
import { predictStockPrice } from '../utils/aiPrediction';
import QRCode from 'react-qr-code';

interface StockCardProps {
  stock: StockWithNews;
  onRemove?: (symbol: string) => void;
  onSetAlert?: (symbol: string) => void;
  showMenu?: boolean;
}

export function StockCard({ stock, onRemove, onSetAlert, showMenu = true }: StockCardProps) {
  const isPositive = stock.change >= 0;
  const [showDropdown, setShowDropdown] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [showQR, setShowQR] = useState(false);
  const [showInvest, setShowInvest] = useState(false);

  const formatNumber = (num: number) => {
    if (num >= 1e9) return `${(num / 1e9).toFixed(1)}B`;
    if (num >= 1e6) return `${(num / 1e6).toFixed(1)}M`;
    if (num >= 1e3) return `${(num / 1e3).toFixed(1)}K`;
    return num.toLocaleString();
  };

  const formatCurrency = (amount: number) => formatInr(amount, 2);

  const getLatestNews = () => {
    return stock.news?.[0] || null;
  };

  const latestNews = getLatestNews();

  const getStockWebsiteUrl = () => {
    if (stock.website) {
      return stock.website.startsWith('http') ? stock.website : `https://${stock.website}`;
    }
    return `${window.location.origin}/?symbol=${encodeURIComponent(stock.symbol)}&invest=true`;
  };

  const getStockInvestUrl = () => {
    return `${window.location.origin}/?symbol=${encodeURIComponent(stock.symbol)}&invest=true`;
  };

  const stockWebsiteUrl = getStockWebsiteUrl();
  const stockInvestUrl = getStockInvestUrl();

  return (
    <>
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl 
                     transition-all duration-300 border border-gray-200 dark:border-gray-700
                     hover:border-blue-300 dark:hover:border-blue-600 group">
        <div className="p-6">
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">{stock.symbol}</h3>
                {stock.website && (
                  <a
                    href={stockWebsiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`Open ${stock.name} website`}
                    className="text-gray-400 hover:text-blue-600 dark:hover:text-blue-300 p-1 rounded transition"
                  >
                    <Globe className="w-4 h-4" />
                  </a>
                )}
                <span className="text-xs bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 
                               px-2 py-1 rounded-full">{stock.sector}</span>
                {stock.assetType === 'crypto' && (
                  <span className="text-xs bg-amber-100 dark:bg-amber-900 text-amber-800 dark:text-amber-200 px-2 py-1 rounded-full">
                    Crypto
                  </span>
                )}
                {stock.blockchain && (
                  <span className="text-xs bg-emerald-100 dark:bg-emerald-900 text-emerald-800 dark:text-emerald-200 px-2 py-1 rounded-full">
                    {stock.blockchain}
                  </span>
                )}
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 truncate max-w-48">
                {stock.name}
              </p>
              <div className="flex items-center gap-4 mt-2 text-xs text-gray-500 dark:text-gray-400">
                <div className="flex items-center gap-1">
                  <User className="h-3 w-3" />
                  <span>{stock.ceo}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  <span>{stock.establishedYear}</span>
                </div>
              </div>
              <div className="mt-3 flex flex-col gap-2">
                <a
                  href={stockWebsiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-blue-600 dark:text-blue-300 hover:underline"
                >
                  Visit {stock.website ? stock.name : stock.symbol} Website
                </a>
                <button
                  type="button"
                  onClick={() => setShowInvest(true)}
                  className="text-xs font-semibold text-emerald-600 dark:text-emerald-300 hover:underline"
                >
                  Open Live Invest for {stock.symbol}
                </button>
              </div>
            </div>

            {showMenu && (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowQR(true)}
                  className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 
                           rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                  title="Generate QR for Real-Time Investment"
                >
                  <QrCode className="w-4 h-4" />
                </button>
                <div className="relative">
                  <button
                    onClick={() => setShowDropdown(!showDropdown)}
                    className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 
                             rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                    title="More options"
                  >
                    <MoreVertical className="w-4 h-4" />
                  </button>
                  {showDropdown && (
                    <div className="absolute right-0 top-full mt-1 w-48 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg z-10">
                      <button
                        onClick={() => {
                          setShowDetails(true);
                          setShowDropdown(false);
                        }}
                        className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50 dark:hover:bg-gray-700 
                                 flex items-center gap-2 border-b border-gray-100 dark:border-gray-700"
                      >
                        <Building2 className="h-4 w-4" />
                        Company Details
                      </button>
                      {onSetAlert && (
                        <button
                          onClick={() => {
                            onSetAlert(stock.symbol);
                            setShowDropdown(false);
                          }}
                          className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50 dark:hover:bg-gray-700 
                                 flex items-center gap-2 border-b border-gray-100 dark:border-gray-700"
                        >
                          <AlertCircle className="h-4 w-4" />
                          Set Alert
                        </button>
                      )}
                      {onRemove && (
                        <button
                          onClick={() => {
                            onRemove(stock.symbol);
                            setShowDropdown(false);
                          }}
                          className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 
                                 dark:hover:bg-red-900/20 flex items-center gap-2"
                        >
                          Remove
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Price and Change */}
          <div className="mb-4">
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              {formatCurrency(stock.price)}
            </div>
            <div className={`flex items-center gap-2 text-sm font-medium ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
              {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
              <span>{isPositive ? '+' : ''}{stock.change.toFixed(2)} ({isPositive ? '+' : ''}{stock.changePercent.toFixed(2)}%)</span>
            </div>
            {/* AI Prediction */}
            <div className="mt-2 p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
              <div className="flex items-center gap-2 text-sm">
                <span className="font-medium text-blue-800 dark:text-blue-200">AI Prediction:</span>
                <span className="font-bold text-blue-900 dark:text-blue-100">
                  {formatCurrency(predictStockPrice(stock.price, stock.changePercent))}
                </span>
                <span className="text-xs text-blue-600 dark:text-blue-300">(Next Day)</span>
              </div>
            </div>
          </div>

          {/* Latest News */}
          {latestNews && (
            <div className="mb-4 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div className="flex items-start gap-3">
                <div className="flex-1">
                  <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
                    {latestNews.title}
                  </h4>
                  <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-2">
                    {latestNews.summary}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    {new Date(latestNews.publishedAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200 dark:border-gray-700">
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide">Volume</p>
              <p className="text-sm font-medium text-gray-900 dark:text-white">
                {formatNumber(stock.volume)}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide">Prev Close</p>
              <p className="text-sm font-medium text-gray-900 dark:text-white">
                {formatCurrency(stock.previousClose)}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide">Day High</p>
              <p className="text-sm font-medium text-gray-900 dark:text-white">
                {formatCurrency(stock.high)}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide">Day Low</p>
              <p className="text-sm font-medium text-gray-900 dark:text-white">
                {formatCurrency(stock.low)}
              </p>
            </div>
          </div>

          {/* Last Updated */}
          <div className="mt-4 pt-3 border-t border-gray-200 dark:border-gray-700">
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Updated: {new Date(stock.lastUpdated).toLocaleTimeString()}
            </p>
          </div>
        </div>
      </div>

      {/* Company Details Modal */}
      <CompanyDetailsModal
        isOpen={showDetails}
        onClose={() => setShowDetails(false)}
        stock={stock}
      />

      {/* QR Modal */}
      {showQR && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg max-w-sm w-full shadow-xl">
            <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                Invest in {stock.symbol}
              </h3>
              <button
                onClick={() => setShowQR(false)}
                className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4">
              <div className="flex justify-center bg-white p-4 rounded-lg border border-gray-200 dark:border-gray-600">
                <QRCode value={stockInvestUrl} size={128} />
              </div>
              <p className="text-xs text-gray-600 dark:text-gray-400 text-center mt-2">
                Scan this QR code to open the live invest experience for {stock.symbol} in the app.
              </p>
              <div className="mt-4 grid gap-3">
                <a
                  href={stockWebsiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex justify-center items-center gap-2 px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition"
                >
                  Open Company Website
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setShowInvest(true);
                    setShowQR(false);
                  }}
                  className="w-full inline-flex justify-center items-center gap-2 px-4 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-semibold transition"
                >
                  Invest Now
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      <InvestModal
        isOpen={showInvest}
        onClose={() => setShowInvest(false)}
        stock={stock}
      />
    </>
  );
}