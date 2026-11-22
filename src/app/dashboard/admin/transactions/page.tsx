import type { Metadata } from "next";
import { AdminTransactions } from "@/components/admin-transactions";
import { requireRole } from "@/lib/require-role";

export const metadata: Metadata = { title: "Transactions" };

export default async function AdminTransactionsPage() {
  await requireRole("admin", "/dashboard/admin/transactions");
  return <section className="container py-12"><AdminTransactions /></section>;
}
