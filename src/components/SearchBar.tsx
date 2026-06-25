import React, { useState, useRef, useEffect } from 'react';
import { Search, X } from 'lucide-react';
import { searchStocks } from '../services/stockApi';

interface SearchBarProps {
  onSelectStock: (symbol: string) => void;
  placeholder?: string;
}

export function SearchBar({ onSelectStock, placeholder = "Search stocks, gold, or crypto (e.g., AAPL, GOLD, ALGO)" }: SearchBarProps) {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    let isCancelled = false;

    const searchForStocks = async () => {
      if (query.trim().length < 2) {
        setSuggestions([]);
        setIsOpen(false);
        return;
      }

      setLoading(true);
      try {
        const results = await searchStocks(query);
        if (isCancelled) return;
        setSuggestions(results);
        setIsOpen(true);
      } catch (error) {
        if (isCancelled) return;
        console.error('Search error:', error);
        setSuggestions([]);
      } finally {
        if (!isCancelled) {
          setLoading(false);
        }
      }
    };

    const debounce = setTimeout(searchForStocks, 300);
    return () => {
      isCancelled = true;
      clearTimeout(debounce);
    };
  }, [query]);

  const handleSelectStock = (symbol: string) => {
    onSelectStock(symbol);
    setQuery('');
    setIsOpen(false);
    setSuggestions([]);
  };

  const clearSearch = () => {
    setQuery('');
    setIsOpen(false);
    setSuggestions([]);
  };

  return (
    <div ref={searchRef} className="relative w-full max-w-md">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          className="w-full pl-10 pr-10 py-3 border border-gray-300 dark:border-gray-600 rounded-lg 
                   bg-white dark:bg-gray-800 text-gray-900 dark:text-white
                   focus:ring-2 focus:ring-blue-500 focus:border-transparent
                   transition-all duration-200"
        />
        {query && (
          <button
            onClick={clearSearch}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 
                     hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-white dark:bg-gray-800 
                       border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg 
                       max-h-60 overflow-y-auto z-50">
          {loading ? (
            <div className="p-4 text-center text-gray-500">Searching...</div>
          ) : suggestions.length > 0 ? (
            suggestions.map((symbol) => (
              <button
                key={symbol}
                onClick={() => handleSelectStock(symbol)}
                className="w-full text-left px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-700 
                         transition-colors border-b border-gray-100 dark:border-gray-700 last:border-b-0"
              >
                <div className="font-medium text-gray-900 dark:text-white">{symbol}</div>
              </button>
            ))
          ) : query.trim().length >= 2 ? (
            <div className="p-4 text-center text-gray-500">No stocks found</div>
          ) : null}
        </div>
      )}
    </div>
  );
}