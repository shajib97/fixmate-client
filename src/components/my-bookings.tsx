"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { privateApi } from "@/lib/private-api";

const statusLabels = {
  requested: "Requested",
  accepted: "Accepted",
  "in-progress": "In progress",
  completed: "Completed",
  rejected: "Rejected",
  cancelled: "Cancelled",
};

type Booking = {
  _id: string;
  serviceTitle: string;
  technicianName: string;
  preferredDate: string;
  basePrice: number;
  finalAmount: number;
  status: keyof typeof statusLabels;
  paymentStatus: "paid" | "unpaid";
};

const priceFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export function MyBookings() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadBookings() {
      try {
        const result = await privateApi<{ items: Booking[] }>(
          "/api/bookings/my",
          {
            signal: controller.signal,
          },
        );

        if (!controller.signal.aborted) setBookings(result.items);
      } catch (error) {
        if (!controller.signal.aborted) {
          setError(
            error instanceof Error
              ? error.message
              : "Could not load your bookings.",
          );
        }
      } finally {
        if (!controller.signal.aborted) setIsLoading(false);
      }
    }

    void loadBookings();
    return () => controller.abort();
  }, []);

  if (isLoading) return <p role="status">Loading your bookings…</p>;
  if (error) return <p role="alert">{error}</p>;

  if (bookings.length === 0) {
    return (
      <Card className="gap-3 p-6">
        <p>You haven’t submitted any repair requests yet.</p>
        <Button asChild className="button button-primary w-fit">
          <Link href="/services">Browse services</Link>
        </Button>
      </Card>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {bookings.map((booking) => (
        <Card key={booking._id} className="gap-3 p-6">
          <div className="flex flex-wrap gap-2">
            <Badge>{statusLabels[booking.status]}</Badge>
            <Badge variant="outline">
              {booking.paymentStatus === "paid" ? "Paid" : "Unpaid"}
            </Badge>
          </div>

          <h2 className="text-xl font-semibold">{booking.serviceTitle}</h2>
          <p>Technician: {booking.technicianName}</p>
          <p>Preferred date: {booking.preferredDate.slice(0, 10)}</p>

          {booking.status === "completed" ? (
            <p>Final amount: {priceFormatter.format(booking.finalAmount)}</p>
          ) : (
            <p>Starting price: {priceFormatter.format(booking.basePrice)}</p>
          )}
        </Card>
      ))}
    </div>
  );
}
