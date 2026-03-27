"use client";

import { Sparkles, Wallet, LogOut, Loader2, Coins } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useWallet } from "@/contexts/wallet-context";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export function DashboardHeader() {
  const { isConnected, publicKey, isLoading, error, network, balance, connect, disconnect } = useWallet();

  const truncateAddress = (address: string) => {
    return `${address.slice(0, 4)}...${address.slice(-4)}`;
  };

  return (
    <TooltipProvider>
      <header className="border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <Sparkles className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-lg font-semibold text-foreground">Stellar Scholarship Fund</h1>
              <p className="text-xs text-muted-foreground">Powered by Soroban Smart Contracts</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {error && (
              <Tooltip>
                <TooltipTrigger asChild>
                  <span className="max-w-[200px] truncate text-xs text-destructive">{error}</span>
                </TooltipTrigger>
                <TooltipContent>
                  <p className="max-w-[300px] text-xs">{error}</p>
                </TooltipContent>
              </Tooltip>
            )}
            
            {isConnected && publicKey ? (
              <div className="flex items-center gap-3">
                {balance && (
                  <div className="flex items-center gap-1.5 rounded-lg border border-border bg-secondary/50 px-3 py-1.5">
                    <Coins className="h-4 w-4 text-primary" />
                    <span className="text-sm font-medium text-foreground">{balance}</span>
                    <span className="text-xs text-muted-foreground">XLM</span>
                  </div>
                )}
                <Tooltip>
                  <TooltipTrigger asChild>
                    <div className="flex items-center gap-2 rounded-lg border border-primary/30 bg-primary/10 px-3 py-1.5">
                      <Wallet className="h-4 w-4 text-primary" />
                      <span className="font-mono text-sm text-foreground">
                        {truncateAddress(publicKey)}
                      </span>
                    </div>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p className="font-mono text-xs">{publicKey}</p>
                  </TooltipContent>
                </Tooltip>
                <Button
                  onClick={disconnect}
                  size="sm"
                  variant="ghost"
                  className="h-8 w-8 p-0 text-muted-foreground hover:text-destructive"
                >
                  <LogOut className="h-4 w-4" />
                </Button>
              </div>
            ) : (
              <Button
                onClick={connect}
                size="sm"
                className="gap-2"
                disabled={isLoading}
              >
                {isLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Wallet className="h-4 w-4" />
                )}
                {isLoading ? "Connecting..." : "Connect Wallet"}
              </Button>
            )}
            
            <div className="flex items-center gap-2 rounded-full border border-border bg-secondary/50 px-3 py-1.5">
              <div className="h-2 w-2 animate-pulse rounded-full bg-primary" />
              <span className="text-xs font-medium text-muted-foreground">
                {network || "Testnet"}
              </span>
            </div>
          </div>
        </div>
      </header>
    </TooltipProvider>
  );
}
