import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sidebar } from './components/layout/Sidebar';
import { Navbar } from './components/layout/Navbar';
import { DashboardPage } from './components/pages/DashboardPage';
import { MarketsPage } from './components/pages/MarketsPage';
import { WatchlistPage } from './components/pages/WatchlistPage';
import { PortfolioPage } from './components/pages/PortfolioPage';
import { PredictionsPage } from './components/pages/PredictionsPage';
import { NewsPage } from './components/pages/NewsPage';
import { SettingsPage } from './components/pages/SettingsPage';
import { ASATracker } from './components/ASATracker';
import { BlockchainData } from './components/BlockchainData';
import { TransactionHistory } from './components/TransactionHistory';
import { WalletConnectionModal } from './components/WalletConnectionModal';
import { AlertModal } from './components/AlertModal';
import { InvestModal } from './components/InvestModal';
import Login from './components/Login';
import { Register } from './components/Register';
import { AdminPage } from './components/AdminPage';
import { DBManagerPage } from './components/DBManagerPage';

import { useLocalStorage } from './hooks/useLocalStorage';
import { useStockData } from './hooks/useStockData';
import { useWalletConnection } from './hooks/useWalletConnection';
import { useAuth } from './hooks/useAuth';
import { StockAlert, WatchlistItem } from './types/stock';
import { POPULAR_STOCKS } from './services/stockApi';
import { formatInr } from './utils/currency';

const DEFAULT_WATCHLIST: WatchlistItem[] = POPULAR_STOCKS.map((symbol) => ({
  symbol,
  addedAt: new Date(0).toISOString(),
}));

function App() {
  const [darkMode, setDarkMode] = useLocalStorage('darkMode', true);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [watchlist, setWatchlist] = useLocalStorage<WatchlistItem[]>('watchlist', DEFAULT_WATCHLIST);
  const [alerts, setAlerts] = useLocalStorage<StockAlert[]>('alerts', []);
  const [activeTab, setActiveTab] = useState<
    'dashboard' | 'markets' | 'watchlist' | 'portfolio' | 'predictions' | 'news' | 'settings' | 'chart' | 'alerts' | 'wallet' | 'blockchain' | 'asa' | 'transactions'
  >('dashboard');
  const [, setSelectedStock] = useState('');
  const [alertModal, setAlertModal] = useState<{ isOpen: boolean; symbol: string; currentPrice: number }>({
    isOpen: false,
    symbol: '',
    currentPrice: 0,
  });
  const [walletModalOpen, setWalletModalOpen] = useState(false);
  const [investModalState, setInvestModalState] = useState<{ symbol: string; isOpen: boolean }>({
    symbol: '',
    isOpen: false,
  });

  // Algorand wallet connection
  const walletConnection = useWalletConnection();

  // Authentication
  const { authState, login, logout, register, approveUser, getPendingUsers, users } = useAuth();
  const [authView, setAuthView] = useState<'login' | 'register'>('login');

  const symbols = useMemo(() => watchlist.map(item => item.symbol), [watchlist]);
  const { stocks, loading } = useStockData(symbols);
  const stocksBySymbol = useMemo(
    () => new Map(stocks.map((stock) => [stock.symbol, stock])),
    [stocks]
  );

  useEffect(() => {
    const hasGold = watchlist.some((item) => item.symbol === 'GOLD');
    if (!hasGold && watchlist.length < 50) {
      setWatchlist([
        ...watchlist,
        {
          symbol: 'GOLD',
          addedAt: new Date().toISOString(),
        },
      ]);
    }
  }, [setWatchlist, watchlist]);

  const investStock = investModalState.symbol ? stocksBySymbol.get(investModalState.symbol) : undefined;

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Check alerts
  useEffect(() => {
    alerts.forEach(alert => {
      if (!alert.isActive) return;

      const stock = stocksBySymbol.get(alert.symbol);
      if (!stock) return;

      const shouldTrigger = alert.type === 'above'
        ? stock.price >= alert.targetPrice
        : stock.price <= alert.targetPrice;

      if (shouldTrigger) {
        console.log(`Alert: ${alert.symbol} is ${alert.type} ${formatInr(alert.targetPrice, 2)}`);
      }
    });
  }, [alerts, stocksBySymbol]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const symbol = params.get('symbol');
    const invest = params.get('invest');

    if (invest === 'true' && symbol) {
      setInvestModalState({ symbol: symbol.toUpperCase(), isOpen: true });
      params.delete('symbol');
      params.delete('invest');
      const newSearch = params.toString();
      window.history.replaceState({}, '', `${window.location.pathname}${newSearch ? `?${newSearch}` : ''}`);
    }
  }, []);

  const addToWatchlist = (symbol: string) => {
    const exists = watchlist.some(item => item.symbol === symbol.toUpperCase());
    if (!exists && watchlist.length < 50) {
      setWatchlist([...watchlist, {
        symbol: symbol.toUpperCase(),
        addedAt: new Date().toISOString()
      }]);
    }
  };

  const removeFromWatchlist = (symbol: string) => {
    setWatchlist(watchlist.filter(item => item.symbol !== symbol));
  };

  const createAlert = (alertData: Omit<StockAlert, 'id' | 'createdAt'>) => {
    const newAlert: StockAlert = {
      ...alertData,
      id: `alert-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      createdAt: new Date().toISOString(),
    };
    setAlerts([...alerts, newAlert]);
  };

  const toggleAlert = (id: string) => {
    setAlerts(alerts.map(alert =>
      alert.id === id ? { ...alert, isActive: !alert.isActive } : alert
    ));
  };

  const deleteAlert = (id: string) => {
    setAlerts(alerts.filter(alert => alert.id !== id));
  };

  const openAlertModal = (symbol: string) => {
    const stock = stocks.find(s => s.symbol === symbol);
    if (stock) {
      setAlertModal({
        isOpen: true,
        symbol,
        currentPrice: stock.price,
      });
    }
  };

  // Authentication checks
  if (!authState.isAuthenticated) {
    if (authView === 'login') {
      return <Login onLogin={login} onSwitchToRegister={() => setAuthView('register')} />;
    } else {
      return <Register onRegister={register} onSwitchToLogin={() => setAuthView('login')} />;
    }
  }

  if (authState.user?.role === 'admin') {
    return <AdminPage pendingUsers={getPendingUsers()} onApproveUser={approveUser} onLogout={logout} />;
  }

  if (authState.user?.role === 'dbmanager') {
    return <DBManagerPage users={users} stocks={stocks} onLogout={logout} />;
  }

  return (
    <div className="app-grid min-h-screen bg-[#0A0E17] text-slate-100">
      {/* Sidebar */}
      <Sidebar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onLogout={logout}
        onCollapsedChange={setSidebarCollapsed}
      />

      {/* Main Content */}
      <div className={`min-h-screen flex flex-col transition-[margin] duration-300 ${sidebarCollapsed ? 'lg:ml-[88px]' : 'lg:ml-[296px]'}`}>
        {/* Navbar */}
        <Navbar
          darkMode={darkMode}
          onToggleDarkMode={() => setDarkMode(!darkMode)}
          onSearch={() => {}}
          marketStatus="open"
          userName={authState.user?.fullName || authState.user?.email || 'User'}
          notifications={alerts.filter(a => a.isActive).length}
          sidebarCollapsed={sidebarCollapsed}
        />

        {/* Page Content */}
        <main className="flex-1 pt-24 pb-8 px-4 sm:px-6 lg:px-8">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="mx-auto max-w-[1800px]"
          >
            {/* Dashboard */}
            {activeTab === 'dashboard' && (
              <DashboardPage
                stocks={stocks}
                loading={loading}
                onStockSelect={setSelectedStock}
                onRemoveFromWatchlist={removeFromWatchlist}
                onAddToWatchlist={addToWatchlist}
              />
            )}

            {/* Markets */}
            {activeTab === 'markets' && (
              <MarketsPage
                stocks={stocks}
                loading={loading}
                onAddToWatchlist={addToWatchlist}
              />
            )}

            {/* Watchlist */}
            {activeTab === 'watchlist' && (
              <WatchlistPage
                stocks={stocks}
                loading={loading}
                onRemove={removeFromWatchlist}
              />
            )}

            {/* Portfolio */}
            {activeTab === 'portfolio' && <PortfolioPage />}

            {/* Predictions */}
            {activeTab === 'predictions' && <PredictionsPage />}

            {/* News */}
            {activeTab === 'news' && <NewsPage />}

            {/* Settings */}
            {activeTab === 'settings' && (
              <SettingsPage
                darkMode={darkMode}
                onToggleDarkMode={() => setDarkMode(!darkMode)}
                onLogout={logout}
              />
            )}

            {/* Legacy Tabs */}
            {activeTab === 'blockchain' && <BlockchainData />}
            {activeTab === 'asa' && <ASATracker />}
            {activeTab === 'transactions' && <TransactionHistory />}
          </motion.div>
        </main>
      </div>

      {/* Modals */}
      <AnimatePresence>
        {walletModalOpen && (
          <WalletConnectionModal
            isOpen={walletModalOpen}
            onClose={() => setWalletModalOpen(false)}
            walletConnection={walletConnection}
          />
        )}

        {alertModal.isOpen && (
          <AlertModal
            isOpen={alertModal.isOpen}
            onClose={() => setAlertModal({ ...alertModal, isOpen: false })}
            symbol={alertModal.symbol}
            currentPrice={alertModal.currentPrice}
            onCreateAlert={createAlert}
          />
        )}

        {investModalState.isOpen && investStock && (
          <InvestModal
            isOpen={investModalState.isOpen}
            stock={investStock}
            onClose={() => setInvestModalState({ ...investModalState, isOpen: false })}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
