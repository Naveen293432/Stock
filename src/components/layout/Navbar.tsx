import { motion } from 'framer-motion';
import {
  Search,
  Bell,
  Moon,
  Sun,
  Settings,
  User,
  TrendingUp,
  Activity,
} from 'lucide-react';
import { useState } from 'react';

interface NavbarProps {
  darkMode: boolean;
  onToggleDarkMode: () => void;
  onSearch?: (query: string) => void;
  marketStatus?: 'open' | 'closed' | 'premarket';
  userName?: string;
  notifications?: number;
}

export function Navbar({
  darkMode,
  onToggleDarkMode,
  onSearch,
  marketStatus = 'open',
  userName = 'User',
  notifications = 0,
}: NavbarProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  const marketStatusConfig = {
    open: { label: 'Market Open', color: 'text-accent-emerald', bgColor: 'bg-accent-emerald/10' },
    closed: { label: 'Market Closed', color: 'text-accent-rose', bgColor: 'bg-accent-rose/10' },
    premarket: { label: 'Pre-Market', color: 'text-accent-amber', bgColor: 'bg-accent-amber/10' },
  };

  const status = marketStatusConfig[marketStatus];

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-30 bg-slate-900/80 backdrop-blur-xl border-b border-slate-700/30"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex items-center justify-between px-6 h-16 ml-0 lg:ml-80">
        {/* Left: Search */}
        <motion.div
          className="flex-1 max-w-md"
          animate={{ width: isSearchFocused ? '100%' : 'auto' }}
        >
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                onSearch?.(e.target.value);
              }}
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setIsSearchFocused(false)}
              placeholder="Search stocks, assets..."
              className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-slate-800 border border-slate-700 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all"
            />
          </div>
        </motion.div>

        {/* Right: Controls */}
        <div className="flex items-center gap-4 ml-6">
          {/* Market Status */}
          <motion.div
            className={`flex items-center gap-2 px-3 py-1.5 rounded-full ${status.bgColor} text-xs font-medium`}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <Activity className={`w-3 h-3 ${status.color}`} />
            <span className={status.color}>{status.label}</span>
          </motion.div>

          {/* Notifications */}
          <motion.button
            className="relative p-2.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Bell className="w-5 h-5" />
            {notifications > 0 && (
              <motion.span
                className="absolute top-1 right-1 w-2 h-2 bg-primary-500 rounded-full"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            )}
          </motion.button>

          {/* Dark Mode Toggle */}
          <motion.button
            onClick={onToggleDarkMode}
            className="p-2.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div
              animate={{ rotate: darkMode ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </motion.div>
          </motion.button>

          {/* Settings */}
          <motion.button
            className="p-2.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Settings className="w-5 h-5" />
          </motion.button>

          {/* Profile */}
          <motion.div
            className="flex items-center gap-2 ml-4 pl-4 border-l border-slate-700"
            whileHover={{ scale: 1.02 }}
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-400 to-accent-cyan flex items-center justify-center">
              <User className="w-4 h-4 text-white" />
            </div>
            <div className="hidden sm:flex flex-col items-start">
              <span className="text-sm font-medium text-slate-200">{userName}</span>
              <span className="text-xs text-slate-500">Premium</span>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.header>
  );
}
