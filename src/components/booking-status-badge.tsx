import { Badge } from "@/components/ui/badge";

export const statusLabels = {
  requested: "Requested",
  accepted: "Accepted",
  "in-progress": "In progress",
  completed: "Completed",
  rejected: "Rejected",
  cancelled: "Cancelled",
} as const;

export type BookingStatus = keyof typeof statusLabels;

const statusColors: Record<BookingStatus, string> = {
  requested: "bg-blue-100 text-blue-800",
  accepted: "bg-indigo-100 text-indigo-800",
  "in-progress": "bg-amber-100 text-amber-800",
  completed: "bg-emerald-100 text-emerald-800",
  rejected: "bg-red-100 text-red-800",
  cancelled: "bg-slate-100 text-slate-700",
};

export function BookingStatusBadge({ status }: { status: BookingStatus }) {
  return <Badge variant="secondary" className={statusColors[status]}>{statusLabels[status]}</Badge>;
}

export function PaymentStatusBadge({ status }: { status: "paid" | "unpaid" }) {
  const color = status === "paid"
    ? "bg-emerald-100 text-emerald-800"
    : "bg-amber-100 text-amber-800";
  return <Badge variant="secondary" className={color}>{status === "paid" ? "Paid" : "Unpaid"}</Badge>;
}
