import React from 'react';
import { AlgorandAsset } from '../types/stock';
import { TrendingUp, Eye, EyeOff } from 'lucide-react';

interface ASATrackerProps {
  assets: AlgorandAsset[];
  loading: boolean;
  onAssetClick?: (assetId: number) => void;
}

export const ASATracker: React.FC<ASATrackerProps> = ({ assets, loading, onAssetClick }) => {
  const formatBalance = (balance: number | undefined, decimals: number | undefined) => {
    if (balance === undefined || balance === null || decimals === undefined || decimals === null) {
      return '0';
    }
    try {
      const divisor = Math.pow(10, decimals);
      const formatted = (balance / divisor).toFixed(Math.min(decimals, 6));
      return isNaN(parseFloat(formatted)) ? '0' : formatted;
    } catch {
      return '0';
    }
  };
  
  const totalAssetValue = assets.reduce((sum, asset) => {
    if (!asset.balance || !asset.decimals) return sum;
    const divisor = Math.pow(10, asset.decimals);
    return sum + (asset.balance / divisor);
  }, 0);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (assets.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500 dark:text-gray-400">
        <p>No Algorand Standard Assets found in this wallet</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-blue-500" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Algorand Standard Assets (ASA)
          </h2>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-600 dark:text-gray-400">Total Assets</p>
          <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{assets.length}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            Combined Balance: {totalAssetValue.toFixed(4)}
          </p>
        </div>
      </div>

      <div className="grid gap-4">
        {assets.map((asset) => (
          <div
            key={asset.assetId}
            onClick={() => onAssetClick?.(asset.assetId)}
            className={`bg-white dark:bg-gray-800 rounded-lg p-4 shadow hover:shadow-lg transition cursor-pointer border border-gray-200 dark:border-gray-700 ${
              asset.frozen ? 'opacity-60' : ''
            }`}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {asset.name || `Asset #${asset.assetId}`}
                  </h3>
                  {asset.frozen && (
                    <span className="flex items-center gap-1 text-xs bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-200 px-2 py-1 rounded">
                      <EyeOff className="w-3 h-3" />
                      Frozen
                    </span>
                  )}
                  {!asset.frozen && (
                    <span className="flex items-center gap-1 text-xs bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-200 px-2 py-1 rounded">
                      <Eye className="w-3 h-3" />
                      Active
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-600 dark:text-gray-400">Unit Name</p>
                    <p className="font-mono text-gray-900 dark:text-white">{asset.unitName}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 dark:text-gray-400">Balance</p>
                    <p className="font-mono text-gray-900 dark:text-white">
                      {formatBalance(asset.balance, asset.decimals)} {asset.unitName}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-600 dark:text-gray-400">Total Supply</p>
                    <p className="font-mono text-gray-900 dark:text-white">
                      {formatBalance(asset.total, asset.decimals)} {asset.unitName}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-600 dark:text-gray-400">Decimals</p>
                    <p className="font-mono text-gray-900 dark:text-white">{asset.decimals}</p>
                  </div>
                </div>

                {asset.description && (
                  <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
                    <p className="text-xs text-gray-600 dark:text-gray-400">{asset.description}</p>
                  </div>
                )}

                <div className="mt-2 text-xs text-gray-500 dark:text-gray-500">
                  <p>Creator: <span className="font-mono">{asset.creator.slice(0, 10)}...</span></p>
                  {asset.manager && (
                    <p>Manager: <span className="font-mono">{asset.manager.slice(0, 10)}...</span></p>
                  )}
                </div>
              </div>

              <div className="ml-4 text-right">
                <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                  {formatBalance(asset.balance, asset.decimals)}
                </p>
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  ID: {asset.assetId}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
