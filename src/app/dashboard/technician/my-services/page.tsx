import type { Metadata } from "next";
import { MyServices } from "@/components/my-services";
import { requireRole } from "@/lib/require-role";

export const metadata: Metadata = { title: "My services" };

export default async function MyServicesPage() {
  await requireRole("technician", "/dashboard/technician/my-services");
  return <section className="container py-12"><MyServices /></section>;
}
