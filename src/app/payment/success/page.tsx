import Link from "next/link";
import { Button } from "@/components/ui/button";
import { requireRole } from "@/lib/require-role";

export default async function PaymentSuccessPage() {
  await requireRole("customer", "/payment/success");

  return (
    <section className="section">
      <div className="container space-y-4">
        <h1 className="text-3xl font-bold">Returned from Checkout</h1>
        <p>Payment confirmation is pending.</p>
        <Button asChild className="button button-primary">
          <Link href="/dashboard/customer/bookings">Back to My Bookings</Link>
        </Button>
      </div>
    </section>
  );
}
