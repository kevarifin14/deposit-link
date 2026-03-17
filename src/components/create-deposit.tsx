"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DepositAddresses } from "@/components/deposit-addresses";

const TOKENS = ["USDC", "USDT"];
const CHAINS = [
  { value: "solana", label: "Solana" },
  { value: "ethereum", label: "Ethereum" },
  { value: "base", label: "Base" },
  { value: "polygon", label: "Polygon" },
];

interface DepositResult {
  id?: string;
  name?: string;
  depositAddresses?: Array<{
    chain: string;
    address: string;
    currency?: string;
  }>;
  [key: string]: unknown;
}

export function CreateDeposit({ onCreated }: { onCreated: () => void }) {
  const [name, setName] = useState("");
  const [wallet, setWallet] = useState("");
  const [token, setToken] = useState("USDC");
  const [chain, setChain] = useState("solana");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<DepositResult | null>(null);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const res = await fetch("/api/deposits", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, wallet, token, chain }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to create deposit");
      } else {
        setResult(data);
        onCreated();
      }
    } catch {
      setError("Network error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl">Create Deposit Link</CardTitle>
        <CardDescription>
          Generate multi-chain deposit addresses that auto-convert to your
          preferred token
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Name</label>
            <Input
              placeholder="e.g. Treasury USDC"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Destination Wallet</label>
            <Input
              placeholder="0x... or wallet address"
              value={wallet}
              onChange={(e) => setWallet(e.target.value)}
              required
              className="font-mono text-sm"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Token</label>
              <div className="flex gap-2">
                {TOKENS.map((t) => (
                  <Button
                    key={t}
                    type="button"
                    variant={token === t ? "default" : "outline"}
                    size="sm"
                    onClick={() => setToken(t)}
                  >
                    {t}
                  </Button>
                ))}
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Destination Chain</label>
              <div className="flex flex-wrap gap-2">
                {CHAINS.map((c) => (
                  <Button
                    key={c.value}
                    type="button"
                    variant={chain === c.value ? "default" : "outline"}
                    size="sm"
                    onClick={() => setChain(c.value)}
                  >
                    {c.label}
                  </Button>
                ))}
              </div>
            </div>
          </div>
          <Button type="submit" disabled={loading} className="w-full">
            {loading ? "Creating..." : "Create Deposit Link"}
          </Button>
        </form>

        {error && (
          <div className="mt-4 rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {result && (
          <div className="mt-6 space-y-4">
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="bg-green-100 text-green-800">
                Created
              </Badge>
              <span className="text-sm font-medium">{result.name || name}</span>
              {result.id && (
                <span className="text-xs text-muted-foreground font-mono">
                  {result.id}
                </span>
              )}
            </div>
            {result.depositAddresses && result.depositAddresses.length > 0 && (
              <DepositAddresses addresses={result.depositAddresses} />
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
