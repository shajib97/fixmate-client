"use client";

import { useEffect, useState } from "react";
import { privateApi } from "@/lib/private-api";

type Payment = {
  amount: number;
  currency: string;
  transactionId: string;
};

export function PaymentResult({ sessionId }: { sessionId: string }) {
  const [payment, setPayment] = useState<Payment | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function verify() {
      try {
        const result = await privateApi<Payment>("/api/payments/verify", {
          method: "POST",
          body: JSON.stringify({ sessionId }),
          signal: controller.signal,
        });

        if (!controller.signal.aborted) setPayment(result);
      } catch (error) {
        if (!controller.signal.aborted) {
          setError(
            error instanceof Error
              ? error.message
              : "Could not verify payment.",
          );
        }
      }
    }

    void verify();
    return () => controller.abort();
  }, [sessionId]);

  if (error) return <p role="alert">{error}</p>;
  if (!payment) return <p role="status">Verifying payment…</p>;

  const amount = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: payment.currency.toUpperCase(),
  }).format(payment.amount);

  return (
    <div className="space-y-2" role="status">
      <p className="font-semibold">Payment confirmed.</p>
      <p>Amount: {amount}</p>
      <p className="break-all">Transaction ID: {payment.transactionId}</p>
    </div>
  );
}
