"use client";

import { useEffect, useState } from "react";
import { DashboardSkeleton } from "@/components/dashboard-skeleton";
import Image from "next/image";
import { toast } from "sonner";
import { privateApi } from "@/lib/private-api";

const roles = ["customer", "technician", "admin"] as const;
type Role = (typeof roles)[number];

type ManagedUser = {
  _id: string;
  name: string;
  email: string;
  image?: string | null;
  role: Role;
  createdAt?: string;
};

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium",
  timeZone: "Asia/Dhaka",
});

export function AdminUsers({ currentUserId }: { currentUserId: string }) {
  const [users, setUsers] = useState<ManagedUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [savingId, setSavingId] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadUsers() {
      try {
        const { items } = await privateApi<{ items: ManagedUser[] }>(
          "/api/admin/users",
          { signal: controller.signal },
        );

        if (!controller.signal.aborted) setUsers(items);
      } catch (error) {
        if (!controller.signal.aborted) {
          setError(
            error instanceof Error ? error.message : "Could not load users.",
          );
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    void loadUsers();
    return () => controller.abort();
  }, []);

  async function changeRole(user: ManagedUser, role: Role) {
    if (role === user.role) return;
    if (!window.confirm(`Change ${user.name}'s role to ${role}?`)) return;

    setSavingId(user._id);

    try {
      const updated = await privateApi<ManagedUser>(
        `/api/admin/users/${user._id}/role`,
        { method: "PATCH", body: JSON.stringify({ role }) },
      );

      setUsers((current) =>
        current.map((item) => (item._id === updated._id ? updated : item)),
      );
      toast.success("User role updated.");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Could not update the role.",
      );
    } finally {
      setSavingId(null);
    }
  }

  if (loading) return <DashboardSkeleton label="Loading users…" />;
  if (error) return <p role="alert">{error}</p>;
  if (users.length === 0) return <p>No users found.</p>;

  return (
    <div className="overflow-x-auto rounded-lg border">
      <table className="w-full text-left text-sm">
        <thead className="border-b bg-muted/50">
          <tr>
            <th scope="col" className="p-3">
              Name
            </th>
            <th scope="col" className="p-3">
              Email
            </th>
            <th scope="col" className="p-3">
              Role
            </th>
            <th scope="col" className="p-3">
              Joined
            </th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user._id} className="border-b last:border-0">
              <td className="p-3">
                <div className="flex items-center gap-3">
                  {user.image ? (
                    <Image
                      src={user.image}
                      alt=""
                      width={32}
                      height={32}
                      unoptimized
                      className="size-8 rounded-full object-cover"
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="grid size-8 place-items-center rounded-full bg-muted font-semibold"
                    >
                      {user.name.slice(0, 1).toUpperCase()}
                    </span>
                  )}
                  <span>
                    {user.name}
                    {user._id === currentUserId && " (you)"}
                  </span>
                </div>
              </td>

              <td className="p-3">{user.email}</td>

              <td className="p-3">
                <select
                  aria-label={`Role for ${user.email}`}
                  className="rounded-md border bg-background px-2 py-1"
                  value={user.role}
                  disabled={user._id === currentUserId || savingId !== null}
                  onChange={(event) =>
                    void changeRole(user, event.target.value as Role)
                  }
                >
                  {roles.map((role) => (
                    <option key={role} value={role}>
                      {role}
                    </option>
                  ))}
                </select>
              </td>

              <td className="whitespace-nowrap p-3">
                {user.createdAt
                  ? dateFormat.format(new Date(user.createdAt))
                  : "—"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
