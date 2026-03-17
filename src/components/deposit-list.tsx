"use client";

import { useEffect, useState, useCallback } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { DepositAddresses } from "@/components/deposit-addresses";

interface StoredDeposit {
  id: string;
  name: string;
  wallet: string;
  token: string;
  chain: string;
  createdAt: string;
}

interface DepositDetail {
  id?: string;
  name?: string;
  status?: string;
  depositAddresses?: Array<{
    chain: string;
    address: string;
    currency?: string;
  }>;
  [key: string]: unknown;
}

interface Transaction {
  id?: string;
  status?: string;
  amount?: string | number;
  currency?: string;
  chain?: string;
  sourceChain?: string;
  createdAt?: string;
  [key: string]: unknown;
}

export function DepositList({ refreshKey }: { refreshKey: number }) {
  const [deposits, setDeposits] = useState<StoredDeposit[]>([]);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [details, setDetails] = useState<Record<string, DepositDetail>>({});
  const [transactions, setTransactions] = useState<
    Record<string, Transaction[]>
  >({});
  const [loadingDetail, setLoadingDetail] = useState<string | null>(null);

  const fetchDeposits = useCallback(async () => {
    try {
      const res = await fetch("/api/deposits");
      if (res.ok) {
        const data = await res.json();
        setDeposits(data);
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    fetchDeposits();
  }, [refreshKey, fetchDeposits]);

  async function toggleExpand(id: string) {
    if (expanded === id) {
      setExpanded(null);
      return;
    }
    setExpanded(id);
    if (!details[id]) {
      setLoadingDetail(id);
      try {
        const [detailRes, txRes] = await Promise.all([
          fetch(`/api/deposits/${id}`),
          fetch(`/api/deposits/${id}/transactions`),
        ]);
        if (detailRes.ok) {
          const detailData = await detailRes.json();
          setDetails((prev) => ({ ...prev, [id]: detailData }));
        }
        if (txRes.ok) {
          const txData = await txRes.json();
          setTransactions((prev) => ({
            ...prev,
            [id]: Array.isArray(txData) ? txData : txData.transactions || [],
          }));
        }
      } catch {
        // ignore
      } finally {
        setLoadingDetail(null);
      }
    }
  }

  if (deposits.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">My Deposits</CardTitle>
          <CardDescription>
            No deposits yet. Create one above to get started.
          </CardDescription>
        </CardHeader>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl">My Deposits</CardTitle>
        <CardDescription>
          {deposits.length} deposit link{deposits.length !== 1 ? "s" : ""}{" "}
          created
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {deposits.map((deposit) => (
          <div key={deposit.id} className="rounded-lg border">
            <button
              onClick={() => toggleExpand(deposit.id)}
              className="w-full flex items-center justify-between p-4 hover:bg-muted/50 transition-colors text-left"
            >
              <div className="flex items-center gap-3">
                <div>
                  <p className="font-medium">{deposit.name}</p>
                  <p className="text-xs text-muted-foreground font-mono">
                    {deposit.id}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="outline">{deposit.token}</Badge>
                <Badge variant="secondary">{deposit.chain}</Badge>
                <span className="text-xs text-muted-foreground">
                  {new Date(deposit.createdAt).toLocaleDateString()}
                </span>
              </div>
            </button>

            {expanded === deposit.id && (
              <div className="border-t p-4 space-y-4">
                {loadingDetail === deposit.id ? (
                  <p className="text-sm text-muted-foreground">Loading...</p>
                ) : (
                  <>
                    <div className="text-sm space-y-1">
                      <p>
                        <span className="text-muted-foreground">Wallet:</span>{" "}
                        <span className="font-mono text-xs">
                          {deposit.wallet}
                        </span>
                      </p>
                      {details[deposit.id]?.status && (
                        <p>
                          <span className="text-muted-foreground">
                            Status:
                          </span>{" "}
                          <Badge
                            variant="secondary"
                            className="bg-green-100 text-green-800"
                          >
                            {details[deposit.id].status}
                          </Badge>
                        </p>
                      )}
                    </div>

                    {details[deposit.id]?.depositAddresses &&
                      details[deposit.id].depositAddresses!.length > 0 && (
                        <>
                          <Separator />
                          <DepositAddresses
                            addresses={details[deposit.id].depositAddresses!}
                          />
                        </>
                      )}

                    <Separator />
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-sm font-medium">Transactions</h4>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-7 text-xs"
                          onClick={async () => {
                            const txRes = await fetch(
                              `/api/deposits/${deposit.id}/transactions`
                            );
                            if (txRes.ok) {
                              const txData = await txRes.json();
                              setTransactions((prev) => ({
                                ...prev,
                                [deposit.id]: Array.isArray(txData)
                                  ? txData
                                  : txData.transactions || [],
                              }));
                            }
                          }}
                        >
                          Refresh
                        </Button>
                      </div>
                      {transactions[deposit.id]?.length > 0 ? (
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead>Status</TableHead>
                              <TableHead>Amount</TableHead>
                              <TableHead>Chain</TableHead>
                              <TableHead>Date</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {transactions[deposit.id].map((tx, idx) => (
                              <TableRow key={tx.id || idx}>
                                <TableCell>
                                  <Badge variant="outline">
                                    {tx.status || "unknown"}
                                  </Badge>
                                </TableCell>
                                <TableCell>
                                  {tx.amount} {tx.currency}
                                </TableCell>
                                <TableCell>
                                  {tx.sourceChain || tx.chain || "-"}
                                </TableCell>
                                <TableCell className="text-xs">
                                  {tx.createdAt
                                    ? new Date(
                                        tx.createdAt
                                      ).toLocaleDateString()
                                    : "-"}
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      ) : (
                        <p className="text-sm text-muted-foreground">
                          No transactions yet
                        </p>
                      )}
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
