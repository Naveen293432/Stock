import { useState, useEffect, useCallback, useMemo } from 'react';
import { StockWithNews } from '../types/stock';
import { fetchMultipleStocks } from '../services/stockApi';

export function useStockData(symbols: string[]) {
  const [stocks, setStocks] = useState<StockWithNews[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const normalizedSymbols = useMemo(
    () => Array.from(new Set(symbols.map((s) => s.trim().toUpperCase()).filter(Boolean))),
    [symbols]
  );

  const fetchData = useCallback(async () => {
    if (normalizedSymbols.length === 0) {
      setStocks([]);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const stockData = await fetchMultipleStocks(normalizedSymbols);
      setStocks(stockData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch stock data');
    } finally {
      setLoading(false);
    }
  }, [normalizedSymbols]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Auto-refresh every 15 seconds
  useEffect(() => {
    if (normalizedSymbols.length === 0) return;

    const interval = setInterval(fetchData, 15000);
    return () => clearInterval(interval);
  }, [fetchData, normalizedSymbols.length]);

  return { stocks, loading, error, refetch: fetchData };
}