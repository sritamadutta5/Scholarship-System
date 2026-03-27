"use client";

import { DashboardHeader } from "@/components/dashboard-header";
import { AdminPanel } from "@/components/admin-panel";
import { StudentPanel } from "@/components/student-panel";
import { WalletProvider } from "@/contexts/wallet-context";

export default function ScholarshipDashboard() {
  return (
    <WalletProvider>
      <div className="min-h-screen bg-background">
        <DashboardHeader />
        <main className="mx-auto max-w-6xl px-6 py-8">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-foreground">Scholarship Dashboard</h1>
            <p className="mt-1 text-muted-foreground">
              Manage and track blockchain-based scholarship distributions
            </p>
          </div>

          <div className="grid gap-10 lg:grid-cols-[1fr,400px]">
            <AdminPanel />
            <StudentPanel />
          </div>
        </main>
      </div>
    </WalletProvider>
  );
}
