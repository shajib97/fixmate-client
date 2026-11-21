import { PaymentHistory } from "@/components/payment-history";
import { requireRole } from "@/lib/require-role";

export default async function PaymentHistoryPage() {
  await requireRole("customer", "/dashboard/customer/payments");

  return (
    <section className="section">
      <div className="container space-y-6">
        <h1 className="text-3xl font-bold">Payment History</h1>
        <PaymentHistory />
      </div>
    </section>
  );
}
