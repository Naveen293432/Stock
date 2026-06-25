import { useState, useCallback, useEffect } from 'react';
import { algorandService, AlgorandWallet } from '../services/algorandApi';

type PeraWalletLike = {
  connect: () => Promise<string[]>;
  reconnectSession: () => Promise<string[]>;
  disconnect: () => Promise<void>;
};

let peraWalletInstance: PeraWalletLike | null = null;

const getPeraWallet = async (): Promise<PeraWalletLike> => {
  if (peraWalletInstance) {
    return peraWalletInstance;
  }

  const peraModule = await import('@perawallet/connect');
  const wallet = new peraModule.PeraWalletConnect() as PeraWalletLike;
  peraWalletInstance = wallet;
  return wallet;
};

export interface WalletConnectionState {
  isConnected: boolean;
  address: string | null;
  wallet: AlgorandWallet | null;
  loading: boolean;
  error: string | null;
}

export const useWalletConnection = () => {
  const [state, setState] = useState<WalletConnectionState>({
    isConnected: false,
    address: null,
    wallet: null,
    loading: false,
    error: null,
  });

  // Check for stored wallet address
  useEffect(() => {
    const reconnect = async () => {
      try {
        const peraWallet = await getPeraWallet();
        const accounts = await peraWallet.reconnectSession();
        if (accounts.length > 0) {
          await connectWallet(accounts[0]);
          return;
        }

        const storedAddress = localStorage.getItem('algorand_wallet_address');
        if (storedAddress && algorandService.isValidAddress(storedAddress)) {
          await connectWallet(storedAddress);
        }
      } catch {
        // Ignore reconnect failures and allow manual connect.
      }
    };

    reconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const connectWallet = useCallback(async (address: string) => {
    setState(prev => ({ ...prev, loading: true, error: null }));

    try {
      if (!algorandService.isValidAddress(address)) {
        throw new Error('Invalid Algorand address');
      }

      const walletInfo = await algorandService.getWalletInfo(address);
      
      setState(prev => ({
        ...prev,
        isConnected: true,
        address,
        wallet: walletInfo,
        loading: false,
      }));

      localStorage.setItem('algorand_wallet_address', address);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to connect wallet';
      setState(prev => ({
        ...prev,
        isConnected: false,
        loading: false,
        error: errorMessage,
      }));
    }
  }, []);

  const connectPeraWallet = useCallback(async () => {
    setState(prev => ({ ...prev, loading: true, error: null }));

    try {
      const peraWallet = await getPeraWallet();
      const accounts = await peraWallet.connect();
      if (!accounts.length) {
        throw new Error('No account returned by Pera Wallet');
      }
      await connectWallet(accounts[0]);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to connect with Pera Wallet';
      setState(prev => ({
        ...prev,
        isConnected: false,
        loading: false,
        error: errorMessage,
      }));
    }
  }, [connectWallet]);

  const disconnectWallet = useCallback(() => {
    if (peraWalletInstance) {
      peraWalletInstance.disconnect();
    }
    setState({
      isConnected: false,
      address: null,
      wallet: null,
      loading: false,
      error: null,
    });
    localStorage.removeItem('algorand_wallet_address');
  }, []);

  const refreshWallet = useCallback(async () => {
    if (!state.address) return;

    setState(prev => ({ ...prev, loading: true }));

    try {
      const walletInfo = await algorandService.getWalletInfo(state.address);
      setState(prev => ({
        ...prev,
        wallet: walletInfo,
        loading: false,
      }));
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to refresh wallet';
      setState(prev => ({
        ...prev,
        loading: false,
        error: errorMessage,
      }));
    }
  }, [state.address]);

  return {
    ...state,
    connectWallet,
    connectPeraWallet,
    disconnectWallet,
    refreshWallet,
  };
};
