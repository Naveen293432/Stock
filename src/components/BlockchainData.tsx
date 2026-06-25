import React, { useEffect, useState } from 'react';
import { BarChart3, RefreshCw, Activity } from 'lucide-react';
import { algorandService, BlockchainMetrics } from '../services/algorandApi';

interface BlockchainDataProps {
  darkMode?: boolean;
}

export const BlockchainData: React.FC<BlockchainDataProps> = ({ darkMode = false }) => {
  const [metrics, setMetrics] = useState<BlockchainMetrics | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());

  const fetchMetrics = async () => {
    setLoading(true);
    setError(null);

    try {
      const data = await algorandService.getBlockchainMetrics();
      setMetrics(data);
      setLastUpdated(new Date());
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch metrics');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMetrics();

    // Refresh every 5 seconds
    const interval = setInterval(fetchMetrics, 5000);

    return () => clearInterval(interval);
  }, []);

  if (loading && !metrics) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={`p-6 rounded-lg border ${
        darkMode 
          ? 'bg-red-900 border-red-700 text-red-200' 
          : 'bg-red-100 border-red-300 text-red-800'
      }`}>
        <p className="font-semibold">Error loading blockchain data</p>
        <p className="text-sm mt-1">{error}</p>
        <button
          onClick={fetchMetrics}
          className={`mt-3 px-3 py-1 text-sm rounded ${
            darkMode
              ? 'bg-red-800 hover:bg-red-700'
              : 'bg-red-200 hover:bg-red-300'
          }`}
        >
          Retry
        </button>
      </div>
    );
  }

  if (!metrics) return null;

  const formatNumber = (num: number | undefined) => {
    if (num === undefined || num === null || isNaN(num)) {
      return '0';
    }
    return new Intl.NumberFormat().format(Math.floor(num));
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString();
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Activity className="w-5 h-5 text-emerald-500" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Algorand Blockchain Metrics
          </h2>
        </div>
        <button
          onClick={fetchMetrics}
          disabled={loading}
          className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition"
          title="Refresh metrics"
        >
          <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Current Round */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 dark:text-gray-400 text-sm font-medium">
                Current Round
              </p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
                {metrics.currentRound ? formatNumber(metrics.currentRound) : '0'}
              </p>
            </div>
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
        </div>

        {/* Total Transactions in Latest Block */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 dark:text-gray-400 text-sm font-medium">
                Transactions (Latest Block)
              </p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
                {metrics.totalTransactions ? formatNumber(metrics.totalTransactions) : '0'}
              </p>
            </div>
            <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
              <Activity className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
          </div>
        </div>

        {/* TPS */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 dark:text-gray-400 text-sm font-medium">
                Transactions Per Second
              </p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
                {metrics.tps.toFixed(0)}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">TPS</p>
            </div>
            <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900 rounded-lg flex items-center justify-center">
              <Activity className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
            </div>
          </div>
        </div>

        {/* Last Block Timestamp */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow border border-gray-200 dark:border-gray-700">
          <div>
            <p className="text-gray-600 dark:text-gray-400 text-sm font-medium">
              Last Block Time
            </p>
            <p className="text-lg font-semibold text-gray-900 dark:text-white mt-2">
              {new Date(metrics.lastBlockTimestamp * 1000).toLocaleString()}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
              Block time: ~4.5 seconds
            </p>
          </div>
        </div>

        {/* Network Status */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow border border-gray-200 dark:border-gray-700">
          <div>
            <p className="text-gray-600 dark:text-gray-400 text-sm font-medium">
              Network Status
            </p>
            <div className="flex items-center gap-2 mt-3">
              <span className="inline-flex items-center justify-center w-3 h-3 bg-green-500 rounded-full animate-pulse"></span>
              <span className="text-lg font-semibold text-green-600 dark:text-green-400">
                Operational
              </span>
            </div>
          </div>
        </div>

        {/* Last Updated */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow border border-gray-200 dark:border-gray-700">
          <div>
            <p className="text-gray-600 dark:text-gray-400 text-sm font-medium">
              Last Updated
            </p>
            <p className="text-lg font-semibold text-gray-900 dark:text-white mt-2">
              {formatTime(lastUpdated)}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
              Updates every 5 seconds
            </p>
          </div>
        </div>
      </div>

      {/* Information Section */}
      <div className="bg-blue-50 dark:bg-blue-900 border border-blue-200 dark:border-blue-700 rounded-lg p-4 mt-6">
        <h3 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">About Algorand</h3>
        <ul className="text-sm text-blue-800 dark:text-blue-200 space-y-1">
          <li>• <strong>Consensus:</strong> Pure Proof of Stake (PPoS)</li>
          <li>• <strong>Block Time:</strong> ~4.5 seconds</li>
          <li>• <strong>Throughput:</strong> Up to 1,000+ TPS</li>
          <li>• <strong>Finality:</strong> Immediate (one block)</li>
          <li>• <strong>Network:</strong> Permissionless and decentralized</li>
        </ul>
      </div>
    </div>
  );
};
