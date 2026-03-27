"use client";

import { useState, useCallback, useEffect } from "react";
import {
  isConnected,
  isAllowed,
  getAddress,
  requestAccess,
  getNetworkDetails as getFreighterNetworkDetails,
} from "@stellar/freighter-api";

interface FreighterState {
  isConnected: boolean;
  publicKey: string | null;
  isLoading: boolean;
  error: string | null;
  network: string | null;
}

export function useFreighter() {
  const [state, setState] = useState<FreighterState>({
    isConnected: false,
    publicKey: null,
    isLoading: false,
    error: null,
    network: null,
  });

  const connect = useCallback(async () => {
    setState((prev) => ({ ...prev, isLoading: true, error: null }));

    try {
      // Directly request access - Freighter will handle if not installed
      const accessResult = await requestAccess();

      if (accessResult.error) {
        setState((prev) => ({
          ...prev,
          isLoading: false,
          error: accessResult.error,
        }));
        return;
      }

      // Get network details
      const networkResult = await getFreighterNetworkDetails();

      setState({
        isConnected: true,
        publicKey: accessResult.address,
        isLoading: false,
        error: null,
        network: networkResult.network || "TESTNET",
      });
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Failed to connect";
      setState((prev) => ({
        ...prev,
        isLoading: false,
        error: errorMessage,
      }));
    }
  }, []);

  const disconnect = useCallback(() => {
    setState({
      isConnected: false,
      publicKey: null,
      isLoading: false,
      error: null,
      network: null,
    });
  }, []);

  const fetchNetworkDetails = useCallback(async () => {
    try {
      const networkResult = await getFreighterNetworkDetails();
      return networkResult;
    } catch {
      return null;
    }
  }, []);

  // Check if already connected on mount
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
          const networkResult = await getFreighterNetworkDetails();
          
          setState({
            isConnected: true,
            publicKey: addressResult.address,
            isLoading: false,
            error: null,
            network: networkResult.network || "TESTNET",
          });
        }
      } catch {
        // Silently fail - user will need to click connect
      }
    };

    checkExistingConnection();
  }, []);

  return {
    ...state,
    connect,
    disconnect,
    fetchNetworkDetails,
  };
}
