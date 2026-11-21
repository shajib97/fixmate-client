"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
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

const statusLabels = {
  requested: "Requested",
  accepted: "Accepted",
  rejected: "Rejected",
  cancelled: "Cancelled",
  "in-progress": "In progress",
  completed: "Completed",
};

type RepairRequest = {
  _id: string;
  serviceTitle: string;
  customerName: string;
  customerPhone: string;
  address: string;
  preferredDate: string;
  problemDescription: string;
  status: keyof typeof statusLabels;
};

export function TechnicianRequests() {
  const [requests, setRequests] = useState<RepairRequest[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState<string | null>(null);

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

  async function updateStatus(id: string, status: "accepted" | "rejected") {
    setUpdatingId(id);

    try {
      const updated = await privateApi<RepairRequest>(
        `/api/bookings/${id}/status`,
        { method: "PATCH", body: JSON.stringify({ status }) },
      );

      setRequests((current) =>
        current.map((request) => (request._id === id ? updated : request)),
      );
      toast.success(`Request ${status}.`);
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

  if (isLoading) return <p role="status">Loading repair requests…</p>;
  if (error) return <p role="alert">{error}</p>;
  if (requests.length === 0) return <p>You have no repair requests yet.</p>;

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {requests.map((request) => (
        <Card key={request._id} className="gap-3 p-6">
          <Badge className="w-fit">{statusLabels[request.status]}</Badge>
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
        </Card>
      ))}
    </div>
  );
}
