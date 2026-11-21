import type { Metadata } from "next";
import { MyBookings } from "@/components/my-bookings";
import { requireRole } from "@/lib/require-role";

export const metadata: Metadata = { title: "My Bookings" };

export default async function MyBookingsPage() {
  await requireRole("customer", "/dashboard/customer/bookings");

  return (
    <section className="section">
      <div className="container space-y-6">
        <h1 className="text-3xl font-bold">My Bookings</h1>
        <MyBookings />
      </div>
    </section>
  );
}
