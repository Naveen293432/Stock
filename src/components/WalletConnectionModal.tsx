import React, { useState } from 'react';
import { X, Wallet, Copy, LogOut } from 'lucide-react';
import { WalletConnectionState } from '../hooks/useWalletConnection';
import QRCode from 'react-qr-code';

interface WalletConnectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConnect: (address: string) => void;
  onConnectPera: () => void;
  connectionState: WalletConnectionState;
  onDisconnect: () => void;
}

export const WalletConnectionModal: React.FC<WalletConnectionModalProps> = ({
  isOpen,
  onClose,
  onConnect,
  onConnectPera,
  connectionState,
  onDisconnect,
}) => {
  const [input, setInput] = useState('');
  const [copied, setCopied] = useState(false);
  const demoAddress = 'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAY5HVY';

  if (!isOpen) return null;

  const handleConnect = () => {
    if (input.trim()) {
      onConnect(input.trim());
      setInput('');
    }
  };

  const copyToClipboard = () => {
    if (connectionState.address) {
      navigator.clipboard.writeText(connectionState.address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const formatBalance = (balance: number) => {
    return (balance / 1000000).toFixed(6);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-lg max-w-md w-full shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-2">
            <Wallet className="w-5 h-5 text-blue-500" />
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              {connectionState.isConnected ? 'Wallet Connected' : 'Connect Wallet'}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {connectionState.isConnected && connectionState.address ? (
            // Connected State
            <div className="space-y-4">
              <div className="bg-green-50 dark:bg-green-900 border border-green-200 dark:border-green-700 rounded-lg p-4">
                <p className="text-sm text-green-800 dark:text-green-200 font-semibold mb-2">
                  ✓ Connected to Algorand Network
                </p>
              </div>

              {/* Address */}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                  Wallet Address
                </label>
                <div className="flex items-center gap-2">
                  <code className="flex-1 bg-gray-100 dark:bg-gray-700 p-3 rounded font-mono text-sm text-gray-900 dark:text-white break-all">
                    {connectionState.address}
                  </code>
                  <button
                    onClick={copyToClipboard}
                    className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition"
                    title={copied ? 'Copied!' : 'Copy address'}
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
                {copied && (
                  <p className="text-xs text-green-600 dark:text-green-400">Copied to clipboard!</p>
                )}
              </div>

              {/* QR Code for Address */}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                  QR Code for Receiving Funds
                </label>
                <div className="flex justify-center bg-white p-4 rounded-lg border border-gray-200 dark:border-gray-600">
                  <QRCode value={connectionState.address || ''} size={128} />
                </div>
                <p className="text-xs text-gray-600 dark:text-gray-400 text-center">
                  Scan this QR code to send ALGO or assets to your wallet for investments
                </p>
              </div>

              {/* Balance Info */}
              {connectionState.wallet && (
                <div className="space-y-3">
                  <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">ALGO Balance</p>
                    <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                      {formatBalance(connectionState.wallet.balance)} ALGO
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-gray-50 dark:bg-gray-700 p-3 rounded-lg">
                      <p className="text-xs text-gray-600 dark:text-gray-400">Min Balance</p>
                      <p className="font-semibold text-gray-900 dark:text-white">
                        {formatBalance(connectionState.wallet.minimumBalance)}
                      </p>
                    </div>
                    <div className="bg-gray-50 dark:bg-gray-700 p-3 rounded-lg">
                      <p className="text-xs text-gray-600 dark:text-gray-400">Assets Opted In</p>
                      <p className="font-semibold text-gray-900 dark:text-white">
                        {connectionState.wallet.assetsOptedIn.length}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Disconnect Button */}
              <button
                onClick={onDisconnect}
                className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition font-semibold mt-6"
              >
                <LogOut className="w-4 h-4" />
                Disconnect Wallet
              </button>
            </div>
          ) : (
            // Disconnected State
            <div className="space-y-4">
              {connectionState.error && (
                <div className="bg-red-50 dark:bg-red-900 border border-red-200 dark:border-red-700 rounded-lg p-3">
                  <p className="text-sm text-red-800 dark:text-red-200">{connectionState.error}</p>
                </div>
              )}

              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                  Algorand Wallet Address
                </label>
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleConnect()}
                  placeholder="AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAY5HV..."
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm"
                />
              </div>

              <div className="bg-blue-50 dark:bg-blue-900 rounded-lg p-3">
                <p className="text-xs text-blue-800 dark:text-blue-200">
                  👉 Enter your Algorand wallet address to view your ALGO balance, assets, and transactions.
                </p>
              </div>

              <button
                onClick={onConnectPera}
                disabled={connectionState.loading}
                className={`w-full px-4 py-2 rounded-lg transition font-semibold flex items-center justify-center gap-2 ${
                  connectionState.loading
                    ? 'bg-gray-300 dark:bg-gray-700 text-gray-500 cursor-not-allowed'
                    : 'bg-emerald-500 hover:bg-emerald-600 text-white'
                }`}
              >
                <Wallet className="w-4 h-4" />
                Connect with Pera Wallet
              </button>

              <div className="text-center text-xs text-gray-500 dark:text-gray-400">or</div>

              <button
                onClick={() => onConnect(demoAddress)}
                disabled={connectionState.loading}
                className={`w-full px-4 py-2 rounded-lg transition font-semibold ${
                  connectionState.loading
                    ? 'bg-gray-300 dark:bg-gray-700 text-gray-500 cursor-not-allowed'
                    : 'bg-indigo-500 hover:bg-indigo-600 text-white'
                }`}
              >
                Use Demo Address
              </button>

              <button
                onClick={handleConnect}
                disabled={connectionState.loading || !input.trim()}
                className={`w-full px-4 py-2 rounded-lg transition font-semibold flex items-center justify-center gap-2 ${
                  connectionState.loading || !input.trim()
                    ? 'bg-gray-300 dark:bg-gray-700 text-gray-500 cursor-not-allowed'
                    : 'bg-blue-500 hover:bg-blue-600 text-white'
                }`}
              >
                {connectionState.loading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    Connecting...
                  </>
                ) : (
                  <>
                    <Wallet className="w-4 h-4" />
                    Connect Wallet
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
