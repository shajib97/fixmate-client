"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { ServiceStatusBadge } from "@/components/service-status-badge";
import { DashboardSkeleton } from "@/components/dashboard-skeleton";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { apiError, type ApprovalStatus, type ManagedService, type ManagedServiceList } from "@/lib/managed-service";
import { privateApi } from "@/lib/private-api";

export function AdminServices() {
  const [status, setStatus] = useState<"" | ApprovalStatus>("pending");
  const [items, setItems] = useState<ManagedService[]>([]);
  const [loading, setLoading] = useState(true);
  const [revision, setRevision] = useState(0);

  useEffect(() => {
    let active = true;
    const query = status ? `?status=${status}` : "";
    privateApi<ManagedServiceList>(`/api/admin/services${query}`)
      .then((result) => { if (active) setItems(result.items); })
      .catch((error) => { if (active) toast.error(apiError(error)); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [status, revision]);

  async function setApproval(id: string, approvalStatus: "approved" | "rejected") {
    try {
      await privateApi<ManagedService>(`/api/admin/services/${id}/approval`, {
        method: "PATCH",
        body: JSON.stringify({ approvalStatus }),
      });
      toast.success(`Service ${approvalStatus}.`);
      setRevision((value) => value + 1);
    } catch (error) {
      toast.error(apiError(error));
    }
  }

  return <Card>
    <CardHeader className="flex flex-row items-center justify-between gap-4">
      <CardTitle>Service approval</CardTitle>
      <NativeSelect value={status} onChange={(event) => { setStatus(event.target.value as "" | ApprovalStatus); setLoading(true); }}>
        <NativeSelectOption value="">All statuses</NativeSelectOption>
        <NativeSelectOption value="pending">Pending</NativeSelectOption>
        <NativeSelectOption value="approved">Approved</NativeSelectOption>
        <NativeSelectOption value="rejected">Rejected</NativeSelectOption>
      </NativeSelect>
    </CardHeader>
    <CardContent>
      {loading ? <DashboardSkeleton label="Loading services…" /> : items.length === 0 ? <p>No services match this status.</p> :
        <Table>
          <TableHeader><TableRow><TableHead>Service</TableHead><TableHead>Technician</TableHead><TableHead>Status</TableHead><TableHead className="text-right">Actions</TableHead></TableRow></TableHeader>
          <TableBody>{items.map((item) => <TableRow key={item.id}>
            <TableCell><strong>{item.title}</strong><div className="text-xs text-muted-foreground">{item.category} · ${item.basePrice}</div></TableCell>
            <TableCell>{item.technicianName}</TableCell>
            <TableCell><ServiceStatusBadge status={item.approvalStatus} /></TableCell>
            <TableCell><div className="flex justify-end gap-2">
              <Button size="sm" disabled={item.approvalStatus === "approved"} onClick={() => void setApproval(item.id, "approved")}>Approve</Button>
              <AlertDialog>
                <AlertDialogTrigger asChild><Button size="sm" variant="destructive" disabled={item.approvalStatus === "rejected"}>Reject</Button></AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader><AlertDialogTitle>Reject this service?</AlertDialogTitle><AlertDialogDescription>The listing will not appear in the public catalog.</AlertDialogDescription></AlertDialogHeader>
                  <AlertDialogFooter><AlertDialogCancel>Cancel</AlertDialogCancel><AlertDialogAction onClick={() => void setApproval(item.id, "rejected")}>Reject service</AlertDialogAction></AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div></TableCell>
          </TableRow>)}</TableBody>
        </Table>}
    </CardContent>
  </Card>;
}
