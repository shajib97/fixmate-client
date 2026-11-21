import type { Metadata } from "next";
import { ServiceForm } from "@/components/service-form";
import { requireRole } from "@/lib/require-role";

export const metadata: Metadata = { title: "Add service" };

export default async function AddServicePage() {
  await requireRole("technician", "/dashboard/technician/add-service");
  return <section className="container py-12"><ServiceForm /></section>;
}
