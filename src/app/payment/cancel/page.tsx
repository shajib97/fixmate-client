import Link from "next/link";
import { Button } from "@/components/ui/button";
import { requireRole } from "@/lib/require-role";

export default async function PaymentCancelPage() {
  await requireRole("customer", "/payment/cancel");

  return (
    <section className="section">
      <div className="container space-y-4">
        <h1 className="text-3xl font-bold">Checkout cancelled</h1>
        <p>Return to My Bookings to view your booking or try again.</p>
        <Button asChild className="button button-primary">
          <Link href="/dashboard/customer/bookings">Back to My Bookings</Link>
        </Button>
      </div>
    </section>
  );
}
