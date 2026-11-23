"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { ServiceForm } from "@/components/service-form";
import { DashboardSkeleton } from "@/components/dashboard-skeleton";
import { ServiceStatusBadge } from "@/components/service-status-badge";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { apiError, type ManagedService, type ManagedServiceList } from "@/lib/managed-service";
import { privateApi } from "@/lib/private-api";

export function MyServices() {
  const [items, setItems] = useState<ManagedService[]>([]);
  const [editing, setEditing] = useState<ManagedService | null>(null);
  const [loading, setLoading] = useState(true);
  const [revision, setRevision] = useState(0);

  useEffect(() => {
    let active = true;
    privateApi<ManagedServiceList>("/api/services/mine")
      .then((result) => { if (active) setItems(result.items); })
      .catch((error) => { if (active) toast.error(apiError(error)); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [revision]);

  async function remove(id: string) {
    try {
      await privateApi<void>(`/api/services/${id}`, { method: "DELETE" });
      toast.success("Service deleted.");
      setItems((current) => current.filter((item) => item.id !== id));
    } catch (error) {
      toast.error(apiError(error));
    }
  }

  if (editing) {
    return <ServiceForm key={editing.id} initial={editing} onCancel={() => setEditing(null)} onSaved={() => {
      setEditing(null);
      setRevision((value) => value + 1);
    }} />;
  }

  return <Card>
    <CardHeader className="flex flex-row items-center justify-between gap-4">
      <CardTitle>My services</CardTitle>
      <Button asChild><Link href="/dashboard/technician/add-service">Add service</Link></Button>
    </CardHeader>
    <CardContent>
      {loading ? <DashboardSkeleton label="Loading services…" /> : items.length === 0 ? <p>You have not added a service yet.</p> :
        <Table>
          <TableHeader><TableRow><TableHead>Service</TableHead><TableHead>Status</TableHead><TableHead>Availability</TableHead><TableHead className="text-right">Actions</TableHead></TableRow></TableHeader>
          <TableBody>{items.map((item) => <TableRow key={item.id}>
            <TableCell><strong>{item.title}</strong><div className="text-xs text-muted-foreground">{item.category} · ${item.basePrice}</div></TableCell>
            <TableCell><ServiceStatusBadge status={item.approvalStatus} /></TableCell>
            <TableCell>{item.isAvailable ? "Available" : "Unavailable"}</TableCell>
            <TableCell><div className="flex justify-end gap-2">
              <Button size="sm" variant="outline" onClick={() => setEditing(item)}>Edit</Button>
              <AlertDialog>
                <AlertDialogTrigger asChild><Button size="sm" variant="destructive">Delete</Button></AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader><AlertDialogTitle>Delete this service?</AlertDialogTitle><AlertDialogDescription>This removes the listing from FixMate.</AlertDialogDescription></AlertDialogHeader>
                  <AlertDialogFooter><AlertDialogCancel>Keep service</AlertDialogCancel><AlertDialogAction onClick={() => void remove(item.id)}>Delete service</AlertDialogAction></AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div></TableCell>
          </TableRow>)}</TableBody>
        </Table>}
    </CardContent>
  </Card>;
}
