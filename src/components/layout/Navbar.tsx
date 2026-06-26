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
  sidebarCollapsed?: boolean;
}

export function Navbar({
  darkMode,
  onToggleDarkMode,
  onSearch,
  marketStatus = 'open',
  userName = 'User',
  notifications = 0,
  sidebarCollapsed = false,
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
      className={`fixed top-0 left-0 right-0 z-30 bg-[#0A0E17]/80 backdrop-blur-xl border-b border-white/10 transition-[padding] duration-300 ${sidebarCollapsed ? 'lg:pl-[88px]' : 'lg:pl-[296px]'}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex h-20 items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Left: Search */}
        <motion.div
          className="hidden flex-1 sm:block sm:max-w-md xl:max-w-xl"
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
              className="w-full rounded-2xl border border-white/10 bg-white/5 py-3 pl-10 pr-4 text-slate-100 placeholder-slate-500 outline-none transition-all focus:border-primary-400 focus:ring-2 focus:ring-primary-500/20"
            />
          </div>
        </motion.div>

        {/* Right: Controls */}
        <div className="flex flex-1 items-center justify-end gap-2 sm:flex-none sm:gap-3">
          {/* Market Status */}
          <motion.div
            className={`hidden items-center gap-2 rounded-full border border-white/10 px-3 py-2 text-xs font-medium sm:flex ${status.bgColor}`}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <Activity className={`w-3 h-3 ${status.color}`} />
            <span className={status.color}>{status.label}</span>
          </motion.div>

          {/* Notifications */}
          <motion.button
            className="relative rounded-2xl p-3 text-slate-400 transition-colors hover:bg-white/10 hover:text-slate-200"
            aria-label="Open notifications"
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
            className="rounded-2xl p-3 text-slate-400 transition-colors hover:bg-white/10 hover:text-slate-200"
            aria-label="Toggle color theme"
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
            className="hidden rounded-2xl p-3 text-slate-400 transition-colors hover:bg-white/10 hover:text-slate-200 md:block"
            aria-label="Open settings"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Settings className="w-5 h-5" />
          </motion.button>

          {/* Profile */}
          <motion.div
            className="ml-1 flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-2.5 py-2 sm:ml-2"
            whileHover={{ scale: 1.02 }}
          >
            <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-primary-400 to-accent-cyan flex items-center justify-center">
              <User className="w-4 h-4 text-white" />
            </div>
            <div className="hidden sm:flex flex-col items-start">
              <span className="max-w-28 truncate text-sm font-medium text-slate-200">{userName}</span>
              <span className="text-xs text-slate-500">Premium</span>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.header>
  );
}
