"use client";

import { useState } from "react";
import { CreateDeposit } from "@/components/create-deposit";
import { DepositList } from "@/components/deposit-list";

export default function Home() {
  const [refreshKey, setRefreshKey] = useState(0);

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="mx-auto max-w-3xl px-4 py-6">
          <h1 className="text-2xl font-bold tracking-tight">DepositLink</h1>
          <p className="text-sm text-muted-foreground">
            Shareable deposit links that accept crypto from any chain
          </p>
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-4 py-8 space-y-8">
        <CreateDeposit onCreated={() => setRefreshKey((k) => k + 1)} />
        <DepositList refreshKey={refreshKey} />
      </main>
      <footer className="border-t mt-16">
        <div className="mx-auto max-w-3xl px-4 py-4 text-center text-xs text-muted-foreground">
          Powered by MoonPay
        </div>
      </footer>
    </div>
  );
}
