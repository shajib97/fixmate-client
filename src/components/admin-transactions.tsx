"use client";

import { useEffect, useState } from "react";
import { DashboardSkeleton } from "@/components/dashboard-skeleton";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { privateApi } from "@/lib/private-api";

type Transaction = {
  _id: string;
  transactionId: string;
  serviceTitle: string;
  customerName: string;
  technicianName: string;
  amount: number;
  currency: string;
  paidAt: string;
};

type TransactionList = {
  items: Transaction[];
  totals: { currency: string; amount: number }[];
};

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium",
  timeZone: "Asia/Dhaka",
});

function formatAmount(amount: number, currency: string) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currency.toUpperCase(),
  }).format(amount);
}

export function AdminTransactions() {
  const [data, setData] = useState<TransactionList | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    privateApi<TransactionList>("/api/admin/payments", {
      signal: controller.signal,
    })
      .then((result) => {
        if (!controller.signal.aborted) setData(result);
      })
      .catch((reason) => {
        if (!controller.signal.aborted)
          setError(reason instanceof Error ? reason.message : "Could not load transactions.");
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, []);

  return (
    <Card>
      <CardHeader><CardTitle>Transactions</CardTitle></CardHeader>
      <CardContent className="space-y-6">
        {loading ? <DashboardSkeleton label="Loading transactions…" /> : error ? (
          <p role="alert">{error}</p>
        ) : data ? (
          <>
            <div>
              <h2 className="font-semibold">Total revenue</h2>
              {data.totals.length === 0 ? (
                <p className="text-muted-foreground">No verified revenue yet.</p>
              ) : (
                <ul className="flex flex-wrap gap-4">
                  {data.totals.map((total) => (
                    <li key={total.currency} className="text-xl font-semibold">
                      {formatAmount(total.amount, total.currency)}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            {data.items.length === 0 ? (
              <p>No transactions have been recorded yet.</p>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader><TableRow>
                    <TableHead>Transaction ID</TableHead>
                    <TableHead>Service</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>Technician</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                    <TableHead>Payment date</TableHead>
                  </TableRow></TableHeader>
                  <TableBody>
                    {data.items.map((payment) => (
                      <TableRow key={payment._id}>
                        <TableCell className="break-all font-mono text-xs">{payment.transactionId}</TableCell>
                        <TableCell>{payment.serviceTitle}</TableCell>
                        <TableCell>{payment.customerName}</TableCell>
                        <TableCell>{payment.technicianName}</TableCell>
                        <TableCell className="whitespace-nowrap text-right">{formatAmount(payment.amount, payment.currency)}</TableCell>
                        <TableCell className="whitespace-nowrap">{dateFormat.format(new Date(payment.paidAt))}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </>
        ) : null}
      </CardContent>
    </Card>
  );
}
