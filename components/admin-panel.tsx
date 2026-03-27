"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { UserPlus, Send, Shield, AlertCircle, CheckCircle2 } from "lucide-react";
import { useWallet } from "@/contexts/wallet-context";

export function AdminPanel() {
  const { isConnected, publicKey } = useWallet();
  
  const [studentAddress, setStudentAddress] = useState("");
  const [totalAmount, setTotalAmount] = useState("");
  const [semesters, setSemesters] = useState("");
  const [releaseAddress, setReleaseAddress] = useState("");
  const [isAddingStudent, setIsAddingStudent] = useState(false);
  const [isReleasingFunds, setIsReleasingFunds] = useState(false);
  const [addStudentResult, setAddStudentResult] = useState<{ success: boolean; message: string } | null>(null);
  const [releaseResult, setReleaseResult] = useState<{ success: boolean; message: string } | null>(null);

  const handleAddStudent = async () => {
    if (!isConnected) {
      setAddStudentResult({ success: false, message: "Please connect your wallet first" });
      return;
    }
    
    setIsAddingStudent(true);
    setAddStudentResult(null);
    
    try {
      // TODO: Replace with actual Soroban contract interaction
      // This is where you would call your smart contract's add_student function
      console.log("[v0] Adding student with wallet:", publicKey);
      console.log("[v0] Student data:", { studentAddress, totalAmount, semesters });
      
      await new Promise((resolve) => setTimeout(resolve, 1500));
      
      setAddStudentResult({ 
        success: true, 
        message: `Student ${studentAddress.slice(0, 8)}... added with ${totalAmount} XLM over ${semesters} semesters` 
      });
      
      // Reset form
      setStudentAddress("");
      setTotalAmount("");
      setSemesters("");
    } catch (err) {
      console.log("[v0] Add student error:", err);
      setAddStudentResult({ 
        success: false, 
        message: err instanceof Error ? err.message : "Failed to add student" 
      });
    } finally {
      setIsAddingStudent(false);
    }
  };

  const handleReleaseFunds = async () => {
    if (!isConnected) {
      setReleaseResult({ success: false, message: "Please connect your wallet first" });
      return;
    }
    
    setIsReleasingFunds(true);
    setReleaseResult(null);
    
    try {
      // TODO: Replace with actual Soroban contract interaction
      // This is where you would call your smart contract's release_funds function
      console.log("[v0] Releasing funds with wallet:", publicKey);
      console.log("[v0] Release to address:", releaseAddress);
      
      await new Promise((resolve) => setTimeout(resolve, 1500));
      
      setReleaseResult({ 
        success: true, 
        message: `Funds released to ${releaseAddress.slice(0, 8)}...` 
      });
      
      setReleaseAddress("");
    } catch (err) {
      console.log("[v0] Release funds error:", err);
      setReleaseResult({ 
        success: false, 
        message: err instanceof Error ? err.message : "Failed to release funds" 
      });
    } finally {
      setIsReleasingFunds(false);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
          <Shield className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-foreground">Admin Panel</h2>
          <p className="text-sm text-muted-foreground">Manage scholarship recipients and fund releases</p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Add Student Card */}
        <Card className="border-border bg-card">
          <CardHeader className="pb-4">
            <div className="flex items-center gap-2">
              <UserPlus className="h-5 w-5 text-primary" />
              <CardTitle className="text-lg text-card-foreground">Add Student</CardTitle>
            </div>
            <CardDescription>Register a new scholarship recipient to the smart contract</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="student-address" className="text-sm font-medium text-foreground">
                Student Wallet Address
              </Label>
              <Input
                id="student-address"
                placeholder="G..."
                value={studentAddress}
                onChange={(e) => setStudentAddress(e.target.value)}
                className="bg-input border-border font-mono text-sm placeholder:text-muted-foreground"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="total-amount" className="text-sm font-medium text-foreground">
                Total Amount (XLM)
              </Label>
              <Input
                id="total-amount"
                type="number"
                placeholder="10000"
                value={totalAmount}
                onChange={(e) => setTotalAmount(e.target.value)}
                className="bg-input border-border placeholder:text-muted-foreground"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="semesters" className="text-sm font-medium text-foreground">
                Number of Semesters
              </Label>
              <Input
                id="semesters"
                type="number"
                placeholder="8"
                min="1"
                max="12"
                value={semesters}
                onChange={(e) => setSemesters(e.target.value)}
                className="bg-input border-border placeholder:text-muted-foreground"
              />
            </div>
            <Button
              onClick={handleAddStudent}
              disabled={!studentAddress || !totalAmount || !semesters || isAddingStudent}
              className="mt-2 w-full bg-primary text-primary-foreground hover:bg-primary/90"
            >
              {isAddingStudent ? (
                <span className="flex items-center gap-2">
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                  Processing...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <UserPlus className="h-4 w-4" />
                  Add Student
                </span>
              )}
            </Button>
            
            {addStudentResult && (
              <div className={`mt-2 flex items-center gap-2 rounded-lg p-3 ${
                addStudentResult.success 
                  ? "border border-primary/30 bg-primary/10" 
                  : "border border-destructive/30 bg-destructive/10"
              }`}>
                {addStudentResult.success ? (
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                ) : (
                  <AlertCircle className="h-4 w-4 text-destructive" />
                )}
                <p className={`text-sm ${addStudentResult.success ? "text-primary" : "text-destructive"}`}>
                  {addStudentResult.message}
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Release Funds Card */}
        <Card className="border-border bg-card">
          <CardHeader className="pb-4">
            <div className="flex items-center gap-2">
              <Send className="h-5 w-5 text-primary" />
              <CardTitle className="text-lg text-card-foreground">Release Funds</CardTitle>
            </div>
            <CardDescription>Release the next semester&apos;s funds to a student</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="release-address" className="text-sm font-medium text-foreground">
                Student Wallet Address
              </Label>
              <Input
                id="release-address"
                placeholder="G..."
                value={releaseAddress}
                onChange={(e) => setReleaseAddress(e.target.value)}
                className="bg-input border-border font-mono text-sm placeholder:text-muted-foreground"
              />
            </div>
            <div className="mt-auto flex flex-col gap-3 rounded-lg border border-border bg-secondary/50 p-4">
              <p className="text-xs text-muted-foreground">
                This action will trigger the smart contract to release the calculated semester amount to the student&apos;s wallet.
              </p>
            </div>
            <Button
              onClick={handleReleaseFunds}
              disabled={!releaseAddress || isReleasingFunds}
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
            >
              {isReleasingFunds ? (
                <span className="flex items-center gap-2">
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                  Releasing...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <Send className="h-4 w-4" />
                  Release Funds
                </span>
              )}
            </Button>
            
            {releaseResult && (
              <div className={`mt-2 flex items-center gap-2 rounded-lg p-3 ${
                releaseResult.success 
                  ? "border border-primary/30 bg-primary/10" 
                  : "border border-destructive/30 bg-destructive/10"
              }`}>
                {releaseResult.success ? (
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                ) : (
                  <AlertCircle className="h-4 w-4 text-destructive" />
                )}
                <p className={`text-sm ${releaseResult.success ? "text-primary" : "text-destructive"}`}>
                  {releaseResult.message}
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
