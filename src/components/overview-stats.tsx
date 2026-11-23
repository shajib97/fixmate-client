"use client";

import { useEffect, useState } from "react";
import { DashboardSkeleton } from "@/components/dashboard-skeleton";
import { Card } from "@/components/ui/card";
import { privateApi } from "@/lib/private-api";

type Role = "customer" | "technician" | "admin";
type BookingStatus = "requested" | "accepted" | "in-progress" | "completed" | "rejected" | "cancelled";
type Overview = {
  counts: number[];
  statusCounts: Record<BookingStatus, number>;
};

const labels: Record<Role, readonly string[]> = {
  customer: ["Total Requests", "Active Jobs", "Completed Jobs"],
  technician: ["Total Services", "Approved Services", "Pending Requests"],
  admin: ["Total Users", "Total Technicians", "Pending Services"],
};

const statuses: { key: BookingStatus; label: string; color: string }[] = [
  { key: "requested", label: "Requested", color: "bg-blue-500" },
  { key: "accepted", label: "Accepted", color: "bg-indigo-500" },
  { key: "in-progress", label: "In progress", color: "bg-amber-500" },
  { key: "completed", label: "Completed", color: "bg-emerald-600" },
  { key: "rejected", label: "Rejected", color: "bg-red-500" },
  { key: "cancelled", label: "Cancelled", color: "bg-slate-400" },
];

export function OverviewStats({ role }: { role: Role }) {
  const [overview, setOverview] = useState<Overview | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    privateApi<Overview>("/api/dashboard/overview", {
      signal: controller.signal,
    })
      .then((result) => {
        if (!controller.signal.aborted) setOverview(result);
      })
      .catch((reason) => {
        if (!controller.signal.aborted)
          setError(reason instanceof Error ? reason.message : "Could not load dashboard stats.");
      });
    return () => controller.abort();
  }, []);

  if (error) return <p role="alert" className="mt-6">{error}</p>;
  if (!overview) return <div className="mt-6"><DashboardSkeleton label="Loading overview…" variant="cards" /></div>;

  const largestCount = Math.max(1, ...Object.values(overview.statusCounts));
  const bookingTotal = Object.values(overview.statusCounts).reduce((sum, count) => sum + count, 0);

  return (
    <div className="mt-8 space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        {labels[role].map((label, index) => (
          <Card key={label} className="gap-1 p-5">
            <span className="text-sm text-muted-foreground">{label}</span>
            <strong className="text-3xl tabular-nums">{overview.counts[index].toLocaleString()}</strong>
          </Card>
        ))}
      </div>
      <section aria-labelledby="booking-status-chart-title" className="rounded-xl border bg-white p-5">
        <h2 id="booking-status-chart-title" className="mb-4 text-lg font-semibold">Bookings by status</h2>
        {bookingTotal === 0 ? <p className="mb-0">No booking activity yet.</p> : (
          <div className="space-y-3">
            {statuses.map(({ key, label, color }) => (
              <div key={key} className="grid grid-cols-[100px_minmax(0,1fr)_35px] items-center gap-3 text-sm sm:grid-cols-[120px_minmax(0,1fr)_45px]">
                <span>{label}</span>
                <div className="h-3 overflow-hidden rounded-full bg-muted" aria-hidden="true">
                  <div className={`h-full rounded-full ${color}`} style={{ width: `${overview.statusCounts[key] / largestCount * 100}%` }} />
                </div>
                <strong className="text-right tabular-nums">{overview.statusCounts[key]}</strong>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
