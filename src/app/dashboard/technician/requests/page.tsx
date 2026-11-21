import type { Metadata } from "next";
import { TechnicianRequests } from "@/components/technician-requests";
import { requireRole } from "@/lib/require-role";

export const metadata: Metadata = { title: "Repair Requests" };

export default async function TechnicianRequestsPage() {
  await requireRole("technician", "/dashboard/technician/requests");

  return (
    <section className="section">
      <div className="container space-y-6">
        <h1 className="text-3xl font-bold">Repair Requests</h1>
        <TechnicianRequests />
      </div>
    </section>
  );
}
