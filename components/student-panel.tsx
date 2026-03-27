"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { GraduationCap, Search, Wallet, Calendar, Coins } from "lucide-react";
import { useWallet } from "@/contexts/wallet-context";

interface FundInfo {
  totalAmount: number;
  remainingAmount: number;
  totalSemesters: number;
  releasedSemesters: number;
  amountPerSemester: number;
}

export function StudentPanel() {
  const { isConnected, publicKey } = useWallet();
  
  const [studentAddress, setStudentAddress] = useState("");
  const [isChecking, setIsChecking] = useState(false);
  const [fundInfo, setFundInfo] = useState<FundInfo | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Auto-fill student address when wallet connects
  useEffect(() => {
    if (isConnected && publicKey) {
      setStudentAddress(publicKey);
    }
  }, [isConnected, publicKey]);

  const handleCheckFunds = async () => {
    setIsChecking(true);
    setError(null);
    setFundInfo(null);
    
    try {
      // TODO: Replace with actual Soroban contract query
      console.log("[v0] Checking funds for address:", studentAddress);
      
      await new Promise((resolve) => setTimeout(resolve, 1500));
      
      // Simulated response - replace with actual contract query
      if (studentAddress.startsWith("G")) {
        setFundInfo({
          totalAmount: 10000,
          remainingAmount: 7500,
          totalSemesters: 8,
          releasedSemesters: 2,
          amountPerSemester: 1250,
        });
      } else {
        setError("Student address not found in the scholarship registry.");
      }
    } catch (err) {
      console.log("[v0] Check funds error:", err);
      setError(err instanceof Error ? err.message : "Failed to check funds");
    } finally {
      setIsChecking(false);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
          <GraduationCap className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-foreground">Student Panel</h2>
          <p className="text-sm text-muted-foreground">Check your scholarship fund status</p>
        </div>
      </div>

      <Card className="border-border bg-card">
        <CardHeader className="pb-4">
          <div className="flex items-center gap-2">
            <Search className="h-5 w-5 text-primary" />
            <CardTitle className="text-lg text-card-foreground">Check Remaining Funds</CardTitle>
          </div>
          <CardDescription>Enter your wallet address to view your scholarship balance</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="check-address" className="text-sm font-medium text-foreground">
              Your Wallet Address
            </Label>
            <Input
              id="check-address"
              placeholder="G..."
              value={studentAddress}
              onChange={(e) => {
                setStudentAddress(e.target.value);
                setFundInfo(null);
                setError(null);
              }}
              className="bg-input border-border font-mono text-sm placeholder:text-muted-foreground"
            />
          </div>
          <Button
            onClick={handleCheckFunds}
            disabled={!studentAddress || isChecking}
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
          >
            {isChecking ? (
              <span className="flex items-center gap-2">
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                Checking...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <Search className="h-4 w-4" />
                Check Remaining Funds
              </span>
            )}
          </Button>

          {error && (
            <div className="mt-2 rounded-lg border border-destructive/50 bg-destructive/10 p-4">
              <p className="text-sm text-destructive">{error}</p>
            </div>
          )}

          {fundInfo && (
            <div className="mt-2 grid gap-4 rounded-lg border border-border bg-secondary/30 p-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
                    <Wallet className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Total Allocated</p>
                    <p className="text-lg font-semibold text-foreground">{fundInfo.totalAmount.toLocaleString()} XLM</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
                    <Coins className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Remaining</p>
                    <p className="text-lg font-semibold text-primary">{fundInfo.remainingAmount.toLocaleString()} XLM</p>
                  </div>
                </div>
              </div>
              
              <div className="h-px bg-border" />
              
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Semesters Progress</p>
                    <p className="text-lg font-semibold text-foreground">
                      {fundInfo.releasedSemesters} / {fundInfo.totalSemesters}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary">
                    <Coins className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Per Semester</p>
                    <p className="text-lg font-semibold text-foreground">{fundInfo.amountPerSemester.toLocaleString()} XLM</p>
                  </div>
                </div>
              </div>

              <div className="h-px bg-border" />

              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Fund Utilization</span>
                  <span className="font-medium text-foreground">
                    {Math.round(((fundInfo.totalAmount - fundInfo.remainingAmount) / fundInfo.totalAmount) * 100)}%
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-secondary">
                  <div
                    className="h-full rounded-full bg-primary transition-all"
                    style={{
                      width: `${((fundInfo.totalAmount - fundInfo.remainingAmount) / fundInfo.totalAmount) * 100}%`,
                    }}
                  />
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
