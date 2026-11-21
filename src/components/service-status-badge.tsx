import { Badge } from "@/components/ui/badge";
import type { ApprovalStatus } from "@/lib/managed-service";

export function ServiceStatusBadge({ status }: { status: ApprovalStatus }) {
  const color = status === "approved" ? "bg-emerald-100 text-emerald-800" : status === "rejected" ? "bg-red-100 text-red-800" : "bg-amber-100 text-amber-800";
  return <Badge variant="secondary" className={`capitalize ${color}`}>{status}</Badge>;
}
