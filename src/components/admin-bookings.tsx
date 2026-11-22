"use client";

import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { privateApi } from "@/lib/private-api";

const statusLabels = {
  requested: "Requested",
  accepted: "Accepted",
  "in-progress": "In progress",
  completed: "Completed",
  rejected: "Rejected",
  cancelled: "Cancelled",
} as const;

type BookingStatus = keyof typeof statusLabels;
type Booking = {
  _id: string;
  serviceTitle: string;
  customerName: string;
  customerEmail: string;
  technicianName: string;
  technicianEmail: string;
  createdAt: string;
  preferredDate: string;
  status: BookingStatus;
  paymentStatus: "paid" | "unpaid";
  finalAmount: number;
};

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium",
  timeZone: "Asia/Dhaka",
});
const priceFormat = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export function AdminBookings() {
  const [status, setStatus] = useState<"" | BookingStatus>("");
  const [items, setItems] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    const query = status ? `?status=${encodeURIComponent(status)}` : "";
    privateApi<{ items: Booking[] }>(`/api/admin/bookings${query}`, {
      signal: controller.signal,
    })
      .then((result) => {
        if (!controller.signal.aborted) setItems(result.items);
      })
      .catch((reason) => {
        if (!controller.signal.aborted)
          setError(reason instanceof Error ? reason.message : "Could not load bookings.");
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [status]);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-4">
        <CardTitle>All Bookings</CardTitle>
        <NativeSelect
          aria-label="Filter by booking status"
          value={status}
          onChange={(event) => {
            setStatus(event.target.value as "" | BookingStatus);
            setLoading(true);
            setError("");
          }}
        >
          <NativeSelectOption value="">All statuses</NativeSelectOption>
          {Object.entries(statusLabels).map(([value, label]) => (
            <NativeSelectOption key={value} value={value}>{label}</NativeSelectOption>
          ))}
        </NativeSelect>
      </CardHeader>
      <CardContent>
        {loading ? <p role="status">Loading bookings…</p> : error ? (
          <p role="alert">{error}</p>
        ) : items.length === 0 ? (
          <p>No bookings match this status.</p>
        ) : (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Service</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Technician</TableHead>
                  <TableHead>Booking date</TableHead>
                  <TableHead>Preferred date</TableHead>
                  <TableHead>Booking status</TableHead>
                  <TableHead>Payment status</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {items.map((booking) => (
                  <TableRow key={booking._id}>
                    <TableCell className="font-medium">{booking.serviceTitle}</TableCell>
                    <TableCell>{booking.customerName}<div className="text-xs text-muted-foreground">{booking.customerEmail}</div></TableCell>
                    <TableCell>{booking.technicianName}<div className="text-xs text-muted-foreground">{booking.technicianEmail}</div></TableCell>
                    <TableCell className="whitespace-nowrap">{dateFormat.format(new Date(booking.createdAt))}</TableCell>
                    <TableCell className="whitespace-nowrap">{dateFormat.format(new Date(booking.preferredDate))}</TableCell>
                    <TableCell><Badge variant="outline">{statusLabels[booking.status]}</Badge></TableCell>
                    <TableCell><Badge variant="outline">{booking.paymentStatus === "paid" ? "Paid" : "Unpaid"}</Badge></TableCell>
                    <TableCell className="text-right whitespace-nowrap">{priceFormat.format(booking.finalAmount)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
