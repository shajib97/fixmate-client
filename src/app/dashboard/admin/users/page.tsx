import { AdminUsers } from "@/components/admin-users";
import { requireRole } from "@/lib/require-role";

export default async function AdminUsersPage() {
  const admin = await requireRole("admin", "/dashboard/admin/users");

  return (
    <section className="section">
      <div className="container space-y-6">
        <h1 className="text-3xl font-bold">Manage Users</h1>
        <AdminUsers currentUserId={admin.id} />
      </div>
    </section>
  );
}
