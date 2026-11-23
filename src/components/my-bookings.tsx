"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { BookingStatusBadge, PaymentStatusBadge, type BookingStatus } from "@/components/booking-status-badge";
import { BookingTimeline } from "@/components/booking-timeline";
import { DashboardSkeleton } from "@/components/dashboard-skeleton";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { privateApi } from "@/lib/private-api";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

type Booking = {
  _id: string;
  serviceTitle: string;
  technicianName: string;
  preferredDate: string;
  basePrice: number;
  finalAmount: number;
  status: BookingStatus;
  paymentStatus: "paid" | "unpaid";
  statusHistory?: { status: BookingStatus | "paid"; changedAt: string }[];
};

const priceFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export function MyBookings() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [cancellingId, setCancellingId] = useState<string | null>(null);
  const [payingId, setPayingId] = useState<string | null>(null);

  async function cancelBooking(id: string) {
    setCancellingId(id);

    try {
      const updated = await privateApi<Booking>(`/api/bookings/${id}/cancel`, {
        method: "PATCH",
      });

      setBookings((current) =>
        current.map((booking) => (booking._id === id ? updated : booking)),
      );

      toast.success("Repair request cancelled.");
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Could not cancel the request.",
      );
    } finally {
      setCancellingId(null);
    }
  }
  async function startCheckout(bookingId: string) {
    setPayingId(bookingId);

    try {
      const { url } = await privateApi<{ url: string }>(
        "/api/payments/create-checkout-session",
        {
          method: "POST",
          body: JSON.stringify({ bookingId }),
        },
      );

      window.location.assign(url);
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Could not open Stripe Checkout.",
      );
      setPayingId(null);
    }
  }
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

  if (isLoading) return <DashboardSkeleton label="Loading your bookings…" />;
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
            <BookingStatusBadge status={booking.status} />
            <PaymentStatusBadge status={booking.paymentStatus} />
          </div>

          <h2 className="text-xl font-semibold">{booking.serviceTitle}</h2>
          <p>Technician: {booking.technicianName}</p>
          <p>Preferred date: {booking.preferredDate.slice(0, 10)}</p>

          {booking.status === "completed" ? (
            <p>Final amount: {priceFormatter.format(booking.finalAmount)}</p>
          ) : (
            <p>Starting price: {priceFormatter.format(booking.basePrice)}</p>
          )}
          {booking.status === "requested" && (
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button
                  variant="outline"
                  className="w-fit"
                  disabled={cancellingId !== null}
                >
                  Cancel request
                </Button>
              </AlertDialogTrigger>

              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>
                    Cancel this repair request?
                  </AlertDialogTitle>
                  <AlertDialogDescription>
                    You can submit a new request for this service later.
                  </AlertDialogDescription>
                </AlertDialogHeader>

                <AlertDialogFooter>
                  <AlertDialogCancel disabled={cancellingId === booking._id}>
                    Keep request
                  </AlertDialogCancel>

                  <Button
                    variant="destructive"
                    disabled={cancellingId !== null}
                    onClick={() => void cancelBooking(booking._id)}
                  >
                    {cancellingId === booking._id
                      ? "Cancelling…"
                      : "Confirm cancellation"}
                  </Button>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          )}
          {booking.status === "completed" &&
            booking.paymentStatus === "unpaid" && (
              <Button
                className="button button-primary w-fit"
                disabled={payingId !== null}
                onClick={() => void startCheckout(booking._id)}
              >
                {payingId === booking._id ? "Opening Checkout…" : "Pay Now"}
              </Button>
            )}
          <BookingTimeline status={booking.status} paymentStatus={booking.paymentStatus} statusHistory={booking.statusHistory} />
        </Card>
      ))}
    </div>
  );
}
