"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { QRCodeCanvas } from "qrcode.react";

interface Address {
  chain: string;
  address: string;
  currency?: string;
}

function chainColor(chain: string): string {
  const colors: Record<string, string> = {
    solana: "bg-purple-100 text-purple-800",
    ethereum: "bg-blue-100 text-blue-800",
    base: "bg-sky-100 text-sky-800",
    polygon: "bg-violet-100 text-violet-800",
    bitcoin: "bg-orange-100 text-orange-800",
    tron: "bg-red-100 text-red-800",
  };
  return colors[chain.toLowerCase()] || "bg-gray-100 text-gray-800";
}

export function DepositAddresses({ addresses }: { addresses: Address[] }) {
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
  const [showQR, setShowQR] = useState<number | null>(null);

  function copyAddress(address: string, idx: number) {
    navigator.clipboard.writeText(address);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 2000);
  }

  return (
    <div className="space-y-3">
      <h4 className="text-sm font-medium text-muted-foreground">
        Deposit Addresses
      </h4>
      {addresses.map((addr, idx) => (
        <div
          key={idx}
          className="rounded-lg border bg-muted/30 p-3 space-y-2"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Badge className={chainColor(addr.chain)} variant="secondary">
                {addr.chain}
              </Badge>
              {addr.currency && (
                <span className="text-xs text-muted-foreground">
                  {addr.currency}
                </span>
              )}
            </div>
            <div className="flex gap-1">
              <Button
                variant="ghost"
                size="sm"
                className="h-7 text-xs"
                onClick={() => setShowQR(showQR === idx ? null : idx)}
              >
                {showQR === idx ? "Hide QR" : "QR"}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="h-7 text-xs"
                onClick={() => copyAddress(addr.address, idx)}
              >
                {copiedIdx === idx ? "Copied!" : "Copy"}
              </Button>
            </div>
          </div>
          <p className="font-mono text-xs break-all text-foreground/80">
            {addr.address}
          </p>
          {showQR === idx && (
            <div className="flex justify-center py-2">
              <QRCodeCanvas value={addr.address} size={160} />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
