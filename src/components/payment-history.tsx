"use client";

import { useEffect, useState } from "react";
import { DashboardSkeleton } from "@/components/dashboard-skeleton";
import Link from "next/link";
import { privateApi } from "@/lib/private-api";

type Payment = {
  _id: string;
  serviceTitle: string;
  technicianName: string;
  amount: number;
  currency: string;
  transactionId: string;
  paidAt: string;
};

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium",
  timeZone: "Asia/Dhaka",
});

export function PaymentHistory() {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadPayments() {
      try {
        const { items } = await privateApi<{ items: Payment[] }>(
          "/api/payments/my",
          { signal: controller.signal },
        );

        if (!controller.signal.aborted) setPayments(items);
      } catch (error) {
        if (!controller.signal.aborted) {
          setError(
            error instanceof Error ? error.message : "Could not load payments.",
          );
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    void loadPayments();
    return () => controller.abort();
  }, []);

  if (loading) return <DashboardSkeleton label="Loading payment history…" />;
  if (error) return <p role="alert">{error}</p>;

  if (payments.length === 0) {
    return (
      <div className="space-y-2">
        <p>You haven’t made any payments yet.</p>
        <Link href="/dashboard/customer/bookings" className="underline">
          View My Bookings
        </Link>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg border">
      <table className="w-full text-left text-sm">
        <thead className="border-b bg-muted/50">
          <tr>
            <th scope="col" className="p-3">
              Service
            </th>
            <th scope="col" className="p-3">
              Technician
            </th>
            <th scope="col" className="p-3">
              Amount
            </th>
            <th scope="col" className="p-3">
              Transaction ID
            </th>
            <th scope="col" className="p-3">
              Paid on
            </th>
          </tr>
        </thead>
        <tbody>
          {payments.map((payment) => (
            <tr key={payment._id} className="border-b last:border-0">
              <td className="p-3">{payment.serviceTitle}</td>
              <td className="p-3">{payment.technicianName}</td>
              <td className="whitespace-nowrap p-3">
                {new Intl.NumberFormat("en-US", {
                  style: "currency",
                  currency: payment.currency.toUpperCase(),
                }).format(payment.amount)}
              </td>
              <td className="break-all p-3 font-mono">
                {payment.transactionId}
              </td>
              <td className="whitespace-nowrap p-3">
                {dateFormat.format(new Date(payment.paidAt))}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
