"use client";

import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { privateApi } from "@/lib/private-api";

type Role = "customer" | "technician" | "admin";

const labels: Record<Role, readonly string[]> = {
  customer: ["Total Requests", "Active Jobs", "Completed Jobs"],
  technician: ["Total Services", "Approved Services", "Pending Requests"],
  admin: ["Total Users", "Total Technicians", "Pending Services"],
};

export function OverviewStats({ role }: { role: Role }) {
  const [counts, setCounts] = useState<number[] | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    privateApi<{ counts: number[] }>("/api/dashboard/overview", {
      signal: controller.signal,
    })
      .then(({ counts }) => {
        if (!controller.signal.aborted) setCounts(counts);
      })
      .catch((reason) => {
        if (!controller.signal.aborted)
          setError(reason instanceof Error ? reason.message : "Could not load dashboard stats.");
      });
    return () => controller.abort();
  }, []);

  if (error) return <p role="alert" className="mt-6">{error}</p>;
  if (!counts) return <p role="status" className="mt-6">Loading overview…</p>;

  return (
    <div className="mt-8 grid gap-4 sm:grid-cols-3">
      {labels[role].map((label, index) => (
        <Card key={label} className="gap-1 p-5">
          <span className="text-sm text-muted-foreground">{label}</span>
          <strong className="text-3xl tabular-nums">{counts[index].toLocaleString()}</strong>
        </Card>
      ))}
    </div>
  );
}
