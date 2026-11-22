import type { Metadata } from "next";
import { AdminBookings } from "@/components/admin-bookings";
import { requireRole } from "@/lib/require-role";

export const metadata: Metadata = { title: "All Bookings" };

export default async function AdminBookingsPage() {
  await requireRole("admin", "/dashboard/admin/bookings");
  return <section className="container py-12"><AdminBookings /></section>;
}
