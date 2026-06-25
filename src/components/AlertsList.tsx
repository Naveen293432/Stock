import React from 'react';
import { Bell, BellOff, Trash2 } from 'lucide-react';
import { StockAlert } from '../types/stock';
import { formatInr } from '../utils/currency';

interface AlertsListProps {
  alerts: StockAlert[];
  onToggleAlert: (id: string) => void;
  onDeleteAlert: (id: string) => void;
}

export function AlertsList({ alerts, onToggleAlert, onDeleteAlert }: AlertsListProps) {
  if (alerts.length === 0) {
    return (
      <div className="text-center py-8">
        <Bell className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <p className="text-gray-500 dark:text-gray-400">No alerts set</p>
        <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">
          Create alerts to get notified when stock prices reach your target
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {alerts.map((alert) => (
        <div
          key={alert.id}
          className={`p-4 rounded-lg border transition-all ${
            alert.isActive
              ? 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700'
              : 'bg-gray-50 dark:bg-gray-700 border-gray-300 dark:border-gray-600 opacity-75'
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {alert.isActive ? (
                <Bell className="h-5 w-5 text-blue-600" />
              ) : (
                <BellOff className="h-5 w-5 text-gray-400" />
              )}
              <div>
                <div className="font-medium text-gray-900 dark:text-white">
                  {alert.symbol}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  Alert when price goes {alert.type} {formatInr(alert.targetPrice, 2)}
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <button
                onClick={() => onToggleAlert(alert.id)}
                className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                  alert.isActive
                    ? 'bg-green-100 text-green-700 hover:bg-green-200 dark:bg-green-900 dark:text-green-300'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-600 dark:text-gray-300'
                }`}
              >
                {alert.isActive ? 'Active' : 'Paused'}
              </button>
              <button
                onClick={() => onDeleteAlert(alert.id)}
                className="p-2 text-gray-400 hover:text-red-600 dark:hover:text-red-400 
                         rounded hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}