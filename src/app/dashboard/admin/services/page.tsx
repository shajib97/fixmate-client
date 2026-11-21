import type { Metadata } from "next";
import { AdminServices } from "@/components/admin-services";
import { requireRole } from "@/lib/require-role";

export const metadata: Metadata = { title: "Service approval" };

export default async function AdminServicesPage() {
  await requireRole("admin", "/dashboard/admin/services");
  return <section className="container py-12"><AdminServices /></section>;
}
