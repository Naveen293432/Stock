import { useState } from 'react';
import { X, ArrowRight } from 'lucide-react';
import { StockWithNews } from '../types/stock';
import { formatInr } from '../utils/currency';

interface InvestModalProps {
  isOpen: boolean;
  onClose: () => void;
  stock: StockWithNews;
}

export function InvestModal({ isOpen, onClose, stock }: InvestModalProps) {
  const [amount, setAmount] = useState('1000');
  const [isBuying, setIsBuying] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [showBankDetails, setShowBankDetails] = useState(false);
  const [bankDetails, setBankDetails] = useState({
    accountName: '',
    accountNumber: '',
    bankName: '',
    branch: '',
    ifsc: '',
    upiId: '',
  });

  if (!isOpen) return null;

  const handleBuy = async () => {
    if (!bankDetails.accountName.trim() || !bankDetails.accountNumber.trim() || !bankDetails.bankName.trim() || !bankDetails.ifsc.trim()) {
      setError('Please enter your bank name, account holder name, account number, and IFSC code.');
      return;
    }

    setError('');
    setIsBuying(true);
    setMessage('Processing live investment...');
    await new Promise((resolve) => setTimeout(resolve, 900));
    setIsBuying(false);
    setShowBankDetails(true);
    setMessage(`Success! ₹${parseFloat(amount).toFixed(2)} invested in ${stock.symbol}. Bank details are now available below.`);
  };

  const formatCurrency = (value: number) => formatInr(value, 2);
  const estimatedShares = parseFloat(amount) > 0 ? parseFloat((parseFloat(amount) / stock.price).toFixed(4)) : 0;
  const lastUpdated = new Date(stock.lastUpdated).toLocaleTimeString();

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-blue-600 dark:text-blue-300 font-semibold">Live Invest</p>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{stock.name} ({stock.symbol})</h2>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Live stock details and estimate shown below for your investment amount.</p>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition">
            <X className="w-5 h-5 text-gray-600 dark:text-gray-300" />
          </button>
        </div>

        <div className="p-6 grid gap-6 overflow-y-auto max-h-[calc(90vh-6rem)]">
          <div className="rounded-3xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-950 p-4">
            <h3 className="text-sm uppercase tracking-[0.18em] text-gray-500 dark:text-gray-400 font-semibold mb-3">Live Stock Data</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-4">
              <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide">Live Price</p>
              <p className="text-3xl font-semibold text-gray-900 dark:text-white">{formatCurrency(stock.price)}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">Updated: {lastUpdated}</p>
            </div>
            <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-4">
              <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide">Change</p>
              <p className={`text-2xl font-semibold ${stock.change >= 0 ? 'text-green-600' : 'text-red-500'}`}>
                {stock.change >= 0 ? '+' : ''}{stock.change.toFixed(2)} ({stock.changePercent.toFixed(2)}%)
              </p>
            </div>
            <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-4">
              <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide">Est. Shares</p>
              <p className="text-3xl font-semibold text-gray-900 dark:text-white">{estimatedShares}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">Based on your entered amount</p>
            </div>
            </div>
          </div>

          <div className="space-y-3">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Investment Amount (INR)</label>
            <input
              type="number"
              min="100"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full rounded-2xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-4 py-3 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Enter your investment amount and your bank details to complete the buy order.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Account Holder Name</label>
              <input
                type="text"
                value={bankDetails.accountName}
                onChange={(e) => setBankDetails({ ...bankDetails, accountName: e.target.value })}
                className="w-full rounded-2xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-4 py-3 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="space-y-3">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Account Number</label>
              <input
                type="text"
                value={bankDetails.accountNumber}
                onChange={(e) => setBankDetails({ ...bankDetails, accountNumber: e.target.value })}
                className="w-full rounded-2xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-4 py-3 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="space-y-3">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Bank Name</label>
              <input
                type="text"
                value={bankDetails.bankName}
                onChange={(e) => setBankDetails({ ...bankDetails, bankName: e.target.value })}
                className="w-full rounded-2xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-4 py-3 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="space-y-3">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Branch</label>
              <input
                type="text"
                value={bankDetails.branch}
                onChange={(e) => setBankDetails({ ...bankDetails, branch: e.target.value })}
                className="w-full rounded-2xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-4 py-3 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="space-y-3">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">IFSC Code</label>
              <input
                type="text"
                value={bankDetails.ifsc}
                onChange={(e) => setBankDetails({ ...bankDetails, ifsc: e.target.value })}
                className="w-full rounded-2xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-4 py-3 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="space-y-3 md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">UPI ID</label>
              <input
                type="text"
                value={bankDetails.upiId}
                onChange={(e) => setBankDetails({ ...bankDetails, upiId: e.target.value })}
                className="w-full rounded-2xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-4 py-3 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
          {error && (
            <div className="rounded-2xl bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-800 p-4 text-sm text-red-700 dark:text-red-200">
              {error}
            </div>
          )}

          <div className="space-y-3">
            <button
              onClick={handleBuy}
              disabled={isBuying || parseFloat(amount) <= 0}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 font-semibold transition disabled:cursor-not-allowed disabled:opacity-60 w-full"
            >
              {isBuying ? 'Investing...' : 'Confirm Live Invest'}
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gray-200 hover:bg-gray-300 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-900 dark:text-gray-100 px-6 py-3 font-semibold transition w-full"
            >
              Back to Dashboard
            </button>
          </div>

          {message && (
            <div className="rounded-2xl bg-green-50 dark:bg-green-900/20 border border-green-100 dark:border-green-800 p-4 text-sm text-green-700 dark:text-green-200">
              {message}
            </div>
          )}

          {showBankDetails && (
            <div className="rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 p-5 space-y-4">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">Bank Transfer Details</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Use these details to complete the investment transfer.</p>
                </div>
                <div className="text-xs text-green-600 dark:text-green-300 font-semibold">Live</div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-gray-700 dark:text-gray-200">
                <div className="space-y-1">
                  <p className="text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400">Account Name</p>
                  <p className="font-medium">{bankDetails.accountName}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400">Account Number</p>
                  <p className="font-medium">{bankDetails.accountNumber}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400">Bank</p>
                  <p className="font-medium">{bankDetails.bankName}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400">IFSC</p>
                  <p className="font-medium">{bankDetails.ifsc}</p>
                </div>
                <div className="space-y-1 sm:col-span-2">
                  <p className="text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400">Branch</p>
                  <p className="font-medium">{bankDetails.branch}</p>
                </div>
                <div className="space-y-1 sm:col-span-2">
                  <p className="text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400">UPI ID</p>
                  <p className="font-medium">{bankDetails.upiId}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  navigator.clipboard.writeText(`${bankDetails.accountNumber}`);
                }}
                className="w-full rounded-2xl bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white px-4 py-3 font-semibold hover:bg-gray-200 dark:hover:bg-gray-700 transition"
              >
                Copy Account Number
              </button>
            </div>
          )}

          <div className="bg-gray-100 dark:bg-gray-900 rounded-2xl p-4">
            <p className="text-sm text-gray-500 dark:text-gray-400">Live trade experience powered by the app simulator. To place real trades, connect your brokerage or use a supported trading partner.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
