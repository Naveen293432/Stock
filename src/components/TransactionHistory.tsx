import React from 'react';
import { AlgorandTransaction } from '../types/stock';
import { ArrowDownRight, ArrowUpLeft, CheckCircle2, Clock, Zap } from 'lucide-react';

interface TransactionHistoryProps {
  transactions: AlgorandTransaction[];
  walletAddress: string;
  loading: boolean;
  onRefresh?: () => void;
}

export const TransactionHistory: React.FC<TransactionHistoryProps> = ({
  transactions,
  walletAddress,
  loading,
  onRefresh,
}) => {
  const isOutgoing = (tx: AlgorandTransaction) => tx.from.toLowerCase() === walletAddress.toLowerCase();

  const formatAmount = (amount?: number) => {
    if (!amount) return 'N/A';
    return (amount / 1000000).toFixed(6); // Algo has 6 decimals
  };

  const formatAddress = (address: string) => {
    return `${address.slice(0, 8)}...${address.slice(-8)}`;
  };

  const formatDate = (timestamp: number) => {
    return new Date(timestamp * 1000).toLocaleString();
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (transactions.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500 dark:text-gray-400">
        <p>No transactions found</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Zap className="w-5 h-5 text-yellow-500" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Transaction History
          </h2>
        </div>
        {onRefresh && (
          <button
            onClick={onRefresh}
            className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition"
          >
            Refresh
          </button>
        )}
      </div>

      <div className="overflow-x-auto">
        <div className="space-y-2">
          {transactions.map((tx) => (
            <div
              key={tx.id}
              className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow border border-gray-200 dark:border-gray-700 hover:shadow-md transition"
            >
              <div className="flex items-center justify-between">
                {/* Left side - Icon and details */}
                <div className="flex items-center gap-4 flex-1">
                  <div
                    className={`p-3 rounded-full ${
                      isOutgoing(tx)
                        ? 'bg-red-100 dark:bg-red-900'
                        : 'bg-green-100 dark:bg-green-900'
                    }`}
                  >
                    {isOutgoing(tx) ? (
                      <ArrowUpLeft
                        className={`w-5 h-5 ${
                          isOutgoing(tx)
                            ? 'text-red-600 dark:text-red-400'
                            : 'text-green-600 dark:text-green-400'
                        }`}
                      />
                    ) : (
                      <ArrowDownRight className="w-5 h-5 text-green-600 dark:text-green-400" />
                    )}
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-gray-900 dark:text-white">
                        {isOutgoing(tx) ? 'Sent' : 'Received'} {tx.assetId ? 'Asset' : 'ALGO'}
                      </p>
                      {tx.confirmed ? (
                        <span className="flex items-center gap-1 text-xs text-green-600 dark:text-green-400">
                          <CheckCircle2 className="w-3 h-3" />
                          Confirmed
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 text-xs text-yellow-600 dark:text-yellow-400">
                          <Clock className="w-3 h-3" />
                          Pending
                        </span>
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-4 mt-2 text-sm text-gray-600 dark:text-gray-400">
                      <div>
                        <p className="text-xs">From:</p>
                        <p className="font-mono">{formatAddress(tx.from)}</p>
                      </div>
                      {tx.to && (
                        <div>
                          <p className="text-xs">To:</p>
                          <p className="font-mono">{formatAddress(tx.to)}</p>
                        </div>
                      )}
                    </div>

                    {tx.timestamp > 0 && (
                      <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                        {formatDate(tx.timestamp)}
                      </p>
                    )}
                  </div>
                </div>

                {/* Right side - Amount and fee */}
                <div className="text-right ml-4">
                  {tx.amount !== undefined && (
                    <p
                      className={`text-lg font-bold ${
                        isOutgoing(tx)
                          ? 'text-red-600 dark:text-red-400'
                          : 'text-green-600 dark:text-green-400'
                      }`}
                    >
                      {isOutgoing(tx) ? '-' : '+'}
                      {formatAmount(tx.amount)}
                      {!tx.assetId && ' ALGO'}
                    </p>
                  )}

                  <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                    Fee: {formatAmount(tx.fee)} ALGO
                  </p>

                  <div className="mt-2 text-xs">
                    <p className="text-gray-600 dark:text-gray-400">
                      Tx: <span className="font-mono">{tx.id.slice(0, 16)}...</span>
                    </p>
                    <p className="text-gray-600 dark:text-gray-400">
                      Round: {tx.round}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4 mt-6">
        <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Transaction Types</h3>
        <div className="grid grid-cols-2 gap-4 text-sm text-gray-700 dark:text-gray-300">
          <div className="flex items-center gap-2">
            <ArrowUpLeft className="w-4 h-4 text-red-600 dark:text-red-400" />
            <span>Outgoing Transaction</span>
          </div>
          <div className="flex items-center gap-2">
            <ArrowDownRight className="w-4 h-4 text-green-600 dark:text-green-400" />
            <span>Incoming Transaction</span>
          </div>
        </div>
      </div>
    </div>
  );
};
