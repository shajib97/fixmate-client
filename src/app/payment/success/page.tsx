import Link from "next/link";
import { PaymentResult } from "@/components/payment-result";
import { Button } from "@/components/ui/button";
import { requireRole } from "@/lib/require-role";

type Props = {
  searchParams: Promise<{ session_id?: string | string[] }>;
};

export default async function PaymentSuccessPage({ searchParams }: Props) {
  const { session_id } = await searchParams;
  const sessionId = typeof session_id === "string" ? session_id : "";
  const returnPath = sessionId
    ? `/payment/success?session_id=${encodeURIComponent(sessionId)}`
    : "/payment/success";

  await requireRole("customer", returnPath);

  return (
    <section className="section">
      <div className="container space-y-4">
        <h1 className="text-3xl font-bold">Payment result</h1>

        {sessionId ? (
          <PaymentResult key={sessionId} sessionId={sessionId} />
        ) : (
          <p>No Checkout session was supplied.</p>
        )}

        <Button asChild className="button button-primary">
          <Link href="/dashboard/customer/bookings">Back to My Bookings</Link>
        </Button>
      </div>
    </section>
  );
}
