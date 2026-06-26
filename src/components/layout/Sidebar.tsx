import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  TrendingUp,
  Heart,
  Briefcase,
  Brain,
  Newspaper,
  Settings,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Home,
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  onLogout: () => void;
  onCollapsedChange?: (collapsed: boolean) => void;
}

interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  badge?: number;
}

export function Sidebar({ activeTab, onTabChange, onLogout, onCollapsedChange }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  useEffect(() => {
    onCollapsedChange?.(isCollapsed);
  }, [isCollapsed, onCollapsedChange]);

  const navItems: NavItem[] = [
    { id: 'dashboard', label: 'Dashboard', icon: <Home className="w-5 h-5" /> },
    { id: 'markets', label: 'Markets', icon: <TrendingUp className="w-5 h-5" /> },
    { id: 'watchlist', label: 'Watchlist', icon: <Heart className="w-5 h-5" /> },
    { id: 'portfolio', label: 'Portfolio', icon: <Briefcase className="w-5 h-5" /> },
    { id: 'predictions', label: 'Predictions', icon: <Brain className="w-5 h-5" /> },
    { id: 'news', label: 'News', icon: <Newspaper className="w-5 h-5" /> },
  ];

  return (
    <motion.aside
      animate={{ width: isCollapsed ? 88 : 296 }}
      className="hidden lg:flex h-screen bg-[#0A0E17]/82 backdrop-blur-xl border-r border-white/10 flex-col fixed left-0 top-0 z-40 overflow-hidden shadow-2xl"
    >
      {/* Logo Section */}
      <div className="h-20 border-b border-white/10 flex items-center justify-between px-4 flex-shrink-0">
        <motion.div
          animate={{ opacity: isCollapsed ? 0 : 1 }}
          className="flex items-center gap-2"
        >
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-primary-400 via-accent-cyan to-accent-emerald flex items-center justify-center shadow-glow">
            <LayoutDashboard className="w-6 h-6 text-white" />
          </div>
          <div>
            <span className="text-xl font-bold text-white">StockAI</span>
            <p className="text-[11px] uppercase tracking-[0.22em] text-slate-500">Intelligence</p>
          </div>
        </motion.div>
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-2 rounded-xl hover:bg-white/10 text-slate-400 hover:text-slate-200 transition-colors"
          aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {isCollapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-6 px-3 space-y-2">
        {navItems.map((item) => (
          <motion.button
            key={item.id}
            onClick={() => onTabChange(item.id)}
            title={isCollapsed ? item.label : undefined}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-200 group relative overflow-hidden ${
              activeTab === item.id
                ? 'bg-primary-500/15 text-primary-200 border border-primary-400/30 shadow-glow-primary'
                : 'text-slate-400 hover:text-slate-200 hover:bg-white/10'
            }`}
            whileHover={{ x: 4 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="flex-shrink-0">{item.icon}</span>
            <AnimatePresence>
              {!isCollapsed && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex-1 text-left text-sm font-medium"
                >
                  {item.label}
                </motion.span>
              )}
            </AnimatePresence>
            {item.badge && !isCollapsed && (
              <span className="ml-auto text-xs font-bold bg-primary-500 text-white rounded-full px-2 py-0.5">
                {item.badge}
              </span>
            )}
            {activeTab === item.id && (
              <motion.div
                layoutId="activeIndicator"
                className="absolute inset-0 bg-gradient-to-r from-primary-500/12 to-accent-cyan/5 -z-10"
                initial={false}
              />
            )}
          </motion.button>
        ))}
      </nav>

      {/* Footer */}
      <div className="border-t border-white/10 p-4 space-y-2">
        <motion.button
          onClick={() => onTabChange('settings')}
          title={isCollapsed ? 'Settings' : undefined}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-200 ${
            activeTab === 'settings'
              ? 'bg-slate-700 text-slate-200'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
          }`}
          whileHover={{ x: 4 }}
          whileTap={{ scale: 0.98 }}
        >
          <Settings className="w-5 h-5 flex-shrink-0" />
          {!isCollapsed && <span className="text-sm font-medium">Settings</span>}
        </motion.button>
        <motion.button
          onClick={onLogout}
          title={isCollapsed ? 'Logout' : undefined}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-all duration-200"
          whileHover={{ x: 4 }}
          whileTap={{ scale: 0.98 }}
        >
          <LogOut className="w-5 h-5 flex-shrink-0" />
          {!isCollapsed && <span className="text-sm font-medium">Logout</span>}
        </motion.button>
      </div>
    </motion.aside>
  );
}
