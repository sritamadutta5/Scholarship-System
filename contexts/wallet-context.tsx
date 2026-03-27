"use client";

import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from "react";
import {
  isConnected,
  isAllowed,
  getAddress,
  requestAccess,
  getNetworkDetails,
} from "@stellar/freighter-api";

interface WalletState {
  isConnected: boolean;
  publicKey: string | null;
  isLoading: boolean;
  error: string | null;
  network: string | null;
  balance: string | null;
}

interface WalletContextType extends WalletState {
  connect: () => Promise<void>;
  disconnect: () => void;
}

const defaultWalletState: WalletContextType = {
  isConnected: false,
  publicKey: null,
  isLoading: false,
  error: null,
  network: null,
  balance: null,
  connect: async () => {},
  disconnect: () => {},
};

const WalletContext = createContext<WalletContextType>(defaultWalletState);

export function WalletProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<WalletState>({
    isConnected: false,
    publicKey: null,
    isLoading: false,
    error: null,
    network: null,
    balance: null,
  });

  const fetchBalance = useCallback(async (address: string, networkUrl: string) => {
    try {
      const response = await fetch(`${networkUrl}/accounts/${address}`);
      if (response.ok) {
        const data = await response.json();
        const xlmBalance = data.balances?.find((b: { asset_type: string }) => b.asset_type === "native");
        return xlmBalance ? parseFloat(xlmBalance.balance).toFixed(2) : "0.00";
      }
      return "0.00";
    } catch {
      return "0.00";
    }
  }, []);

  const connect = useCallback(async () => {
    setState((prev) => ({ ...prev, isLoading: true, error: null }));

    try {
      const accessResult = await requestAccess();

      if (accessResult.error) {
        setState((prev) => ({
          ...prev,
          isLoading: false,
          error: accessResult.error,
        }));
        return;
      }

      const address = accessResult.address;

      if (!address) {
        const addressResult = await getAddress();
        
        if (addressResult.address) {
          const networkResult = await getNetworkDetails();
          const horizonUrl = networkResult.networkUrl?.includes("testnet") 
            ? "https://horizon-testnet.stellar.org" 
            : "https://horizon.stellar.org";
          const balance = await fetchBalance(addressResult.address, horizonUrl);
          
          setState({
            isConnected: true,
            publicKey: addressResult.address,
            isLoading: false,
            error: null,
            network: networkResult.network || "TESTNET",
            balance,
          });
          return;
        }
      }

      const networkResult = await getNetworkDetails();
      const horizonUrl = networkResult.networkUrl?.includes("testnet") 
        ? "https://horizon-testnet.stellar.org" 
        : "https://horizon.stellar.org";
      const balance = await fetchBalance(address, horizonUrl);

      setState({
        isConnected: true,
        publicKey: address,
        isLoading: false,
        error: null,
        network: networkResult.network || "TESTNET",
        balance,
      });
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Failed to connect";
      setState((prev) => ({
        ...prev,
        isLoading: false,
        error: errorMessage,
      }));
    }
  }, [fetchBalance]);

  const disconnect = useCallback(() => {
    setState({
      isConnected: false,
      publicKey: null,
      isLoading: false,
      error: null,
      network: null,
      balance: null,
    });
  }, []);

  // Check existing connection on mount
  useEffect(() => {
    const checkExistingConnection = async () => {
      try {
        const connectedResult = await isConnected();

        if (!connectedResult.isConnected) {
          return;
        }

        const allowedResult = await isAllowed();

        if (!allowedResult.isAllowed) {
          return;
        }

        const addressResult = await getAddress();

        if (addressResult.address) {
          const networkResult = await getNetworkDetails();
          const horizonUrl = networkResult.networkUrl?.includes("testnet") 
            ? "https://horizon-testnet.stellar.org" 
            : "https://horizon.stellar.org";
          const balance = await fetchBalance(addressResult.address, horizonUrl);

          setState({
            isConnected: true,
            publicKey: addressResult.address,
            isLoading: false,
            error: null,
            network: networkResult.network || "TESTNET",
            balance,
          });
        }
      } catch {
        // Silent fail on auto-connect
      }
    };

    checkExistingConnection();
  }, [fetchBalance]);

  return (
    <WalletContext.Provider value={{ ...state, connect, disconnect }}>
      {children}
    </WalletContext.Provider>
  );
}

export function useWallet() {
  return useContext(WalletContext);
}
