import React from 'react';
import { X, Building2, Calendar, User, Globe, Users, MapPin, TrendingUp, TrendingDown } from 'lucide-react';
import { StockWithNews } from '../types/stock';
import { formatInr } from '../utils/currency';

interface CompanyDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  stock: StockWithNews;
}

export function CompanyDetailsModal({ isOpen, onClose, stock }: CompanyDetailsModalProps) {
  if (!isOpen) return null;

  const formatNumber = (num: number) => {
    if (num >= 1e9) return `${(num / 1e9).toFixed(1)}B`;
    if (num >= 1e6) return `${(num / 1e6).toFixed(1)}M`;
    if (num >= 1e3) return `${(num / 1e3).toFixed(1)}K`;
    return num.toLocaleString();
  };

  const formatCurrency = (amount: number) => formatInr(amount, 2);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <Building2 className="h-6 w-6 text-blue-600" />
            <div>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                {stock.name}
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400">{stock.symbol}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="p-6">
          {/* Company Overview */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Company Information
              </h3>

              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <User className="h-5 w-5 text-gray-500" />
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">CEO</p>
                    <p className="font-medium text-gray-900 dark:text-white">{stock.ceo}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Calendar className="h-5 w-5 text-gray-500" />
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Established</p>
                    <p className="font-medium text-gray-900 dark:text-white">{stock.establishedYear}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-gray-500" />
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Headquarters</p>
                    <p className="font-medium text-gray-900 dark:text-white">{stock.headquarters}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Building2 className="h-5 w-5 text-gray-500" />
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Sector</p>
                    <p className="font-medium text-gray-900 dark:text-white">{stock.sector}</p>
                  </div>
                </div>

                {stock.blockchain && (
                  <div className="flex items-center gap-3">
                    <Globe className="h-5 w-5 text-gray-500" />
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Blockchain</p>
                      <p className="font-medium text-gray-900 dark:text-white">{stock.blockchain}</p>
                    </div>
                  </div>
                )}

                {stock.employees && (
                  <div className="flex items-center gap-3">
                    <Users className="h-5 w-5 text-gray-500" />
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Employees</p>
                      <p className="font-medium text-gray-900 dark:text-white">
                        {formatNumber(stock.employees)}
                      </p>
                    </div>
                  </div>
                )}

                {stock.website && (
                  <div className="flex items-center gap-3">
                    <Globe className="h-5 w-5 text-gray-500" />
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Website</p>
                      <a
                        href={`https://${stock.website}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
                      >
                        {stock.website}
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Financial Overview
              </h3>

              <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                <div className="text-center mb-4">
                  <p className="text-3xl font-bold text-gray-900 dark:text-white">
                    {formatCurrency(stock.price)}
                  </p>
                  <div className={`flex items-center justify-center gap-2 text-sm font-medium ${stock.change >= 0 ? 'text-green-600' : 'text-red-600'
                    }`}>
                    {stock.change >= 0 ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                    <span>{stock.change >= 0 ? '+' : ''}{formatCurrency(stock.change)}</span>
                    <span>({stock.change >= 0 ? '+' : ''}{stock.changePercent.toFixed(2)}%)</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide">Market Cap</p>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      {stock.marketCap ? formatCurrency(stock.marketCap) : 'N/A'}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide">Volume</p>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      {formatNumber(stock.volume)}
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
              </div>
            </div>
          </div>

          {/* Recent News */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Recent News & Updates
            </h3>

            <div className="space-y-4">
              {stock.news && stock.news.length > 0 ? (
                stock.news.map((newsItem) => (
                  <div key={newsItem.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                    <div className="flex items-start gap-3">
                      <div className={`w-3 h-3 rounded-full mt-1 flex-shrink-0 ${newsItem.sentiment === 'positive' ? 'bg-green-500' :
                          newsItem.sentiment === 'negative' ? 'bg-red-500' : 'bg-gray-500'
                        }`}></div>
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900 dark:text-white mb-2">
                          {newsItem.title}
                        </h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                          {newsItem.summary}
                        </p>
                        <div className="flex justify-between items-center text-xs text-gray-500 dark:text-gray-400">
                          <span>{newsItem.source}</span>
                          <span>{new Date(newsItem.publishedAt).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-gray-500 dark:text-gray-400 text-center py-8">
                  No recent news available
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}