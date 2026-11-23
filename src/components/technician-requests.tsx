"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { BookingStatusBadge, PaymentStatusBadge, statusLabels, type BookingStatus } from "@/components/booking-status-badge";
import { DashboardSkeleton } from "@/components/dashboard-skeleton";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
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
import { privateApi } from "@/lib/private-api";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";

type StatusFilter = "" | "requested" | "accepted" | "in-progress" | "completed";

type RepairRequest = {
  _id: string;
  serviceTitle: string;
  customerName: string;
  customerPhone: string;
  address: string;
  preferredDate: string;
  problemDescription: string;
  status: BookingStatus;
  basePrice: number;
  finalAmount: number;
  paymentStatus: "paid" | "unpaid";
};

export function TechnicianRequests() {
  const [requests, setRequests] = useState<RepairRequest[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadRequests() {
      try {
        const { items } = await privateApi<{ items: RepairRequest[] }>(
          "/api/bookings/technician",
          { signal: controller.signal },
        );

        if (!controller.signal.aborted) setRequests(items);
      } catch (error) {
        if (!controller.signal.aborted) {
          setError(
            error instanceof Error ? error.message : "Could not load requests.",
          );
        }
      } finally {
        if (!controller.signal.aborted) setIsLoading(false);
      }
    }

    void loadRequests();
    return () => controller.abort();
  }, []);

  async function updateStatus(
    id: string,
    status: "accepted" | "rejected" | "in-progress" | "completed",
    finalAmount?: number,
  ) {
    setUpdatingId(id);

    try {
      const updated = await privateApi<RepairRequest>(
        `/api/bookings/${id}/status`,
        { method: "PATCH", body: JSON.stringify({ status, finalAmount }) },
      );

      setRequests((current) =>
        current.map((request) => (request._id === id ? updated : request)),
      );
      toast.success(`Request updated to ${statusLabels[status]}.`);
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Could not update the request.",
      );
    } finally {
      setUpdatingId(null);
    }
  }

  if (isLoading) return <DashboardSkeleton label="Loading repair requests…" />;
  if (error) return <p role="alert">{error}</p>;
  if (requests.length === 0) return <p>You have no repair requests yet.</p>;
  const visibleRequests = statusFilter
    ? requests.filter((request) => request.status === statusFilter)
    : requests;

  return (
    <>
      <div className="mb-4 flex items-center gap-3">
        <Label htmlFor="request-status-filter">Filter by status</Label>
        <NativeSelect
          id="request-status-filter"
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value as StatusFilter)}
          className="max-w-52"
        >
          <NativeSelectOption value="">All</NativeSelectOption>
          <NativeSelectOption value="requested">Requested</NativeSelectOption>
          <NativeSelectOption value="accepted">Accepted</NativeSelectOption>
          <NativeSelectOption value="in-progress">In progress</NativeSelectOption>
          <NativeSelectOption value="completed">Completed</NativeSelectOption>
        </NativeSelect>
      </div>
      {visibleRequests.length === 0 ? <p>No requests match this status.</p> : (
        <div className="grid gap-4 md:grid-cols-2">
        {visibleRequests.map((request) => (
        <Card key={request._id} className="gap-3 p-6">
          <BookingStatusBadge status={request.status} />
          <h2 className="text-xl font-semibold">{request.serviceTitle}</h2>
          <p>Customer: {request.customerName}</p>
          <p>Phone: {request.customerPhone}</p>
          <p>Address: {request.address}</p>
          <p>Preferred date: {request.preferredDate.slice(0, 10)}</p>
          <p className="whitespace-pre-wrap">{request.problemDescription}</p>

          {request.status === "requested" && (
            <div className="flex flex-wrap gap-2">
              <Button
                disabled={updatingId !== null}
                onClick={() => void updateStatus(request._id, "accepted")}
              >
                Accept
              </Button>

              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="outline" disabled={updatingId !== null}>
                    Reject
                  </Button>
                </AlertDialogTrigger>

                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>
                      Reject this repair request?
                    </AlertDialogTitle>
                    <AlertDialogDescription>
                      The customer will see Rejected in My Bookings.
                    </AlertDialogDescription>
                  </AlertDialogHeader>

                  <AlertDialogFooter>
                    <AlertDialogCancel disabled={updatingId !== null}>
                      Keep request
                    </AlertDialogCancel>
                    <Button
                      variant="destructive"
                      disabled={updatingId !== null}
                      onClick={() => void updateStatus(request._id, "rejected")}
                    >
                      {updatingId === request._id
                        ? "Rejecting…"
                        : "Confirm rejection"}
                    </Button>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          )}
          {request.status === "accepted" && (
            <Button
              className="w-fit"
              disabled={updatingId !== null}
              onClick={() => void updateStatus(request._id, "in-progress")}
            >
              {updatingId === request._id ? "Starting…" : "Start Work"}
            </Button>
          )}

          {request.status === "in-progress" && (
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button className="w-fit" disabled={updatingId !== null}>
                  Mark Completed
                </Button>
              </AlertDialogTrigger>

              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Complete this repair?</AlertDialogTitle>
                  <AlertDialogDescription>
                    Enter the final price the customer will pay.
                  </AlertDialogDescription>
                </AlertDialogHeader>

                <form
                  className="space-y-4"
                  onSubmit={(event) => {
                    event.preventDefault();
                    const data = new FormData(event.currentTarget);
                    const amount = Number(data.get("finalAmount"));
                    void updateStatus(request._id, "completed", amount);
                  }}
                >
                  <div className="space-y-2">
                    <Label htmlFor={`final-amount-${request._id}`}>
                      Final price (USD)
                    </Label>
                    <Input
                      id={`final-amount-${request._id}`}
                      name="finalAmount"
                      type="number"
                      min="0.01"
                      step="0.01"
                      defaultValue={request.basePrice}
                      required
                    />
                  </div>

                  <AlertDialogFooter>
                    <AlertDialogCancel disabled={updatingId !== null}>
                      Go back
                    </AlertDialogCancel>
                    <Button type="submit" disabled={updatingId !== null}>
                      {updatingId === request._id
                        ? "Saving…"
                        : "Confirm completion"}
                    </Button>
                  </AlertDialogFooter>
                </form>
              </AlertDialogContent>
            </AlertDialog>
          )}

          {request.status === "completed" && (
            <div className="flex flex-wrap items-center gap-2">
              <p>Final price: ${request.finalAmount.toFixed(2)}</p>
              <PaymentStatusBadge status={request.paymentStatus} />
            </div>
          )}
        </Card>
        ))}
        </div>
      )}
    </>
  );
}
