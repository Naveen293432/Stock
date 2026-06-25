import { motion } from 'framer-motion';
import { Settings, Bell, Eye, Lock, LogOut } from 'lucide-react';
import { useState } from 'react';

interface SettingsPageProps {
  darkMode?: boolean;
  onToggleDarkMode?: () => void;
  onLogout?: () => void;
}

export function SettingsPage({ darkMode = true, onToggleDarkMode, onLogout }: SettingsPageProps) {
  const [preferences, setPreferences] = useState({
    emailNotifications: true,
    pushNotifications: false,
    priceAlerts: true,
    newsDigest: true,
    autoRefresh: true,
    showAdvancedCharts: true,
  });

  const togglePreference = (key: string) => {
    setPreferences((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <motion.div
            className="p-3 rounded-lg bg-primary-500/20"
            whileHover={{ scale: 1.1 }}
          >
            <Settings className="w-6 h-6 text-primary-400" />
          </motion.div>
          <div>
            <h1 className="text-3xl font-bold text-white">Settings</h1>
            <p className="text-slate-400">Manage your preferences and account</p>
          </div>
        </div>
      </motion.div>

      {/* Sections */}
      <div className="space-y-6">
        {/* Display Settings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card-glass p-6"
        >
          <div className="flex items-center gap-3 mb-4">
            <Eye className="w-5 h-5 text-primary-400" />
            <h3 className="text-lg font-bold text-white">Display</h3>
          </div>

          <SettingToggle
            label="Dark Mode"
            value={darkMode}
            onChange={onToggleDarkMode}
          />
          <SettingToggle
            label="Show Advanced Charts"
            value={preferences.showAdvancedCharts}
            onChange={() => togglePreference('showAdvancedCharts')}
          />
          <SettingToggle
            label="Auto-Refresh Data"
            value={preferences.autoRefresh}
            onChange={() => togglePreference('autoRefresh')}
          />
        </motion.div>

        {/* Notifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="card-glass p-6"
        >
          <div className="flex items-center gap-3 mb-4">
            <Bell className="w-5 h-5 text-primary-400" />
            <h3 className="text-lg font-bold text-white">Notifications</h3>
          </div>

          <SettingToggle
            label="Email Notifications"
            value={preferences.emailNotifications}
            onChange={() => togglePreference('emailNotifications')}
          />
          <SettingToggle
            label="Push Notifications"
            value={preferences.pushNotifications}
            onChange={() => togglePreference('pushNotifications')}
          />
          <SettingToggle
            label="Price Alerts"
            value={preferences.priceAlerts}
            onChange={() => togglePreference('priceAlerts')}
          />
          <SettingToggle
            label="Daily News Digest"
            value={preferences.newsDigest}
            onChange={() => togglePreference('newsDigest')}
          />
        </motion.div>

        {/* Privacy & Security */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="card-glass p-6"
        >
          <div className="flex items-center gap-3 mb-4">
            <Lock className="w-5 h-5 text-primary-400" />
            <h3 className="text-lg font-bold text-white">Privacy & Security</h3>
          </div>

          <div className="space-y-3">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full p-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-sm font-medium transition-colors"
            >
              Change Password
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full p-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-sm font-medium transition-colors"
            >
              Two-Factor Authentication
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full p-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-sm font-medium transition-colors"
            >
              Active Sessions
            </motion.button>
          </div>
        </motion.div>

        {/* Account */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="card-glass p-6"
        >
          <div className="flex items-center gap-3 mb-4">
            <LogOut className="w-5 h-5 text-red-400" />
            <h3 className="text-lg font-bold text-white">Account</h3>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onLogout}
            className="w-full p-3 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-400 font-medium transition-colors border border-red-500/30"
          >
            Logout
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full mt-2 p-3 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-500 font-medium transition-colors border border-red-500/20"
          >
            Delete Account
          </motion.button>
        </motion.div>
      </div>

      {/* About */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-center text-sm text-slate-500"
      >
        <p>StockAI v1.0.0</p>
        <p>Premium AI-Powered Stock Intelligence Platform</p>
      </motion.div>
    </motion.div>
  );
}

function SettingToggle({ label, value, onChange }: { label: string; value: boolean; onChange: () => void }) {
  return (
    <motion.div
      className="flex items-center justify-between py-3 border-b border-slate-700/20 last:border-b-0"
      whileHover={{ backgroundColor: 'rgba(71, 85, 105, 0.05)' }}
    >
      <span className="text-sm text-slate-300">{label}</span>
      <motion.button
        onClick={onChange}
        animate={{ backgroundColor: value ? '#0ea5e9' : '#475569' }}
        className="relative w-12 h-6 rounded-full transition-colors"
      >
        <motion.div
          animate={{ x: value ? 24 : 2 }}
          className="absolute top-1 left-0 w-4 h-4 bg-white rounded-full"
        />
      </motion.button>
    </motion.div>
  );
}
